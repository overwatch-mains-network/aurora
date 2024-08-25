import type { z } from 'zod';
import type { HeroConfig } from '../@types/general.d';
import defaultConfig from '../heroes/default';
import { createEmbed } from './general';

export function owmnEmbed(config: z.infer<typeof HeroConfig> = defaultConfig) {
	const image = createEmbed({
		color: 0x2b2d31,
		image:
			config.customAssets?.embeds?.owmn ??
			defaultConfig.customAssets?.embeds?.owmn ??
			'https://i.imgur.com/lGPnWQh.png',
	});

	const tanks = createEmbed({
		color: config.background,
		title: 'Tank Mains',
		description: `
            <:Dva:1235224771869020240>[ D.Va](<https://discord.gg/DMV7bbR>)
            <:Doomfist:1235224770006482956>[ Doomfist](<https://discord.gg/gnqrDN6>)
            <:JunkerQueen:1235226341050290256>[ Junker Queen](<https://discord.gg/DMVuNuYTvm>)
            <:Mauga:1235226344271515729>[ Mauga](<https://discord.gg/NJbrA6zbtC>)
            <:Orisa:1235224803066122360>[ Orisa](<https://discord.gg/3sAHJ4d>)
            <:Ramattra:1235230244546412657>[Rammatra](<https://discord.gg/VRznjuH8VW>)
            <:Reinhardt:1235226347580952626>[ Reinhardt](<https://discord.gg/qhsmFzy>)
            <:Roadhog:1235224810817196104>[ Roadhog](<https://discord.gg/A3gvmPY>)
            <:Sigma:1235226420242944043>[ Sigma](<https://discord.gg/8mG3RRz>)
            <:Winston:1235224828353712129>[ Winston](<https://discord.gg/aEM6GXc>)
            <:WreckingBall:1235226427041910835>[ Wrecking Ball](<https://discord.gg/KfV9s4b>)
            <:Zarya:1235224832551944354> [ Zarya](<https://discord.gg/wTs46pB>)`,
	});

	const dps = createEmbed({
		color: config.background,
		title: 'Damage Mains',
		description: `
            <:Ashe:1235224762137968695>[ Ashe](<https://discord.gg/ESSCxGC>)
            <:Bastion:1235224766168825936>[ Bastion](<https://discord.gg/s4M5G39>)
            <:Cassidy:1235224768635211847>[ Cassidy](<https://discord.gg/edxPmuA>)
            <:Echo:1235224773185900645>[ Echo](<https://discord.gg/bT3n2a8>)
            <:Genji:1235226274621034676>[ Genji](<https://discord.gg/Kn7zmMh>)
            <:Hanzo:1235224776965095515>[ Hanzo](<https://discord.gg/h3jNp2j]>)
            <:Junkrat:1235224783067676823>[ Junkrat](<https://discord.gg/qJBMcvU>)
            <:Mei:1235224793469419612>[ Mei](<https://discord.gg/X2r6j6q>)
            <:Pharah:1235224805045698594>[ Pharah](<https://discord.gg/mwj6TbNu7B>)
            <:Reaper:1235224806786469938>[ Reaper](<https://discord.gg/zwhaRBf>)
            <:Sojourn:1235224814990528523>[ Sojourn](<https://discord.gg/DEWBnZb9fs>)
            <:Soldier76:1235226422222524468>[ Soldier 76](<https://discord.gg/48F2yYR>)
            <:Sombra:1235224818547163217>[ Sombra](<https://discord.gg/Y6BM8A7>)
            <:Symmetra:1235224820485066842>[ Symmetra](<https://discord.gg/8mAjxeF>)
            <:Torbjrn:1235226423363502142>[ Torbjorn](<https://discord.gg/AduSN4b>)
            <:Tracer:1235224825069441107>[ Tracer](<https://discord.gg/FQg6pES2Zt>)
            <:Venture:1235230275563159625>[ Venture](<https://discord.gg/AwzdQgAuk4>)
            <:Widowmaker:1235226425359994940>[ Widowmaker](<https://discord.gg/ZQ2fG4M>)`,
	});

	const support = createEmbed({
		color: config.background,
		title: 'Support Mains',
		description: `
            <:Ana:1235224760921886760>[ Ana](<https://discord.gg/C55Ea8A>)
            <:Baptiste:1235224764197638195>[ Baptiste](<https://discord.gg/za8a9h8>)
            <:Brigitte:1235224767565533254>[ Brigitte](<https://discord.gg/xXmB7fF>)
            <:Illari:1235224779204726897>[ Illari](<https://discord.gg/jpDzXphWxv>)
            <:Kiriko:1235226342832865280>[ Kiriko](<https://discord.gg/AeuDCmRrQq>)
            <:Lifeweaver:1235224787190677544>[ Lifeweaver](<https://discord.gg/Jfq8ggAdkA>)
            <:Lucio:1235224788998557757>[ Lucio](<https://discord.gg/EKqheTn>)
            <:Mercy:1235224796225343528>[ Mercy](<https://discord.gg/qAZcXWq>)
            <:Moira:1235226345894707343>[ Moira](<https://discord.gg/ZJw2ZAk>)
            <:Juno:1277215526430441554>[ Juno](<https://discord.gg/SkcjMtjFCK>)
            <:Zenyatta:1235226428685943007>[ Zenyatta](<https://discord.gg/uXGSKPh>)`,
	});
	const relatedServers = createEmbed({
		color: config.background,
		title: 'Related Servers',
		description: `
            <:rOverwatch:1235248925896605807>[ /r/Overwatch](<https://discord.gg/overwatch>)
            <:OWCustomGames:1235248965880905818>[ Overwatch Custom Games](<https://discord.com/invite/6Nk3csA>)`,
	});

	return [image, tanks, dps, support, relatedServers];
}

export function rulesEmbed(description: string, config: z.infer<typeof HeroConfig> = defaultConfig) {
	const image = createEmbed({
		color: 0x2b2d31,
		image:
			config.customAssets?.embeds?.rules ??
			defaultConfig.customAssets?.embeds?.rules ??
			'https://ucarecdn.com/ccf5a7f6-af92-4983-8efb-38d84a9578cb/-/format/auto/',
	});

	const rules = createEmbed({
		color: config.background,
		description,
	});

	return [image, rules];
}

export function modmailEmbed(config: z.infer<typeof HeroConfig> = defaultConfig) {
	const image = createEmbed({
		color: 0x2b2d31,
		image:
			config.customAssets?.embeds?.modmail ??
			defaultConfig.customAssets?.embeds?.modmail ??
			'https://ucarecdn.com/703b8b6d-e4a4-4213-8914-153519c35baf/-/format/auto/',
	});

	return [image];
}

export function rolesEmbed(config: z.infer<typeof HeroConfig> = defaultConfig) {
	const image = createEmbed({
		color: 0x2b2d31,
		image:
			config.customAssets?.embeds?.roles ??
			defaultConfig.customAssets?.embeds?.roles ??
			'https://ucarecdn.com/42b4ca63-3a26-40e8-8791-cf40c4e4cb05/-/format/auto/',
	});

	return [image];
}
