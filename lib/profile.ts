// Profile facts shown on /portfolio and /about, and read by the Ask box
// (app/api/ask). Edit here and every surface stays in step.

export const experience = [
	{
		title: "Head of Brand, Marketing & Product Design",
		org: "Motley Fool Asset Management",
		dates: "Jan 2023 – Present",
	},
	{
		title: "Brand, Creative & Product Leadership",
		org: "The Motley Fool",
		dates: "2006 – 2022",
		roles: [
			"Head of Brand Design and Identity, 2019–2021",
			"Head of Product Design & UX Research, 2020–2022",
			"Head of Digital Product Experience, 2016–2020",
			"Lead Brand Strategist, 2011–2012",
			"Head of Creative Services, 2009–2011",
		],
	},
	{
		title: "Design Faculty",
		org: "Ohio State University and Boston University",
		dates: "2008–2010, 2022–2023",
	},
];

export const leadership = [
	{
		title: "Co-Founder, Managing Director & Board Member (Emeritus)",
		org: "Delaware Shakespeare Festival",
		dates: "2004 – 2024",
		note: "Built the brand and sponsorships behind a $500K+ annual budget.",
	},
	{
		title: "Board Member & Technical Advisor",
		org: "Rockville HSBC",
		dates: "2024 – Present",
		note: "Advise the board on design and technology strategy, optimizing digital comms and branding.",
	},
	{
		title: "Design Mentor",
		org: "University of Delaware, via Mentor Collective",
		dates: "2020 – 2023",
		note: "Mentored aspiring designers on portfolio development and career growth.",
	},

];

export type Proof = { year: string; text: string; href?: string; linkText?: string };

export const proofPoints: Proof[] = [
	{
		year: "Now",
		text: "Own the brand system at Motley Fool Asset Management, built so the compliant, on-brand choice is also the fastest one for in-house teams, contractors, and agencies.",
		href: "/portfolio/brand-governance-system",
		linkText: "Case study",
	},
	{
		year: "2024",
		text: "Designed the MFAM billboard that ran in Times Square.",
	},
	{
		year: "2021",
		text: "Led design and development of The Motley Fool's design system, a Storybook component library.",
		href: "/portfolio/design-system",
		linkText: "Case study",
	},
	{
		year: "2021",
		text: "First designer nominated to The Motley Fool Hall of Fame.",
	},
	{
		year: "2020",
		text: "Led the roll-out of The Motley Fool's enterprise-wide global rebrand.",
		href: "/portfolio/rebranding",
		linkText: "Case study",
	},
	{
		year: "2020",
		text: "Rebuilt the design function at The Motley Fool: process, philosophy, and a team of 10.",
	},
];

export type Topic = { title: string; text: string; href?: string };

export const topics: Topic[] = [
	{
		title: "Design before the prompt",
		text: "Where a designer's judgment goes once AI can produce both the artifacts and the systems.",
		href: "/posts/building-the-boundaries-design-has-moved-to-before-the-prompt",
	},
	{
		title: "Brand under compliance",
		text: "Building trust and speed in regulated marketing, without treating review as the enemy.",
		href: "/posts/designing-trust-in-financial-products",
	},
	{
		title: "Design systems as governance",
		text: "Getting in-house teams, contractors, and agencies to ship one brand.",
	},
];
