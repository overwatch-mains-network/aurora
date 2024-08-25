import type { z } from 'zod';
import type { HeroConfig } from '../@types/general';

const config: z.infer<typeof HeroConfig> = {
	name: 'Mauga',
	background: 0xf06414,
	foreground: 0xffffff,
	guildId: ['1170066347829497877'],
	customAssets: {
		embeds: {
			rules: 'https://i.imgur.com/KlsSfn5.png',
			modmail: 'https://i.imgur.com/8LUnLxs.png',
			roles: 'https://i.imgur.com/d6dGVOm.png',
			owmn: 'https://i.imgur.com/hyk1K6k.jpeg',
		},
	},
};

export default config;
