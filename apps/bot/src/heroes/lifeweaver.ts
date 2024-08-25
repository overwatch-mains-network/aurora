import type { z } from 'zod';
import type { HeroConfig } from '../@types/general';

const config: z.infer<typeof HeroConfig> = {
	name: 'Lifeweaver',
	background: 0xe2b9c8,
	foreground: 0x5f283c,
	guildId: ['1179303206854066176'],
	customAssets: {
		embeds: {
			owmn: 'https://ucarecdn.com/3d94b0cd-88e0-4a96-855f-3eca5d9fd5ba/-/format/auto/',
		},
		serverGuide: {
			banner: 'https://ucarecdn.com/41e5dfa9-c992-482c-ab9f-a3a3d0345f60/-/format/auto/',
		},
	},
};

export default config;
