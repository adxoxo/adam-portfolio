// Public, source-managed personal projects. Visible same-id CMS rows retain precedence.
import type { Project } from './projects';

export const PERSONAL_PROJECTS: Project[] = [
	{
		id: 'p71_link',
		title: 'p71 link',
		cluster: 'embedded',
		status: 'archive',
		year: '2026',
		summary: 'an independent android companion for a colmi p71j watch: direct bluetooth control, local records and a custom dragon watch face.',
		outcomes: ['watch settings use separate readbacks to confirm the received values', 'the custom orbit dragon face reached the physical watch'],
		stack: ['java', 'android', 'bluetooth le', 'python'],
		schematic: ['android app', 'bluetooth le', 'p71j watch', 'setting readback'],
		features: [
			{ label: 'direct connection', detail: 'native android bluetooth handles the watch protocol without an account or third-party runtime library.' },
			{ label: 'local records', detail: 'received activity, heart-rate and sleep records stay in private app storage until an explicit export.' },
			{ label: 'development scope', detail: 'validated on one p71j; broader compatibility and several optional phone features remain unverified.' }
		],
		why: 'a companion app gives me control over the interface and supported watch commands. the watch retains its original firmware.',
		cover: '/projects/p71-link.svg',
		github: 'https://github.com/adxoxo/p71-link',
		x: 50, y: 50
	},
	{
		id: 'home_command_center',
		title: 'home assistant room control',
		cluster: 'automation',
		status: 'archive',
		year: '2026',
		summary: 'a self-hosted home assistant dashboard joins an lg aircon, a levoit purifier and outdoor weather, with a custom response to heat.',
		outcomes: ['one dashboard controls both brands and shows room temperature, pm2.5 and filter life', 'at 35°c outdoor heat index, the heat rule requests cool mode, the lowest supported target and the confirmed maximum fan'],
		stack: ['home assistant', 'yaml', 'python', 'docker'],
		schematic: ['outdoor weather', 'heat-index rule', 'home assistant', 'lg thinq / vesync'],
		features: [
			{ label: 'custom heat rule', detail: 'fresh outdoor data drives one boost per hot period; a lower heat index rearms the rule, and a restart pauses automatic control.' },
			{ label: 'supported integrations', detail: 'lg thinq and vesync connect the appliances through their cloud services; the dashboard and rules run on my own host.' },
			{ label: 'current scope', detail: 'the live ac check confirmed 16°c and high fan after one manual retry; purifier haze automation is a planned next step.' }
		],
		why: 'device auto modes do not express every rule i want. home assistant lets me define the conditions across supported brands.',
		cover: '/projects/home-command-center.svg',
		github: 'https://github.com/adxoxo/home-command-center',
		x: 50, y: 50
	}
];
