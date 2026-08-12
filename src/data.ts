import type { ResumeData } from './types.ts'

export const data = {
	fullName: 'Juana Langworth',
	tagline: 'Data Wrangler',
	keywords: ['data wrangling', 'data analysis', 'data visualization'],

	hiddenText: null,

	photo: 'placeholder.svg',

	contactInfo: {
		github: 'juana-langworth',
		linkedin: 'https://www.linkedin.com/in/juana-langworth/',
		phone: '+44 8888 888 888',
		email: 'juana.langworth@gmail.com',
		homepage: 'https://www.juanalangworth.com',
	},

	experience: [
		{
			companyName: null,
			roles: [
				{
					jobTitle: 'Independent Systems Consultant',
					dates: [
						['2026-01', 'Present'],
						['2018-11', '2019-04'],
					],
					responsibilities: [
						'Design lightweight internal tools for scheduling, intake, and reporting workflows',
						'Advise small teams on delivery processes, documentation, and release hygiene',
					],
				},
			],
		},

		{
			companyName: 'Northstar Atlas',
			title: 'Operations and Research',
			roles: [
				{
					jobTitle: 'Research Operations Director',
					dates: [['2020-11', '2025-11']],
					responsibilities: [
						'Built and maintained operational tooling for multi-region research programs',
						'Connected planning systems with survey platforms, analytics services, and internal APIs',
						'Authored operating playbooks, service docs, and onboarding guides for delivery teams',
						'Owned the public knowledge hub and shipped bespoke workflow extensions',
					],
				},
				{
					jobTitle: 'Program Design Director',
					dates: [['2020-11', '2023-01']],
					responsibilities: [
						'Ran service design processes for research synthesis, stakeholder reporting, and editorial delivery',
						'Defined review standards and quality controls for insights production across distributed teams',
					],
				},
			],
		},

		{
			companyName: 'Harbor Loop Studio',
			roles: [
				{
					jobTitle: 'Product Systems Developer',
					dates: [['2019-05', '2021-01']],
					responsibilities: [
						'Built and documented internal web platforms for clients in civic services and applied research',
					],
				},
			],
		},

		{
			companyName: 'Meridian Fieldworks',
			title: 'Editorial Operations',
			roles: [
				{
					jobTitle: 'Senior Delivery Manager',
					dates: [['2017-11', '2018-11']],
					responsibilities: [
						'Led mixed teams of researchers, editors, and QA specialists for enterprise documentation programs',
						'Coached contributors on platform concepts, writing standards, and service design principles',
					],
				},
				{
					jobTitle: 'Lead Editorial Strategist',
					dates: [['2016-07', '2017-11']],
					responsibilities: [
						'Scaled a new delivery group from 0 to 9 contributors in a newly opened office',
						'Improved publication quality by turning client review patterns into repeatable editorial checks',
					],
				},
				{
					jobTitle: 'Operations Lead',
					dates: [['2015-07', '2016-07']],
					responsibilities: [
						'Managed and trained a team of 6 documentation specialists',
						'Worked with clients to align scope, outputs, and operating expectations',
						'Produced and edited product, policy, and campaign material to house standards',
					],
				},
			],
		},

		{
			companyName: null,
			roles: [
				{
					jobTitle: 'Independent Learning Facilitator',
					dates: [['2014-08', '2016-07']],
					responsibilities: [
						'Delivered small-group language and study-skills sessions for children aged 6 to 8',
					],
				},
			],
		},
	],

	education: [
		{
			qualification: 'Inclusive Learning Support Certificate',
			schoolName: 'Redwood Training College',
			details: ['Inclusive classroom support, Level 2'],
			dates: [['2026-04', '2026-06']],
		},

		{
			qualification: 'Full-Stack Product Development Certificate',
			schoolName: 'Foundry Labs Academy',
			details: [
				'TypeScript application development',
				'Web interface engineering',
				'Component-driven frontend systems',
				'Mobile-first product prototyping',
				'Relational database design',
			],
			dates: [['2018-10', '2018-12']],
		},

		{
			qualification: 'Advanced Language Studies Certificates',
			schoolName: 'Eastbridge Institute',
			details: [
				'Advanced spoken Mandarin',
				'Reading historical texts',
				'Professional communication for business settings',
			],
			dates: [['2014-09', '2015-07']],
		},

		{
			qualification: 'Teaching Practice Certificate',
			schoolName: 'International Teaching Institute',
			details: [
				'Practical methods for teaching English to multilingual learners',
			],
			dates: [['2011-06', '2011-12']],
		},

		{
			qualification: 'BA (Hons) Cultural Theory',
			schoolName: 'North Fen University',
			details: [
				'First-class honours',
			],
			dates: [['2009-09', '2012-07']],
			isDegree: true,
		},
	],

	misc: [
		'Cross-functional collaboration',
		'Process improvement and documentation',
		'Research support, communication, and stakeholder coordination',
	],
} satisfies ResumeData
