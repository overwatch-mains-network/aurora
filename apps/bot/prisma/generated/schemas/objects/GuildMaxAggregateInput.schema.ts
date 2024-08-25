import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.GuildMaxAggregateInputType> = z
	.object({
		id: z.literal(true).optional(),
		hero: z.literal(true).optional(),
		language: z.literal(true).optional(),
	})
	.strict();

export const GuildMaxAggregateInputObjectSchema = Schema;
