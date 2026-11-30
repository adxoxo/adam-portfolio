// Source-managed public entries for Adam's own apps that have no CMS row. Like the Lead
// Flow catalog, these are authored public content in code: they create no Supabase
// records, and a visible CMS row with the same id wins.

import type { Project } from './projects';

export const APP_PROJECTS: Project[] = [
	{
		id: 'telegram_info',
		title: 'telegram info',
		cluster: 'fullstack',
		status: 'featured',
		year: '2026',
		summary: 'a personal inbox app for android, ios and the web: drop a thought, a link or a photo into chat, and ai sorts it into a note with a category, tags and a due date.',
		outcomes: ['every capture is saved on the device before any network call, so nothing waits on a signal', 'the ai fills in the note, and a manual edit is never overwritten by a late ai result'],
		stack: ['react native', 'expo', 'typescript', 'sqlite', 'deepseek'],
		schematic: ['chat capture', 'on-device sqlite', 'ai queue', 'deepseek extraction', 'note library'],
		github: '',
		x: 50,
		y: 50
	}
];
