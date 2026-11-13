import { SITE_URL } from '~/components/site/state';
import { SOCIALS } from '~/lib/data/socials';
import { KIND_LABEL, type ViewProject } from '~/lib/data/presentation';

export const FEATURED_PROJECT_SLUGS = [
	'vault',
	'grimoire',
	'tq_chatbot',
	'goatedtracking',
	'whatsapp_offer',
	'booking_invoice'
] as const;

export type FeaturedProjectSlug = (typeof FEATURED_PROJECT_SLUGS)[number];

/** Date of the last public content release. Feeds sitemap lastmod and ProfilePage dateModified; bump it with each content release. */
export const SITE_UPDATED = '2026-11-13';

/** One-line summary of Adam, shared by the home description, its structured data and llms.txt. */
export const SITE_SUMMARY =
	'AI engineer and full-stack developer Adam Scott Gemenez builds AI tools, web apps, automations and embedded systems, with source-backed case studies.';

// Areas the capabilities and stack sections of the home page already name.
const KNOWS_ABOUT = [
	'AI engineering',
	'LLM applications',
	'Retrieval-augmented generation',
	'Model Context Protocol',
	'AI agents',
	'Full-stack web development',
	'Business process automation',
	'CRM integrations',
	'Dashboards',
	'Embedded systems',
	'IoT',
	'Python',
	'TypeScript',
	'JavaScript',
	'React',
	'Svelte',
	'Django',
	'FastAPI',
	'Node.js',
	'n8n',
	'Supabase',
	'Cloudflare'
];
export type ProjectSchemaType = 'SoftwareApplication' | 'CreativeWork';

interface ProjectSeoRecord {
	canonicalTitle: string;
	metaDescription: string;
	schemaType: ProjectSchemaType;
	transcript: readonly string[];
}

export interface ProjectSeo extends ProjectSeoRecord {
	slug: FeaturedProjectSlug;
	path: `/projects/${FeaturedProjectSlug}`;
	url: string;
	video: {
		name: string;
		description: string;
		uploadDate: '2026-10-27';
		duration: string;
		thumbnailUrl: string;
		contentUrl: string;
		transcriptUrl: string;
	};
	breadcrumbs: readonly [
		{ name: 'home'; url: string },
		{ name: string; url: string }
	];
}

const PROJECT_SEO: Record<FeaturedProjectSlug, ProjectSeoRecord> = {
	vault: {
		canonicalTitle: 'aquryu vault case study | Adam Scott Gemenez',
		metaDescription:
			'A mobile-first personal finance PWA for quick transaction logging, multi-wallet balances, offline use and PHP/USD records.',
		schemaType: 'SoftwareApplication',
		transcript: [
			'A freelancer earns in US dollars and spends pesos from four wallets. If logging takes a minute, she stops logging.',
			'Vault turns a log into one short path: pick a category, key the amount, confirm.',
			'She taps Food, keys two, eight, five from GCash, and confirms.',
			"The GCash balance and the week's spending update from that single entry.",
			'Money is stored as whole centavos, and conversion turns the dollar rate into whole millionths, so the math avoids floating-point rounding.',
			"Balances are never saved. Each wallet is recomputed from its opening amount and every entry, so they can't fall out of step.",
			'Each log is saved on the phone first, with its own ID. When the signal returns, the sync is an upsert, so a retry never duplicates it.',
			'So logging stays fast, wallets are computed from entries, and logs wait out a lost signal.'
		]
	},
	grimoire: {
		canonicalTitle: 'grimoire case study | Adam Scott Gemenez',
		metaDescription:
			'A local knowledge system that connected notes, projects, daily planning and coding agents through one MCP gateway.',
		schemaType: 'SoftwareApplication',
		transcript: [
			'A developer works with several coding agents, and every new session starts cold, with the project explained again.',
			'Grimoire keeps notes, memories and projects in one graph, and every agent reaches it through one MCP gateway.',
			'An agent on the ROAR project asks about token refresh under load, and gets back the architecture review that flagged it.',
			'The same graph gives the developer a project hub with living context.',
			'Retrieval fuses keyword and vector search: exact names need keywords, paraphrases need vectors. In a benchmark, recall at five was eighty-eight percent, against sixty-six for text search.',
			'A query without a project is routed to the closest index first, falls back to a global search, and reports which path it took.',
			'Every tool call writes a trace span, so each answer can be audited.',
			'Agents start from real project context, not a blank page.'
		]
	},
	tq_chatbot: {
		canonicalTitle: 'tq chatbot case study | Adam Scott Gemenez',
		metaDescription:
			'A configurable funnel chatbot that scores visitor intent, follows three lead paths and offers high-intent visitors a call link.',
		schemaType: 'SoftwareApplication',
		transcript: [
			'Agency websites lose visitors before anyone talks to them, and nobody knows who was ready to buy.',
			'TQ chatbot qualifies each visitor while they chat.',
			'This visitor spends twenty thousand a month on ads, and cost per lead has doubled. The bot stops asking and offers a call.',
			'A separate step scores every message. Here the score climbs from one and a half to ten and a half, past the hot threshold.',
			"Only the visitor's words count, and each signal needs a quote, so the bot's own questions never make a simple hello look interested.",
			"Closing needs the threshold, two exchanges, and spend, urgency and a real business, so one excited first message can't trigger a pitch.",
			'Each client is one row with its own prompt, weights and thresholds, so a new client is configuration.',
			'Hot, warm and cold leads land in one table, each with its next step.'
		]
	},
	goatedtracking: {
		canonicalTitle: 'goatedtracking case study | Adam Scott Gemenez',
		metaDescription:
			'A local-first goat farm system with QR records, health history, pen transfers and vaccination alerts on the farm network.',
		schemaType: 'SoftwareApplication',
		transcript: [
			'A worker in the pen needs to know if this goat is due for a vaccine. The records sit on paper in the office.',
			"In GoatedTracking, every ear tag carries a QR code that opens that goat's record on a phone.",
			"The worker scans Mango's tag, picks Vaccination, notes the booster and saves.",
			'Scanning needs no login, since nobody signs in with muddy hands. Only the goat page and quick notes are open; everything else needs an admin.',
			'Moving a goat checks its family tree three generations back against the pen. The warning advises, the farmer decides, and every move is logged.',
			'Alerts split overdue from due soon, most urgent first, and leave out sold or deceased goats.',
			"Every goat's record is one scan away, even without internet."
		]
	},
	whatsapp_offer: {
		canonicalTitle: 'Chargewell sales automation case study | Adam Scott Gemenez',
		metaDescription:
			'A WhatsApp and Tally intake workflow for a photovoltaic and battery installer, with lead classification, human photo review and an offer PDF or technician booking. Built with Lead Flow Consulting.',
		schemaType: 'CreativeWork',
		transcript: [
			"A solar installer gets enquiries on WhatsApp, and every offer needs photos of the customer's meter cabinet first.",
			'Customers send photos and job details through a form, the lead is classified, and a person reviews the photos.',
			'The reviewer swipes through four photos on a phone: right to approve, left to reject.',
			'All approved, and the case can end in a generated offer PDF. Any rejection sends a technician booking link instead.',
			'The outcome runs once every photo has a decision, and a claim table keyed by lead stops a retry from posting the same result twice.',
			"Battery size comes from one shared table with upper-inclusive bounds, so classification and the offer can't disagree. Above thirty kilowatt-peak, a person takes over.",
			'A person approves every photo before an offer goes out, and special cases reach a technician.'
		]
	},
	booking_invoice: {
		canonicalTitle: 'honest workshop sales flow case study | Adam Scott Gemenez',
		metaDescription:
			'A bilingual workshop booking flow for honest that connects slot choice, Yousign signature, Mollie payment, an everbill draft invoice and HubSpot CRM. Built with Lead Flow Consulting.',
		schemaType: 'CreativeWork',
		transcript: [
			'Booking a workshop by email takes six hand-offs, and each one is a chance to lose the customer.',
			'One bilingual wizard covers the path from a free slot to a signed, paid offer.',
			'The customer picks a day, adds company details, reviews the pre-filled offer with VAT, and pays.',
			"Payment can be confirmed by the provider's webhook or by the customer returning first. Both events share one guarded completion handler, and only the path that claims the payment runs the follow-up steps.",
			'Each offer keeps one live payment: an unfinished checkout is reused, and a settled one starts no new payment.',
			'A chosen slot is held for up to three days during checkout, and the release only changes a hold that is still open.',
			'Signature and payment status carry straight into the invoice and CRM steps.'
		]
	}
};

const PUBLIC_PROFILES = SOCIALS.filter((social) => !social.email).map((social) => social.url);

const personJsonLd = () => ({
	'@type': 'Person',
	'@id': `${SITE_URL}/#adam-gemenez`,
	name: 'Adam Scott Gemenez',
	url: `${SITE_URL}/`,
	image: `${SITE_URL}/brand/portrait-192.webp`,
	jobTitle: 'AI and software engineer',
	sameAs: PUBLIC_PROFILES
});

export function isFeaturedProjectSlug(value: string): value is FeaturedProjectSlug {
	return FEATURED_PROJECT_SLUGS.includes(value as FeaturedProjectSlug);
}

export function projectPath(slug: FeaturedProjectSlug): `/projects/${FeaturedProjectSlug}` {
	return `/projects/${slug}`;
}

/** The public slug and project id are equal today. Keep route code behind this
 * mapping so a future readable slug cannot select a different CMS row. */
export function idForSlug(slug: FeaturedProjectSlug): FeaturedProjectSlug {
	return slug;
}

export function slugForId(id: string): FeaturedProjectSlug | null {
	return isFeaturedProjectSlug(id) ? id : null;
}

function isoDuration(seconds: number): string {
	return `PT${Number.isInteger(seconds) ? seconds : seconds.toFixed(1)}S`;
}

export function getProjectSeo(project: ViewProject): ProjectSeo | null {
	if (!isFeaturedProjectSlug(project.id) || !project.demo) return null;
	const slug = project.id;
	const record = PROJECT_SEO[slug];
	const path = projectPath(slug);
	const url = `${SITE_URL}${path}`;
	return {
		...record,
		slug,
		path,
		url,
		video: {
			name: `${project.title} ${KIND_LABEL[project.demo.kind]}`,
			description: project.note || project.demo.caption,
			uploadDate: '2026-10-27',
			duration: isoDuration(project.demo.durationSeconds),
			thumbnailUrl: `${SITE_URL}${project.demo.poster}`,
			contentUrl: `${SITE_URL}${project.demo.url}`,
			transcriptUrl: `${SITE_URL}${project.demo.captions}`
		},
		breadcrumbs: [
			{ name: 'home', url: `${SITE_URL}/` },
			{ name: project.title, url }
		]
	};
}

interface HomeJsonLdInput {
	/** Names of the organisations Adam currently works with. */
	worksFor: string[];
	/** Public case studies, in page order. */
	caseStudies: { name: string; url: string }[];
}

/** ProfilePage for the home page: Adam as the main entity, his current roles, skills and the case studies. */
export function buildHomeJsonLd({ worksFor, caseStudies }: HomeJsonLdInput): Record<string, unknown> {
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				...personJsonLd(),
				description: SITE_SUMMARY,
				knowsAbout: KNOWS_ABOUT,
				...(worksFor.length ? { worksFor: worksFor.map((name) => ({ '@type': 'Organization', name })) } : {})
			},
			{
				'@type': 'ProfilePage',
				'@id': `${SITE_URL}/#profile`,
				url: `${SITE_URL}/`,
				name: 'Adam Scott Gemenez | AI engineer and full-stack developer',
				dateModified: SITE_UPDATED,
				inLanguage: 'en',
				mainEntity: { '@id': `${SITE_URL}/#adam-gemenez` },
				isPartOf: { '@id': `${SITE_URL}/#website` },
				...(caseStudies.length
					? {
							hasPart: {
								'@type': 'ItemList',
								name: 'Selected case studies',
								itemListElement: caseStudies.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, url: item.url }))
							}
						}
					: {})
			},
			{
				'@type': 'WebSite',
				'@id': `${SITE_URL}/#website`,
				url: `${SITE_URL}/`,
				name: 'Adam Scott Gemenez portfolio',
				description: 'AI engineering, full-stack software, automation and embedded systems by Adam Scott Gemenez.',
				author: { '@id': `${SITE_URL}/#adam-gemenez` },
				inLanguage: 'en'
			}
		]
	};
}

export function buildProjectJsonLd(project: ViewProject, seo = getProjectSeo(project)): Record<string, unknown> | null {
	if (!seo) return null;
	const work = {
		'@type': seo.schemaType,
		'@id': `${seo.url}#project`,
		url: seo.url,
		name: project.title,
		description: seo.metaDescription,
		dateCreated: project.year,
		creator: { '@id': `${SITE_URL}/#adam-gemenez` },
		keywords: project.stack,
		...([project.github, project.live].filter(Boolean).length
			? { sameAs: [project.github, project.live].filter(Boolean) }
			: {}),
		...(seo.schemaType === 'SoftwareApplication'
			? { applicationCategory: 'BusinessApplication', operatingSystem: 'Web' }
			: {})
	};
	return {
		'@context': 'https://schema.org',
		'@graph': [
			personJsonLd(),
			work,
			{
				'@type': 'VideoObject',
				'@id': `${seo.url}#video`,
				name: seo.video.name,
				description: seo.video.description,
				uploadDate: seo.video.uploadDate,
				duration: seo.video.duration,
				thumbnailUrl: seo.video.thumbnailUrl,
				contentUrl: seo.video.contentUrl,
				transcript: seo.transcript.join(' '),
				about: { '@id': `${seo.url}#project` }
			},
			{
				'@type': 'BreadcrumbList',
				itemListElement: seo.breadcrumbs.map((item, index) => ({
					'@type': 'ListItem',
					position: index + 1,
					name: item.name,
					item: item.url
				}))
			}
		]
	};
}

/** Escape characters that can end an inline script or change its parsing. */
export function serializeJsonLd(value: unknown): string {
	return JSON.stringify(value)
		.replace(/&/g, '\\u0026')
		.replace(/</g, '\\u003c')
		.replace(/>/g, '\\u003e')
		.replace(/\u2028/g, '\\u2028')
		.replace(/\u2029/g, '\\u2029');
}
