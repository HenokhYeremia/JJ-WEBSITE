const DEFAULT_PORT = 3001

function parsePort(value: string | undefined): number {
  if (!value) {
    return DEFAULT_PORT
  }

  const port = Number(value)

  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new Error(
      `PORT must be an integer between 1 and 65535. Received: ${value}`,
    )
  }

  return port
}

export const env = {
  port: parsePort(Bun.env.PORT),
} as const
