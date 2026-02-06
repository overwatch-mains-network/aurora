const requiredEnvVariables = [ 'DISCORD_TOKEN' ]

export const validateEnv = () => {
  if (!Object.keys(Bun.env).some(k => requiredEnvVariables.includes(k))) {
    throw Error(`Missing some environment variables, ${requiredEnvVariables.join(', ')}`)
  }
}
