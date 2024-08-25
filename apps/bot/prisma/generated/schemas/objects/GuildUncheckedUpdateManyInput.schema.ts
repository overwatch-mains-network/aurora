import { z } from 'zod';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { HeroSchema } from '../enums/Hero.schema';
import { EnumHeroFieldUpdateOperationsInputObjectSchema } from './EnumHeroFieldUpdateOperationsInput.schema';

import type { Prisma } from '@prisma/client';

const Schema: z.ZodType<Prisma.GuildUncheckedUpdateManyInput> = z
	.object({
		id: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
		hero: z.union([z.lazy(() => HeroSchema), z.lazy(() => EnumHeroFieldUpdateOperationsInputObjectSchema)]).optional(),
		language: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
	})
	.strict();

export const GuildUncheckedUpdateManyInputObjectSchema = Schema;
