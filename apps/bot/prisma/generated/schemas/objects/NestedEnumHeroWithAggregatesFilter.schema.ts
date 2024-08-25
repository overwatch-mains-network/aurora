import { z } from 'zod';
import { HeroSchema } from '../enums/Hero.schema';
import { NestedIntFilterObjectSchema } from './NestedIntFilter.schema';
import { NestedEnumHeroFilterObjectSchema } from './NestedEnumHeroFilter.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.NestedEnumHeroWithAggregatesFilter> = z
	.object({
		equals: z.lazy(() => HeroSchema).optional(),
		in: z.union([z.lazy(() => HeroSchema).array(), z.lazy(() => HeroSchema)]).optional(),
		notIn: z.union([z.lazy(() => HeroSchema).array(), z.lazy(() => HeroSchema)]).optional(),
		not: z.union([z.lazy(() => HeroSchema), z.lazy(() => NestedEnumHeroWithAggregatesFilterObjectSchema)]).optional(),
		_count: z.lazy(() => NestedIntFilterObjectSchema).optional(),
		_min: z.lazy(() => NestedEnumHeroFilterObjectSchema).optional(),
		_max: z.lazy(() => NestedEnumHeroFilterObjectSchema).optional(),
	})
	.strict();

export const NestedEnumHeroWithAggregatesFilterObjectSchema = Schema;
