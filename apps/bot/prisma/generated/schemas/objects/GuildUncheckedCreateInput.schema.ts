import { z } from 'zod';
import { HeroSchema } from '../enums/Hero.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.GuildUncheckedCreateInput> = z
	.object({
		id: z.string(),
		hero: z.lazy(() => HeroSchema).optional(),
		language: z.string().optional(),
	})
	.strict();

export const GuildUncheckedCreateInputObjectSchema = Schema;
