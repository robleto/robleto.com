import React from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/app/_components/motion/Reveal";
import type { PortfolioItem, PostItem } from "@/types";

/*
 * Home page building blocks. Each band has a different shape (split,
 * strip, grid, list) so the page resets the eye every screen and stays
 * easy to scan.
 */

const RESUME_HREF = "/portfolio/resume-greg-robleto.pdf";

// ─── Hero ────────────────────────────────────────────────────────────────

export function HomeHero() {
	return (
		<section
			aria-label="Introduction"
			className="border-b border-line pb-16 pt-16 md:pb-20 md:pt-24 dark:border-line-dark"
		>
			<div className="flex items-center gap-3">
				<Image
					src="/_brand/greg-ai.jpg"
					alt="Greg Robleto"
					width={40}
					height={40}
					className="rounded-full"
					priority
				/>
				<p className="flex items-center gap-2 font-mono text-xs text-muted dark:text-muted-dark">
					<span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
					Creative leader · Rockville, MD
				</p>
			</div>

			<h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-5xl md:text-6xl dark:text-ink-dark">
				Brand systems that hold up at scale.{" "}
				<span className="text-muted/80 dark:text-muted-dark">
					Built with AI in the workflow.
				</span>
			</h1>

			<p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted dark:text-muted-dark">
				Twenty years in investing and asset management. I lead brand,
				marketing and product design at Motley Fool Asset Management,
				building the positioning, identity systems, and AI-enabled
				production that keep a brand consistent.
			</p>

			<div className="mt-10 flex flex-wrap items-center gap-3">
				<a
					href={RESUME_HREF}
					className="rounded bg-ink px-5 py-3 text-sm font-medium text-ground transition-opacity duration-200 hover:opacity-85 dark:bg-ink-dark dark:text-ground-dark"
				>
					Download résumé
				</a>
				<a
					href="mailto:hello@robleto.com"
					className="rounded border border-line px-5 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink dark:border-line-dark dark:text-ink-dark dark:hover:border-ink-dark"
				>
					Get in touch
				</a>
				<span className="ml-1 font-mono text-xs text-muted dark:text-muted-dark">
					hello@robleto.com
				</span>
			</div>
		</section>
	);
}

// ─── Case study: alternating split ───────────────────────────────────────

type CaseStudyFeatureProps = {
	item: PortfolioItem;
	index: number;
	/** Put the image on the left */
	flip?: boolean;
};

export function CaseStudyFeature({ item, index, flip = false }: CaseStudyFeatureProps) {
	const slug = item.slug ?? "";
	const href = slug ? `/portfolio/${slug}` : "/portfolio";
	const imageSrc = slug
		? `/portfolio/${slug}.png`
		: typeof item.image === "string"
		? item.image.trim()
		: "";
	const tags = Array.isArray(item.tags) ? item.tags.slice(0, 3) : [];
	const number = String(index + 1).padStart(2, "0");

	return (
		<Reveal
			as="section"
			className="border-b border-line py-16 md:py-20 dark:border-line-dark"
		>
			<Link
				href={href}
				aria-label={`Case study: ${item.title ?? "Untitled"}`}
				className="group grid items-center gap-8 md:grid-cols-[1fr_1.35fr] md:gap-14"
			>
				<div className={`min-w-0 ${flip ? "md:order-2" : ""}`}>
					<p className="font-mono text-xs text-muted dark:text-muted-dark">
						{number} / Case study
					</p>
					<h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-ink md:text-4xl dark:text-ink-dark">
						{item.title ?? "Untitled"}
					</h2>
					{item.subtitle && (
						<p className="mt-4 text-base leading-relaxed text-muted dark:text-muted-dark">
							{item.subtitle}
						</p>
					)}
					{tags.length > 0 && (
						<ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics">
							{tags.map((tag) => (
								<li
									key={tag}
									className="rounded-[3px] border border-line px-2 py-1 font-mono text-[11px] text-muted dark:border-line-dark dark:text-muted-dark"
								>
									{tag}
								</li>
							))}
						</ul>
					)}
					<span className="mt-7 inline-block border-b border-ink pb-0.5 text-sm font-medium text-ink transition-colors duration-200 group-hover:border-accent dark:border-ink-dark dark:text-ink-dark">
						Read the case study →
					</span>
				</div>

				<div
					className={`relative aspect-[16/10] min-w-0 overflow-hidden rounded-md border border-line bg-surface dark:border-line-dark dark:bg-surface-dark ${
						flip ? "md:order-1" : ""
					}`}
				>
					{imageSrc && (
						<Image
							src={imageSrc}
							alt=""
							fill
							sizes="(max-width: 768px) 100vw, 640px"
							quality={75}
							className="motion-card-media object-cover"
						/>
					)}
				</div>
			</Link>
		</Reveal>
	);
}

// ─── Tools: horizontal strip ─────────────────────────────────────────────

// Edit this list to match the tools actually in daily use.
const TOOLS = [
	"Figma",
	"Claude",
	"Adobe CC",
	"Notion",
	"Midjourney",
	"Next.js",
	"Netlify",
	"Canva",
];

export function ToolsBand() {
	return (
		<section
			aria-label="Tools"
			className="flex flex-col gap-5 border-b border-line py-9 md:flex-row md:items-center md:gap-12 dark:border-line-dark"
		>
			<h2 className="shrink-0 font-mono text-xs font-normal text-muted dark:text-muted-dark">
				Daily tools
			</h2>
			<ul className="flex flex-1 flex-wrap gap-x-8 gap-y-3 text-base font-semibold text-ink/80 md:justify-between md:text-lg dark:text-ink-dark/80">
				{TOOLS.map((tool) => (
					<li key={tool}>{tool}</li>
				))}
			</ul>
		</section>
	);
}

// ─── Skills: ruled grid ──────────────────────────────────────────────────

const SKILLS = [
	{ title: "Brand architecture", body: "Master brand, fund and product naming that scales." },
	{ title: "Identity systems", body: "Type, color and layout rules built to be reused." },
	{ title: "Brand governance", body: "Guardrails that make the compliant choice the easy one." },
	{ title: "AI-enabled production", body: "Workflows that ship more without losing the brand." },
	{ title: "Creative direction", body: "Campaigns, video and launch moments." },
	{ title: "Product design", body: "Investor-facing tools and web experiences." },
	{ title: "Team leadership", body: "Building and growing in-house design teams." },
	{ title: "Teaching & mentoring", body: "Design faculty and long-time mentor." },
];

export function SkillsGrid() {
	return (
		<Reveal as="section" className="border-b border-line py-16 md:py-20 dark:border-line-dark">
			<div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
				<h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink md:text-3xl dark:text-ink-dark">
					What I bring{" "}
					<span className="font-medium text-muted dark:text-muted-dark">to a team</span>
				</h2>
				<span className="font-mono text-xs text-muted dark:text-muted-dark">
					{SKILLS.length} capabilities
				</span>
			</div>
			<ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4 dark:border-line-dark dark:bg-line-dark">
				{SKILLS.map((skill) => (
					<li key={skill.title} className="bg-surface p-6 dark:bg-surface-dark">
						<h3 className="text-[15px] font-semibold text-ink dark:text-ink-dark">
							{skill.title}
						</h3>
						<p className="mt-1.5 text-sm leading-relaxed text-muted dark:text-muted-dark">
							{skill.body}
						</p>
					</li>
				))}
			</ul>
		</Reveal>
	);
}

// ─── More work: numbered link grid ───────────────────────────────────────

type MoreWorkItem = { slug: string; title: string };

export function MoreWorkBand({ items, startAt }: { items: MoreWorkItem[]; startAt: number }) {
	if (items.length === 0) return null;
	return (
		<Reveal as="section" className="border-b border-line py-14 md:py-16 dark:border-line-dark">
			<div className="mb-6 flex items-baseline justify-between gap-4">
				<h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink md:text-3xl dark:text-ink-dark">
					More work
				</h2>
				<Link
					href="/portfolio"
					className="text-sm font-medium text-ink hover:text-accent dark:text-ink-dark"
				>
					All work →
				</Link>
			</div>
			<ul className="grid gap-x-10 border-t border-line md:grid-cols-2 dark:border-line-dark">
				{items.map((item, i) => (
					<li key={item.slug} className="border-b border-line dark:border-line-dark">
						<Link
							href={`/portfolio/${item.slug}`}
							className="group flex items-baseline gap-4 py-4"
						>
							<span className="shrink-0 font-mono text-xs text-muted dark:text-muted-dark">
								{String(startAt + i + 1).padStart(2, "0")}
							</span>
							<span className="text-[15px] font-medium text-ink transition-colors duration-200 group-hover:text-muted dark:text-ink-dark dark:group-hover:text-muted-dark">
								{item.title}
							</span>
						</Link>
					</li>
				))}
			</ul>
		</Reveal>
	);
}

// ─── Writing: ruled list ─────────────────────────────────────────────────

export function WritingRows({ items }: { items: PostItem[] }) {
	if (items.length === 0) return null;
	return (
		<Reveal as="section" className="pt-14 md:pt-16">
			<div className="mb-6 flex items-baseline justify-between gap-4">
				<h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink md:text-3xl dark:text-ink-dark">
					Writing
				</h2>
				<Link
					href="/posts"
					className="text-sm font-medium text-ink hover:text-accent dark:text-ink-dark"
				>
					All posts →
				</Link>
			</div>
			<ul className="border-b border-line dark:border-line-dark">
				{items.map((post) => {
					const date = post.pubdate ? new Date(post.pubdate) : null;
					return (
						<li key={post.id} className="border-t border-line dark:border-line-dark">
							<Link
								href={post.slug ? `/posts/${post.slug}` : "/posts"}
								className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
							>
								<span className="text-[17px] font-medium text-ink transition-colors duration-200 group-hover:text-muted dark:text-ink-dark dark:group-hover:text-muted-dark">
									{post.title ?? "Untitled"}
								</span>
								{date && (
									<time
										dateTime={date.toISOString().slice(0, 10)}
										className="shrink-0 font-mono text-xs text-muted dark:text-muted-dark"
									>
										{date.toLocaleDateString("en-US", { month: "short", year: "numeric" })}
									</time>
								)}
							</Link>
						</li>
					);
				})}
			</ul>
		</Reveal>
	);
}
