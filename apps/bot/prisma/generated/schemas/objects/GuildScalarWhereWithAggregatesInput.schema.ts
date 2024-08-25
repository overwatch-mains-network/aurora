import { z } from 'zod';
import { StringWithAggregatesFilterObjectSchema } from './StringWithAggregatesFilter.schema';
import { EnumHeroWithAggregatesFilterObjectSchema } from './EnumHeroWithAggregatesFilter.schema';
import { HeroSchema } from '../enums/Hero.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.GuildScalarWhereWithAggregatesInput> = z
	.object({
		AND: z
			.union([
				z.lazy(() => GuildScalarWhereWithAggregatesInputObjectSchema),
				z.lazy(() => GuildScalarWhereWithAggregatesInputObjectSchema).array(),
			])
			.optional(),
		OR: z
			.lazy(() => GuildScalarWhereWithAggregatesInputObjectSchema)
			.array()
			.optional(),
		NOT: z
			.union([
				z.lazy(() => GuildScalarWhereWithAggregatesInputObjectSchema),
				z.lazy(() => GuildScalarWhereWithAggregatesInputObjectSchema).array(),
			])
			.optional(),
		id: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
		hero: z.union([z.lazy(() => EnumHeroWithAggregatesFilterObjectSchema), z.lazy(() => HeroSchema)]).optional(),
		language: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
	})
	.strict();

export const GuildScalarWhereWithAggregatesInputObjectSchema = Schema;
