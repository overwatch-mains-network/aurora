import { z } from 'zod';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { EnumHeroFilterObjectSchema } from './EnumHeroFilter.schema';
import { HeroSchema } from '../enums/Hero.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.GuildWhereInput> = z
	.object({
		AND: z
			.union([z.lazy(() => GuildWhereInputObjectSchema), z.lazy(() => GuildWhereInputObjectSchema).array()])
			.optional(),
		OR: z
			.lazy(() => GuildWhereInputObjectSchema)
			.array()
			.optional(),
		NOT: z
			.union([z.lazy(() => GuildWhereInputObjectSchema), z.lazy(() => GuildWhereInputObjectSchema).array()])
			.optional(),
		id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
		hero: z.union([z.lazy(() => EnumHeroFilterObjectSchema), z.lazy(() => HeroSchema)]).optional(),
		language: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
	})
	.strict();

export const GuildWhereInputObjectSchema = Schema;
