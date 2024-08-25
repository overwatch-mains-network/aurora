import { z } from 'zod';
import { HeroSchema } from '../enums/Hero.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.EnumHeroFieldUpdateOperationsInput> = z
	.object({
		set: z.lazy(() => HeroSchema).optional(),
	})
	.strict();

export const EnumHeroFieldUpdateOperationsInputObjectSchema = Schema;
