import type { z } from 'zod';
import type { HeroSchema } from '../../prisma/generated/schemas/enums/Hero.schema';
import type { HeroConfig } from '../@types/general';
// Configs
import defaultConfig from './default';

type HeroConfigEntry = {
	[key in z.infer<typeof HeroSchema>]?: z.infer<typeof HeroConfig>;
} & {
	Default: z.infer<typeof HeroConfig>;
};

export const heroConfig: HeroConfigEntry = {
	Default: defaultConfig,
};
