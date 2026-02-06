import { SapphireClient, ApplicationCommandRegistries } from '@sapphire/framework';
import { GatewayIntentBits } from 'discord.js';

const client = new SapphireClient({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
});

ApplicationCommandRegistries.setDefaultGuildIds(['884046271176912917']);

async function main() {
    await client.login(Bun.env.DISCORD_TOKEN);
}

void main();
