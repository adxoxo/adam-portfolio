// Source-managed public entries added on 2026-11-30: two work samples (the script finder and the
// maintenance calendar), Aquryu OS, Relay and the Telegram bots. Like the Lead Flow catalog and the app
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
		id: 'maintenance_calendar',
		title: 'property maintenance calendar',
		cluster: 'fullstack',
		status: 'featured',
		year: '2026',
		summary: 'a preventative maintenance calendar for property managers: every recurring task sits under its property with its next due date, overdue work is flagged, and a task marked done can keep a note and a photo.',
		outcomes: ['a manager sees overdue work per property without scanning every row', 'completions, notes and photos stay saved in the browser after a reload'],
		stack: ['react', 'typescript', 'vite', 'indexeddb', 'papa parse'],
		schematic: ['task list', 'next due date', 'overdue flags', 'mark done, note, photo', 'browser storage'],
		features: [
			{ label: 'calendar-month dates', detail: 'next due is the last completion plus whole months, on local dates, clamped to the last day of a short month.' },
			{ label: 'derived status', detail: 'due dates, overdue flags and counts are calculated from the stored completions, so they cannot disagree.' },
			{ label: 'saved in the browser', detail: 'completion records and photos are kept in indexeddb; there is no server or shared account.' }
		],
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
	}
];
