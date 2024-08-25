import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.GuildCountAggregateInputType> = z
	.object({
		id: z.literal(true).optional(),
		hero: z.literal(true).optional(),
		language: z.literal(true).optional(),
		_all: z.literal(true).optional(),
	})
	.strict();

export const GuildCountAggregateInputObjectSchema = Schema;
