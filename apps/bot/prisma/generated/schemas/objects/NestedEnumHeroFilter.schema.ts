import { z } from 'zod';
import { HeroSchema } from '../enums/Hero.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.NestedEnumHeroFilter> = z
	.object({
		equals: z.lazy(() => HeroSchema).optional(),
		in: z.union([z.lazy(() => HeroSchema).array(), z.lazy(() => HeroSchema)]).optional(),
		notIn: z.union([z.lazy(() => HeroSchema).array(), z.lazy(() => HeroSchema)]).optional(),
		not: z.union([z.lazy(() => HeroSchema), z.lazy(() => NestedEnumHeroFilterObjectSchema)]).optional(),
	})
	.strict();

export const NestedEnumHeroFilterObjectSchema = Schema;
