import type { z } from 'zod';
import type { HeroSchema } from '../../prisma/generated/schemas/enums/Hero.schema';
import type { HeroConfig } from '../@types/general';
// Configs
import defaultConfig from './default';
import junoConfig from './juno';
import lifeweaverConfig from './lifeweaver';
import maugaConfig from './mauga';
import ventureConfig from './venture';

type HeroConfigEntry = {
	[key in z.infer<typeof HeroSchema>]?: z.infer<typeof HeroConfig>;
} & {
	Default: z.infer<typeof HeroConfig>;
};

export const heroConfig: HeroConfigEntry = {
	Default: defaultConfig,
	Mauga: maugaConfig,
	Venture: ventureConfig,
	Lifeweaver: lifeweaverConfig,
	Juno: junoConfig,
};
