import type { z } from 'zod';
import type { HeroConfig } from '../@types/general';

const config: z.infer<typeof HeroConfig> = {
	name: 'Juno',
	background: 0x6037a7,
	foreground: 0xffffff,
	guildId: ['1170511240011989012'],
	customAssets: {
		embeds: {
			owmn: 'https://ucarecdn.com/041ef240-a93d-42cd-9634-7950252290a7/-/format/auto/',
			masterdoc: 'https://ucarecdn.com/2543a187-c2f3-477b-a982-54d5c22fb363/-/format/auto/',
			rules: 'https://ucarecdn.com/ffa87ced-2ba9-4243-a3c9-cca247ef7b5d/-/format/auto/',
			modmail: 'https://ucarecdn.com/6412c806-4050-4497-aa15-9ded411417fd/-/format/auto/',
			roles: 'https://ucarecdn.com/a311035e-6c4c-4b5b-8681-6f428bcc8e24/-/format/auto/',
		},
		serverGuide: {
			banner: 'https://ucarecdn.com/5976b39e-c954-4e65-88a8-f0082b556ef0/-/format/auto/',
		},
	},
};

export default config;
