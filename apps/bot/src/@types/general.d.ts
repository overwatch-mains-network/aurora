import type { APIEmbedField, EmbedAuthorOptions, EmbedFooterOptions } from 'discord.js';
import { z } from 'zod';
import config from '../../config.ts';
import { HeroSchema } from '../../prisma/generated/schemas/enums/Hero.schema.ts';

const emojis = config.emojis;
type baseEmojis = Exclude<keyof typeof config.emojis, 'pagination'>;
type paginationEmojis = keyof (typeof config.emojis)['pagination'];

export type EmbedOptions = {
	author?: EmbedAuthorOptions;
	color: number | keyof typeof config.colors;
	description?: string;
	emoji?: (typeof config.emojis.pagination)[paginationEmojis] | (typeof config.emojis)[baseEmojis];
	fields?: APIEmbedField[];
	footer?: EmbedFooterOptions | null | undefined;
	image?: string | null;
	thumbnail?: string;
	timestamp?: Date | number | null | undefined;
	title?: string;
};

export const HeroConfig = z.object({
	background: z.string().regex(/^#(?:[\dA-F]{3}){1,2}$/),
	customAssets: z.optional(
		z.object({
			embeds: z.optional(
				z.object({
					rules: z.optional(z.string().url()),
					modmail: z.optional(z.string().url()),
					roles: z.optional(z.string().url()),
					owmn: z.optional(z.string().url()),
					masterdoc: z.optional(z.string().url()),
				}),
			),
			serverGuide: z.optional(
				z.object({
					rules: z.optional(z.string().url()),
					modmail: z.optional(z.string().url()),
					roles: z.optional(z.string().url()),
					owmn: z.optional(z.string().url()),
					masterdoc: z.optional(z.string().url()),
				}),
			),
		}),
	),
	foreground: z.string().regex(/^#(?:[\dA-F]{3}){1,2}$/),
	guildId: z.string(),
	name: HeroSchema,
});
