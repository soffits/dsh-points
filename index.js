import z from '@deepseek-ai/schemastery'
import { createLedger } from './src/ledger.js'
import { createPoints } from './src/points.js'
import { createRoutes } from './src/routes.js'

export const name = 'dsh-points'
export const inject = ['connection']

export const Config = z.object({
  command: z.array(z.string()).default([])
    .description('The points ledger: a program and its fixed arguments speaking the ledger protocol (docs/ledger-protocol.md); the plugin adds the verb. Empty means nothing costs points.'),
  env: z.dict(z.string()).default({})
    .description('Extra environment variables for the ledger command.'),
  timeoutSeconds: z.natural().min(1).max(120).default(20)
    .description('How long one ledger call may take before it counts as failed.'),
})

export function apply(ctx, config) {
  const logger = ctx.logger('points')
  const points = createPoints({ ledger: createLedger(config), logger })
  ctx.provide?.('points', points)

  ctx.effect(() => {
    const routes = createRoutes({ points: () => points, identity: () => ctx.get('requestIdentity'), logger })
      .map(route => ctx.connection.fetch.register(route))
    return async () => { await Promise.all(routes.map(dispose => dispose())) }
  }, 'points.routes()')
}
