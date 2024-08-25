import type { z } from 'zod';
import type { HeroConfig } from '../@types/general';

const config: z.infer<typeof HeroConfig> = {
	name: 'Default',
	background: 0xf06414,
	foreground: 0xffffff,
	guildId: ['300757257984147466'],
	customAssets: {
		embeds: {
			owmn: 'https://i.imgur.com/lGPnWQh.png',
			modmail: 'https://ucarecdn.com/703b8b6d-e4a4-4213-8914-153519c35baf/-/format/auto/',
			roles: 'https://ucarecdn.com/42b4ca63-3a26-40e8-8791-cf40c4e4cb05/-/format/auto/',
		},
	},
};

export default config;
