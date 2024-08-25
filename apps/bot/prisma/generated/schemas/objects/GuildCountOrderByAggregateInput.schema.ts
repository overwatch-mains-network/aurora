import { z } from 'zod';
import { SortOrderSchema } from '../enums/SortOrder.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.GuildCountOrderByAggregateInput> = z
	.object({
		id: z.lazy(() => SortOrderSchema).optional(),
		hero: z.lazy(() => SortOrderSchema).optional(),
		language: z.lazy(() => SortOrderSchema).optional(),
	})
	.strict();

export const GuildCountOrderByAggregateInputObjectSchema = Schema;
