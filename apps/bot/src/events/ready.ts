import { ActivityType, Events } from 'discord.js';
import { logger } from '../util/logger.ts';
import type { Event } from './index.ts';

export default {
	name: Events.ClientReady,
	once: true,
	async execute(client) {
		logger.info(`Ready! Logged in as ${client.user.tag}`);
		client.user.setActivity({ name: 'Overwatch', type: ActivityType.Playing });
	},
} satisfies Event<'ready'>;
