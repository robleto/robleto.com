import React from "react";
import Link from "next/link";
import PageIntro from "@/app/_components/layout/page/PageIntro";
import { Section, PillLink } from "@/app/_components/views/common/Section";

// About is written for someone deciding whether to hire, book, or partner:
// positioning, proof, what to ask for, then the personal note. Copy lives here
// (like /portfolio) rather than in Notion so it is reviewed before it ships.

export const generateMetadata = () => ({
	title: "About — Greg Robleto",
	description:
		"Creative leader across brand, marketing and product at Motley Fool Asset Management. 20 years designing for investing and asset management.",
});

type Proof = { year: string; text: string; href?: string; linkText?: string };

const proofPoints: Proof[] = [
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

type Topic = { title: string; text: string; href?: string };

const topics: Topic[] = [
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

const linkClass =
	"text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-ink";

export default function AboutPage() {
	return (
		<div>
			<PageIntro
				title="About"
				action={
					<div className="flex flex-wrap gap-3">
						<a
							href="mailto:hello@robleto.com"
							className="inline-flex h-11 items-center rounded-full bg-pill px-5 text-[15px] font-medium text-pill-ink transition-opacity duration-200 hover:opacity-85"
						>
							Email hello@robleto.com
						</a>
						<PillLink href="/portfolio/resume-greg-robleto.pdf" className="h-11 px-5 text-[15px]">
							Download résumé
						</PillLink>
					</div>
				}
			>
				<p>
					Creative leader across brand, marketing and product at Motley Fool
					Asset Management. Twenty years in investing and asset management.
				</p>
			</PageIntro>

			{/* What I do: the thesis as a statement, the argument in grey */}
			<section aria-label="What I do" className="max-w-3xl">
				<p className="text-[26px] leading-[1.3] tracking-[-0.02em] text-ink md:text-[32px] md:leading-[1.25]">
					I think the most important design work now happens before
					anything gets made.
				</p>
				<div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
					<p>
						AI can produce the artifact, and increasingly the system
						behind it. What it can&rsquo;t do is decide what a brand
						stands for, what it will and won&rsquo;t say, and where the
						edges are. In regulated finance that was always the job.
						Review just made it visible.
					</p>
					<p>
						So that is where I spend my time: setting the boundaries that
						let designers, contractors, agencies, and AI tools move fast
						and still ship one brand.
					</p>
					<p>
						I also still build. I code components, ship apps, and
						prototype the AI workflows I later bring to the team. The{" "}
						<Link href="/projects" className={linkClass}>
							side projects
						</Link>{" "}
						on this site are where that practice happens.
					</p>
				</div>
			</section>

			<Section id="proof-heading" lead="Selected proof." follow="What the last six years produced.">
				<ul className="rounded-lg bg-tile px-2 py-2">
					{proofPoints.map((item, index) => (
						<li
							key={item.text}
							className={`grid grid-cols-[3.5rem_1fr] items-baseline gap-4 px-5 py-5 md:grid-cols-[5rem_1fr_auto] md:gap-8 ${
								index > 0 ? "border-t border-line" : ""
							}`}
						>
							<span className="text-sm text-muted">{item.year}</span>
							<span className="text-[17px] leading-relaxed text-ink">{item.text}</span>
							{item.href && (
								<span className="col-start-2 md:col-start-auto">
									<PillLink href={item.href} tone="tile" className="h-9">
										{item.linkText}
									</PillLink>
								</span>
							)}
						</li>
					))}
				</ul>
			</Section>

			<Section
				id="speaking-heading"
				lead="Speaking and advising."
				follow="Three subjects I can speak on or help a team work through."
			>
				<ul className="grid gap-2 md:grid-cols-3">
					{topics.map((topic) => (
						<li key={topic.title} className="flex flex-col rounded-lg bg-tile p-7">
							<h3 className="text-[19px] leading-snug tracking-[-0.01em] text-ink">{topic.title}</h3>
							<p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{topic.text}</p>
							{topic.href && (
								<PillLink href={topic.href} tone="tile" className="mt-7 self-start">
									Read the essay
								</PillLink>
							)}
						</li>
					))}
				</ul>
				<p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted">
					I&rsquo;ve taught design courses through 2U, mentored designers at
					the University of Delaware, and advised a software CEO on design
					systems.
				</p>
			</Section>

			<Section id="story-heading" lead="How I got here." follow="Four careers that turned out to be one.">
				<div className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted">
					<p>
						I&rsquo;ve performed at Walt Disney World, designed
						Wawa&rsquo;s website early in my career, co-founded the
						Delaware Shakespeare Festival, and spent twenty years at The
						Motley Fool. It looks like four careers. It is one: an
						audience, a script somebody else has to approve, and a show
						that still has to be good.
					</p>
					<p>
						Outside work I&rsquo;m a husband and a dad, I run Creative
						Madness, a studio and shop for my illustrations, and I make
						CSS art out of a single div, for reasons I can&rsquo;t fully
						defend.
					</p>
				</div>
			</Section>
		</div>
	);
}
