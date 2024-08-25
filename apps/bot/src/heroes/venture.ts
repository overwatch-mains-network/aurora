import type { z } from 'zod';
import type { HeroConfig } from '../@types/general';

const config: z.infer<typeof HeroConfig> = {
	name: 'Venture',
	background: 0x4a4136,
	foreground: 0xfedd1e,
	guildId: ['1170481719401517157'],
	customAssets: {
		embeds: {
			owmn: 'https://ucarecdn.com/488826b1-c372-4282-ae8b-ea0be47bde74/-/format/auto/',
			rules: 'https://ucarecdn.com/93b9dd2b-5d5f-4cf5-8b31-142ddc6e5a5d/-/format/auto/',
			roles: 'https://ucarecdn.com/3205781b-e941-4b09-9fa3-00cfbad67f48/-/format/auto/',
			masterdoc: 'https://ucarecdn.com/4d7cdee6-617f-4837-82dc-dc84a53b16c5/-/format/auto/',
			modmail: 'https://ucarecdn.com/3ffa60e0-9a2b-465b-9d88-2ac452c10a4d/-/format/auto/',
		},
		serverGuide: {
			banner: 'https://ucarecdn.com/06a99ff0-cfd4-4031-9330-de176f5c545c/-/format/auto/',
		},
	},
};

export default config;
