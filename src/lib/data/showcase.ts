// Source-managed public entries added on 2026-11-30: two work samples (the script finder and the
// maintenance desk), Aquryu OS, Relay, the Telegram bots, and the law and dental demos. Like the Lead Flow catalog and the app
// entries, these are authored public content in code: they create no Supabase records, and a
// visible CMS row with the same id wins. The work samples never name the company or client
// they were first made for.

import type { Project } from './projects';

export const SHOWCASE_PROJECTS: Project[] = [
	{
		id: 'script_finder',
		title: 'competitor script finder',
		cluster: 'ai',
		status: 'featured',
		year: '2026',
		summary: 'a web tool for short-form video teams: enter 4 to 11 public instagram accounts and mark one as the client. it finds the top posts of the last 90 days, transcribes them, compares them and writes 3 new scripts for the client.',
		outcomes: ['each step is a short request from the browser, so a run fits the 10 ms cpu limit of the free cloudflare plan', 'every paid step saves its result, so a repeat call or a recent set costs nothing'],
		stack: ['javascript', 'cloudflare pages functions', 'cloudflare kv', 'apify', 'openai speech to text', 'claude'],
		schematic: ['account list', 'apify scrape', 'top 10 per account', 'transcripts', 'claude analysis', '3 scripts'],
		features: [
			{ label: 'short steps', detail: 'the page calls start, status, transcribe and analyze one after another, and nine transcript batches of two posts run at a time.' },
			{ label: 'untrusted browser', detail: 'the browser sends only usernames, a run id and a batch number. the server reads accounts, audio links and transcripts from its own storage.' },
			{ label: 'data, not instructions', detail: 'captions and transcripts reach the model as one delimited json block, and code handles the empty cases.' }
		],
		github: 'https://github.com/adxoxo/ig-competitor-scripts',
		x: 50,
		y: 50
	},
	{
		id: 'maintenance_desk',
		title: 'property maintenance desk',
		cluster: 'automation',
		status: 'featured',
		year: '2026',
		summary: "a maintenance desk for property managers with 50 to 400 doors: a tenant's leak text becomes a work order with a booked slot, an owner update with the approved photo, and a monthly owner pack. it sits next to the recurring maintenance calendar.",
		outcomes: ['fixed rules book the urgent repair; an unknown safety answer goes to the on-call manager instead', 'one order number ties the tenant report, the calendar entry, the vendor and owner messages and the month-end pack'],
		stack: ['react', 'typescript', 'vite', 'cloudflare workers', 'd1', 'claude haiku api', 'ics'],
		schematic: ['tenant text and photo', 'two fixed questions', 'fixed rules', 'work order and ics', 'owner update', 'owner pack'],
		features: [
			{ label: 'rules decide', detail: 'the model may only return a known category and the answers it used. assignment, the slot and the owner photo follow fixed rules.' },
			{ label: 'checked ai with a fallback', detail: 'a reply that fails the check or times out is replaced by a rule-based draft. the live demo caps calls per day and caches the result.' },
			{ label: 'one record', detail: "the vendor's completion uses the same order number, so the owner update and the month-end pack change on their own, in the property's time zone." },
			{ label: 'the recurring calendar', detail: 'the original preventative maintenance calendar (due dates, overdue flags, completion notes and photos) stays as the desk\'s other half.' }
		],
		why: 'owners judge managers on how fast they hear back. one record from tenant text to owner report means the update goes out the same evening.',
		live: 'https://realest.aquryu.space/?view=maintenance-desk',
		github: '',
		x: 50,
		y: 50
	},
	{
		id: 'relay',
		title: 'relay',
		cluster: 'fullstack',
		status: 'featured',
		year: '2026',
		summary: 'a phone app for running claude and codex coding sessions away from the desk: see every session with its project and state, send a prompt to a live terminal, approve a pending request and open the agent\'s preview.',
		outcomes: ['relay checks the visible prompt in the terminal before it sends an approval', 'a preview link is offered only after relay has checked the route'],
		stack: ['react', 'typescript', 'vite', 'xterm.js', 'fastapi', 'sqlite', 'websockets', 'tmux', 'podman', 'tailscale'],
		schematic: ['phone', 'relay api', 'tmux panes', 'claude / codex', 'preview gateway'],
		github: '',
		x: 50,
		y: 50
	},
	{
		id: 'telegram_bots',
		title: 'personal telegram bots',
		cluster: 'automation',
		status: 'featured',
		year: '2026',
		summary: 'two telegram bots for daily capture: an ai inbox that files thoughts, links and photos into notion with a category and a due date, and a habit bot that logs check-ins from plain sentences, sends an 8 am reminder and reports the week.',
		outcomes: ['each capture is confirmed in the chat with its category and a notion link', 'a habit is logged from a plain sentence, with undo, a daily checklist and a weekly streak'],
		stack: ['node.js', 'typescript', 'grammy', 'telegram bot api', 'deepseek', 'notion api', 'jsonl', 'sqlite'],
		schematic: ['telegram chat', 'deepseek classification', 'notion inbox', 'habit log', '8 am reminder'],
		github: '',
		x: 50,
		y: 50
	},
	{
		id: 'aquryu_os',
		title: 'aquryu os',
		cluster: 'automation',
		status: 'featured',
		year: '2026',
		summary: 'my own system for a one-person agency: a chat that adds clients and drafts invoices, and a next column that ranks leads, client tasks, notion notes and plane tickets against my goals.',
		outcomes: ['the assistant only proposes; a change is saved after one click, and only if the record has not changed since', 'amounts and dates in the morning briefing come from the database, never from the model'],
		stack: ['python', 'fastapi', 'sqlite', 'claude api', 'plane api', 'notion api', 'cloudflare tunnel'],
		schematic: ['chat line', 'proposal card', 'approve', 'client and invoice', 'next column', 'plane board'],
		features: [
			{ label: 'approve before write', detail: 'the model reads records and proposes fixed actions. each write runs after a click and stops if the record changed in between.' },
			{ label: 'numbers from the database', detail: "the model writes the briefing's words around numbered slots. a digit or dollar sign of its own sends the plain list instead." },
			{ label: 'one board', detail: 'plane tickets assigned to me sit next to client tasks. plane is read every five minutes and a drag saves the new state.' }
		],
		why: 'separate tools hid the whole picture of a client. one screen with a chat that can only propose keeps the work fast and every change deliberate.',
		github: '',
		x: 50,
		y: 50
	},
	{
		id: 'law_intake',
		title: 'intake to retainer',
		cluster: 'ai',
		status: 'featured',
		year: '2026',
		summary: 'an intake desk for small law firms: every web inquiry gets an instant reply and an ai draft brief, staff check it and clear conflicts, and one click sends the engagement letter and payment link.',
		outcomes: ['the ai only drafts; the reply and the letter are templates, and a person approves before anything goes out', 'a plain name check finds conflicts, and only the lawyer can clear a match'],
		stack: ['javascript', 'cloudflare workers', 'cloudflare kv', 'claude haiku'],
		schematic: ['web form', 'instant reply', 'ai draft brief', 'party and conflict check', 'letter and payment link', 'matter opened'],
		features: [
			{ label: 'facts, not advice', detail: 'the brief quotes the person\'s own words, lists documents to request and flags deadlines for staff; it never computes one.' },
			{ label: 'conflict check', detail: 'every named person must be on the party list; plain name matching against the firm\'s contacts, and only the lawyer clears a match.' },
			{ label: 'checked output', detail: 'the model answer must pass a fixed check, briefs for the fixed samples are cached, and the desk falls back to plain rules.' }
		],
		live: 'https://law.aquryu.space',
		github: '',
		x: 50,
		y: 50
	},
	{
		id: 'owner_scorecard',
		title: 'dental owner scorecard',
		cluster: 'ai',
		status: 'featured',
		year: '2026',
		summary: 'a monthly scorecard for dental groups with 1 to 5 locations: one file of month-end totals shows each gap to the top 10% in dollars, the location to start with, and a short owner note with one action for the week.',
		outcomes: ['the owner sees $156,200 of case-acceptance gap and $52,100 of collections gap on the first screen (fictional sample)', 'the ai only picks points and an action from fixed lists; every figure in the note comes from the scorecard'],
		stack: ['react', 'typescript', 'vite', 'tailwind', 'papa parse', 'cloudflare workers', 'claude haiku api'],
		schematic: ['month-end totals csv', 'file check', 'kpi math', 'gaps to top 10%', 'owner note'],
		features: [
			{ label: 'gaps in dollars', detail: 'collections, case acceptance, hygiene reappointment, no-shows and new patients against the average and the top 10%, with the source on the page.' },
			{ label: 'figures from code', detail: 'the model returns ids only. code writes each sentence, so the note cannot invent a number. an unknown id, an error or a timeout shows the standard note.' },
			{ label: 'totals only', detail: 'the file holds location totals, never patient records. an imported file stays in the browser and never reaches the ai.' }
		],
		why: 'most owners never see their numbers next to the best practices. one file and one page turn that into a dollar gap and one thing to do this week.',
		live: 'https://clinic.aquryu.space',
		github: '',
		x: 50,
		y: 50
	}
];
