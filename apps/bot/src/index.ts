import { ApplicationCommandRegistries, SapphireClient } from '@sapphire/framework'
import { GatewayIntentBits } from 'discord.js'
import { validateEnv } from './utils/validateEnv.ts'

validateEnv()

const client = new SapphireClient({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
  ],
})

ApplicationCommandRegistries.setDefaultGuildIds([])

await client.login()
