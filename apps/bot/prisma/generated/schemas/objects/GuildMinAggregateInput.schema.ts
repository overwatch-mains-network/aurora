import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.GuildMinAggregateInputType> = z
	.object({
		id: z.literal(true).optional(),
		hero: z.literal(true).optional(),
		language: z.literal(true).optional(),
	})
	.strict();

export const GuildMinAggregateInputObjectSchema = Schema;
