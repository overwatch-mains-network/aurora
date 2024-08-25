import { z } from 'zod';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.UserCreateManyInput> = z
	.object({
		id: z.string(),
		language: z.string().optional(),
	})
	.strict();

export const UserCreateManyInputObjectSchema = Schema;
