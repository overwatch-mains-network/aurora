import type { z } from 'zod';
import type { HeroConfig } from '../@types/general';

const config: z.infer<typeof HeroConfig> = {
	name: 'Default',
	background: '#f06414',
	foreground: '#ffffff',
	guildId: '300757257984147466',
};

export default config;
