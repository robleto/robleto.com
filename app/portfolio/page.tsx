import React from "react";
import { HybridContentFetcher } from "@/lib/hybridContentFetcher";
import { fetchNotionData } from "@/lib/notionContentFetcher";
import ProjectCardRow from "@/app/_components/views/common/ProjectCardRow";
import { getFeaturedApps, getFeaturedSites } from "@/lib/featuredProjects";
import PageIntro from "@/app/_components/layout/page/PageIntro";
import { Section, PillLink } from "@/app/_components/views/common/Section";
import { CaseStudyTiles, PostRows } from "@/app/_components/views/home/HomeSections";
import type { PortfolioItem, PostItem } from "@/types";
import { selectedCaseStudySlugs } from "@/lib/caseStudyOrder";

// Experience, leadership, and recognition quotes (from résumé and public recommendations)
const experience = [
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

const leadership = [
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

const recognitionQuotes = [
	{
		quote: "I think this is the best site redesign in Fool history.",
		attribution: "Tom G., CEO, 2015",
	},
	{
		quote: "You are an incredible leader, coach, and friend",
		attribution: "Holly F., UX Research Lead, 2022",
	},
	{
		quote:
			"Thank you for sharing our marketing work with our important stakeholders!",
		attribution: "Rebekah H., Dir. of Marketing, 2024",
	},
	{
		quote:
			"The graphics you created for our Nasdaq bell ringing were absolutely next level.",
		attribution: "Beth R., Director of Investor Relations, 2026",
	},
	{
		quote: "continually in awe of the breadth of skills you bring to the table",
		attribution: "Nate M., CTO, 2020",
	},
	{
		quote:
			"You are a respected leader at the company because you've earned it with your work.",
		attribution: "Lee B., Head of Culture & HR, 2015",
	},
	{
		quote:
			"I really appreciate your long and storied efforts that have created value for members",
		attribution: "David G., Co-Founder, 2009",
	},
	{
		quote: "you have been the best bosses",
		attribution: "Jenny M., Senior UX Designer, 2023",
	},
	{
		quote: "You've assembled a talented group and have been a terrific UX evangelist.",
		attribution: "Steve M., User Experience Designer, 2022",
	},
];

// Hand-picked "How I Think" posts, in display order
const selectedPostSlugs = [
	"designing-trust-in-financial-products",
	"building-the-boundaries-design-has-moved-to-before-the-prompt",
	"ai-in-design-isnt-just-about-speed-it-s-about-what-you-can-afford-to-discard",
	"20-years-of-fooldom",
];

// Recognition, split by audience: business press first, then design community
const pressRecognitions = [
	"Wall Street Journal", "Nasdaq", "Yahoo! News", "Business Wire", "AOL", "The News Journal", "Delaware Today", "Technical.ly Philly",
];
const communityRecognitions = [
	"UX Collective", "CSS Weekly", "CodePen Spark", "CodePen Trending",
	"CSS Winner", "CSS Author", "CSS Tricks", "Pure CSS Artists", "Dev Community", "Medium Trending", "Leaders of Awesomeness", "Dribbble New and Noteworthy",
	"Popular on Dribbble", "BootCamp", "DomainsArrival",
];

export const generateMetadata = () => ({
	title: "Portfolio — Greg Robleto",
	description: "Brand and creative leadership in investing and asset management: selected case studies, perspectives, and things I build.",
});

export default async function PortfolioPage() {
	const [postData, portfolioData, projectsData] = await Promise.allSettled([
		HybridContentFetcher.getAllPosts(),
		HybridContentFetcher.getPortfolioItems(),
		fetchNotionData({
			databaseId: process.env.NOTION_PROJECTS_DB_ID!,
			pageId: process.env.NOTION_PROJECTS_PAGE_ID!,
			entryType: "projects",
		}),
	]);

	// How I Think — hand-picked posts, ordered by the array above
	const postItems: PostItem[] =
		postData.status === "fulfilled" ? postData.value.listItems : [];

	const signalItems = selectedPostSlugs
		.map((slug) => postItems.find((post) => post.slug === slug))
		.filter((post): post is PostItem => Boolean(post));

	// Case studies — filtered to selected slugs, ordered by the array above
	const portfolioItems =
		portfolioData.status === "fulfilled" ? portfolioData.value.listItems : [];

	const selectedCaseStudies = selectedCaseStudySlugs
		.map((slug) => portfolioItems.find((item: any) => item.slug === slug))
		.filter(Boolean);

	// Side projects — selection and order live in lib/featuredProjects
	const allProjectItems =
		projectsData.status === "fulfilled" ? projectsData.value.listItems : [];
	const featuredApps = getFeaturedApps(allProjectItems as any[]).filter(
		(app: any) => app.slug !== "galacticweather"
	);
	const featuredSites = getFeaturedSites(allProjectItems as any[]);
	const galacticWeather = (allProjectItems as any[]).filter(
		(item: any) => item.slug === "galacticweather"
	);
	const removedSlugs = [
		"margincallme",
		"margin-call-me",
		"chatgptroll",
		"lightsabers",
		"palindrome",
		"holyshirtballs",
		"heresthething",
		"elsewhere-yearly",
		"meeplego",
	];
	const leadSlugs = ["brandmarks", "cssart"];
	const combined = [...featuredApps, ...featuredSites, ...galacticWeather].filter(
		(item: any) => !removedSlugs.includes(item.slug)
	);
	const featuredRow = [
		...leadSlugs
			.map((slug) => combined.find((item: any) => item.slug === slug))
			.filter(Boolean),
		...combined.filter(
			(item: any) => !leadSlugs.includes(item.slug) && item.slug !== "galacticweather"
		),
		...combined.filter((item: any) => item.slug === "galacticweather"),
	];

	const [leadCaseStudy, ...otherCaseStudies] = selectedCaseStudies as PortfolioItem[];

	return (
		<div>
			<PageIntro
				title="Portfolio"
				action={
					<div className="flex flex-wrap gap-3">
						<a
							href="/portfolio/resume-greg-robleto.pdf"
							className="inline-flex h-11 items-center rounded-full bg-pill px-5 text-[15px] font-medium text-pill-ink transition-opacity duration-200 hover:opacity-85"
						>
							Download résumé
						</a>
						<PillLink href="mailto:hello@robleto.com" className="h-11 px-5 text-[15px]">
							Email hello@robleto.com
						</PillLink>
					</div>
				}
			>
				<p>
					Brand and creative leader with 20 years in investing and asset
					management. I build the positioning, identity systems and
					AI-enabled production that keep a brand consistent at scale.
				</p>
			</PageIntro>

			{/* Case studies: the lead one wide, the rest in two columns */}
			{leadCaseStudy && (
				<section aria-labelledby="case-studies-heading">
					<h2 id="case-studies-heading" className="sr-only">
						Case studies
					</h2>
					<CaseStudyTiles items={[leadCaseStudy]} showSummary columns={1} />
					{otherCaseStudies.length > 0 && (
						<div className="mt-2">
							<CaseStudyTiles items={otherCaseStudies} showSummary columns={2} />
						</div>
					)}
				</section>
			)}

			{signalItems.length > 0 && (
				<Section
					id="thinking-heading"
					lead="How I think."
					follow="Trust, brand governance and design in the age of AI."
					action={{ href: "/posts", label: "All writing" }}
				>
					<PostRows items={signalItems} />
				</Section>
			)}

			<Section id="experience-heading" lead="Experience." follow="Twenty years across brand, product and teaching.">
				<ul className="rounded-lg bg-tile px-2 py-2">
					{experience.map((job, index) => (
						<li
							key={job.title + job.org}
							className={`grid gap-2 px-5 py-6 md:grid-cols-[1fr_auto] md:gap-10 ${index > 0 ? "border-t border-line" : ""}`}
						>
							<div>
								<h3 className="text-[17px] text-ink">{job.title}</h3>
								<p className="mt-1 text-[15px] text-muted">{job.org}</p>
								{job.roles && (
									<ul className="mt-4 space-y-1.5 text-[15px] text-muted">
										{job.roles.map((role) => (
											<li key={role}>{role}</li>
										))}
									</ul>
								)}
							</div>
							<p className="text-sm text-muted md:text-right">{job.dates}</p>
						</li>
					))}
				</ul>
			</Section>

			<Section id="leadership-heading" lead="Leadership." follow="Boards, founding and mentoring outside the day job.">
				<ul className="grid gap-2 md:grid-cols-3">
					{leadership.map((item) => (
						<li key={item.title} className="flex flex-col rounded-lg bg-tile p-7">
							<h3 className="text-[17px] leading-snug text-ink">{item.title}</h3>
							<p className="mt-1 text-[15px] text-muted">{item.org}</p>
							<p className="mt-5 flex-1 text-[15px] leading-relaxed text-muted">{item.note}</p>
							<p className="mt-6 text-sm text-muted">{item.dates}</p>
						</li>
					))}
				</ul>
			</Section>

			<Section id="recognition-heading" lead="In their words." follow="Notes from CEOs, peers and the people I’ve led.">
				<ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
					{recognitionQuotes.map((item) => (
						<li key={item.quote}>
							<figure className="flex h-full flex-col justify-between rounded-lg bg-tile p-7">
								<blockquote className="text-[19px] leading-[1.4] tracking-[-0.01em] text-ink">
									&ldquo;{item.quote}&rdquo;
								</blockquote>
								<figcaption className="mt-8 text-sm text-muted">{item.attribution}</figcaption>
							</figure>
						</li>
					))}
				</ul>
			</Section>

			<Section id="press-heading" lead="Featured in." follow="Business press, and the design community.">
				<div className="grid gap-2 md:grid-cols-2">
					<div className="rounded-lg bg-tile p-7">
						<h3 className="text-[15px] text-muted">Press and markets</h3>
						<ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
							{pressRecognitions.map((name) => (
								<li key={name} className="text-[17px] text-ink">
									{name}
								</li>
							))}
						</ul>
					</div>
					<div className="rounded-lg bg-tile p-7">
						<h3 className="text-[15px] text-muted">Design community</h3>
						<ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5">
							{communityRecognitions.map((name) => (
								<li key={name} className="text-[15px] text-ink/80">
									{name}
								</li>
							))}
						</ul>
					</div>
				</div>
			</Section>

			{featuredRow.length > 0 && (
				<Section
					id="side-projects-heading"
					lead="Side projects."
					follow="Products and sites I design, build and ship end to end."
					action={{ href: "/projects", label: "All projects" }}
				>
					<ProjectCardRow items={featuredRow} />
				</Section>
			)}
		</div>
	);
}
