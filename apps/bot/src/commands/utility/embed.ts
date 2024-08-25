import {
	ActionRowBuilder,
	ModalBuilder,
	SlashCommandBuilder,
	TextInputBuilder,
	TextInputStyle,
	type ModalActionRowComponentBuilder,
} from 'discord.js';
import { HeroSchema } from '../../../prisma/generated/schemas/enums/Hero.schema.ts';
import { heroConfig } from '../../heroes/index.ts';
import i18n from '../../i18n.ts';
import { modmailEmbed, owmnEmbed, rolesEmbed, rulesEmbed } from '../../util/embeds.ts';
import { slashCommandTranslator } from '../../util/general.ts';
import type { Command } from '../index.ts';

export default {
	data: new SlashCommandBuilder()
		.setName(i18n.t('embed.name', { ns: 'utility' }))
		.setNameLocalizations(slashCommandTranslator('embed.name', 'utility'))
		.setDescription(i18n.t('embed.description', { ns: 'utility' }))
		.setDescriptionLocalizations(slashCommandTranslator('embed.description', 'utility'))
		.addStringOption((option) =>
			option
				.setName(i18n.t('embed.options.type.name', { ns: 'utility' }))
				.setNameLocalizations(slashCommandTranslator('embed.options.type.name', 'utility'))
				.setDescription(i18n.t('embed.options.type.description', { ns: 'utility' }))
				.setDescriptionLocalizations(slashCommandTranslator('embed.options.type.description', 'utility'))
				.setChoices([
					{
						name: 'OWMN Server',
						value: 'owmn',
					},
					{
						name: 'Rules/Guidelines',
						value: 'rules',
					},
					{
						name: 'Modmail/Contact',
						value: 'modmail',
					},
					{
						name: 'Roles',
						value: 'roles',
					},
				])
				.setRequired(true),
		)
		.addStringOption((option) =>
			option
				.setName(i18n.t('embed.options.hero.name', { ns: 'utility' }))
				.setNameLocalizations(slashCommandTranslator('embed.options.hero.name', 'utility'))
				.setDescription(i18n.t('embed.options.hero.description', { ns: 'utility' }))
				.setDescriptionLocalizations(slashCommandTranslator('embed.options.hero.description', 'utility'))
				.setAutocomplete(true),
		)
		.toJSON(),
	async execute(interaction) {
		const parsedHero = HeroSchema.safeParse(
			interaction.options.get(i18n.t('embed.options.hero.name', { ns: 'utility' }), false)?.value,
		);
		const hero = parsedHero.success ? parsedHero.data : 'Default';
		const type = interaction.options.get(i18n.t('embed.options.type.name', { ns: 'utility' }))?.value ?? 'owmn';

		if (type === 'owmn') {
			const embeds = owmnEmbed(heroConfig[hero]);

			const msg = await interaction.channel?.send({
				embeds,
			});
			await interaction.reply({
				content: msg ? 'Sent!' : 'Failed to send :/',
				ephemeral: true,
			});
		}

		if (type === 'modmail') {
			const embeds = modmailEmbed(heroConfig[hero]);

			const msg = await interaction.channel?.send({
				embeds,
			});
			await interaction.reply({
				content: msg ? 'Sent!' : 'Failed to send :/',
				ephemeral: true,
			});
		}

		if (type === 'roles') {
			const embeds = rolesEmbed(heroConfig[hero]);

			const msg = await interaction.channel?.send({
				embeds,
			});
			await interaction.reply({
				content: msg ? 'Sent!' : 'Failed to send :/',
				ephemeral: true,
			});
		}

		if (type === 'rules') {
			const modal = new ModalBuilder()
				.setCustomId(i18n.t('embed.name', { ns: 'utility' }))
				.setTitle('Create Rules/Guidelines Embed');
			const content = new TextInputBuilder()
				.setCustomId(hero)
				.setLabel('Content')
				.setPlaceholder('The content to put into the embed')
				.setRequired(true)
				.setStyle(TextInputStyle.Paragraph)
				.setMaxLength(2_000).setValue(`
                **Be friendly and respectful**
We want everyone to feel safe and welcomed here

**Take a breather**
If you notice a conversation get's too heated just step away from chat until the situation is okay again

**Use common sense**
Use the right channels and if you need to ask if that something is okay then it probably isn't

**Follow Discord's Rules**
These include their TOS and their community guidelines`);
			modal.addComponents(new ActionRowBuilder<ModalActionRowComponentBuilder>().addComponents(content));

			await interaction.showModal(modal);
		}
	},
	async autocomplete(interaction) {
		const value = interaction.options.getFocused();
		const filtered = [];

		for (const hero in HeroSchema.Values) {
			if (hero.toLowerCase().startsWith(value.toLowerCase()))
				filtered.push({
					name: hero,
					value: hero,
				});
		}

		const limited = filtered.slice(0, 25);
		await interaction.respond(limited);
	},
	async modalSubmit(interaction) {
		const value = interaction.components[0].components[0].value;
		const parsedHero = HeroSchema.safeParse(interaction.components[0].components[0].customId);
		const hero = parsedHero.success ? parsedHero.data : 'Default';

		const embeds = rulesEmbed(value, heroConfig[hero]);

		const msg = await interaction.channel?.send({
			embeds,
		});
		await interaction.reply({
			content: msg ? 'Sent!' : 'Failed to send :/',
			ephemeral: true,
		});
	},
} satisfies Command;
