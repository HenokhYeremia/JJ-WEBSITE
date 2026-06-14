import { APP_NAME } from '@capcut-web/shared'

import { env } from '@api/config/env'

const server = Bun.serve({
  port: env.port,
  routes: {
    '/health': {
      GET: () =>
        Response.json({
          status: 'ok',
        }),
    },
  },
  fetch: () =>
    Response.json(
      {
        error: 'Not Found',
      },
      {
        status: 404,
      },
    ),
})

console.log(`${APP_NAME} API listening on ${server.url.toString()}`)
