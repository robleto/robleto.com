import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
	SiFigma,
	SiClaude,
	SiAdobecreativecloud,
	SiNotion,
	SiOpenai,
	SiNextdotjs,
	SiNetlify,
	SiCanva,
} from "react-icons/si";
import {
	LuLayers,
	LuLayoutGrid,
	LuShieldCheck,
	LuSparkles,
	LuClapperboard,
	LuUsers,
} from "react-icons/lu";
import { MetalMonogram } from "@/app/_components/brand/Metal";
import WorkSearch, { type SearchEntry } from "./WorkSearch";
import type { PortfolioItem, PostItem } from "@/types";

/*
 * Home page sections. Pattern borrowed from pen.dev: every heading is two
 * lines (statement in ink, follow-up in grey) at regular weight; one
 * centered hero; wide image panels; quiet tiles. The brushed-metal
 * monogram is the only ornament.
 */

const RESUME_HREF = "/portfolio/resume-greg-robleto.pdf";

// ─── Shared heading ──────────────────────────────────────────────────────

export function TwoLineHeading({
	lead,
	follow,
	as: Tag = "h2",
	size = "md",
	align = "left",
}: {
	lead: React.ReactNode;
	follow?: React.ReactNode;
	as?: "h1" | "h2" | "h3";
	size?: "md" | "lg";
	align?: "left" | "center";
}) {
	const sizeClass =
		size === "lg"
			? "text-[34px] leading-[1.1] sm:text-[44px] sm:leading-[1.08]"
			: "text-2xl leading-[1.2] md:text-[28px] md:leading-[1.18]";
	return (
		<Tag
			className={`font-normal tracking-[-0.02em] text-ink text-balance ${sizeClass} ${
				align === "center" ? "text-center" : ""
			}`}
		>
			{lead}
			{follow && (
				<>
					<br />
					<span className="text-muted">{follow}</span>
				</>
			)}
		</Tag>
	);
}

// ─── Hero ────────────────────────────────────────────────────────────────

const SUGGESTIONS = ["Brand governance", "Rebrand", "AI", "Design team"];

export function HomeHero({ searchEntries }: { searchEntries: SearchEntry[] }) {
	return (
		<section aria-label="Introduction" className="flex flex-col items-center pb-8 pt-16 text-center md:pt-24">
			<MetalMonogram size={76} />
			<div className="mt-8 max-w-3xl">
				<TwoLineHeading
					as="h1"
					size="lg"
					align="center"
					lead="I build brand systems that scale"
					follow="for investing and asset management."
				/>
			</div>
			<p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted">
				Greg Robleto, head of brand, marketing and product design at Motley
				Fool Asset Management. Twenty years of positioning, identity systems
				and AI-enabled production.
			</p>

			<div className="mt-10 w-full">
				<WorkSearch entries={searchEntries} suggestions={SUGGESTIONS} />
			</div>

			<div className="mt-10 flex flex-col items-center gap-3">
				<a
					href={RESUME_HREF}
					className="inline-flex h-12 items-center rounded-full bg-pill px-6 text-base font-medium text-pill-ink transition-opacity duration-200 hover:opacity-85"
				>
					Download résumé
				</a>
				<a href="mailto:hello@robleto.com" className="text-sm text-muted transition-colors duration-200 hover:text-ink">
					or email hello@robleto.com
				</a>
			</div>
		</section>
	);
}

// ─── Case study: heading + wide panel ────────────────────────────────────

const caseStudyImage = (item: PortfolioItem) =>
	item.slug ? `/portfolio/${item.slug}.png` : typeof item.image === "string" ? item.image.trim() : "";

export function CaseStudyFeature({ item }: { item: PortfolioItem }) {
	const href = item.slug ? `/portfolio/${item.slug}` : "/portfolio";
	const src = caseStudyImage(item);

	return (
		<section className="mt-28 md:mt-36">
			<Link href={href} className="group block">
				<div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
					<div className="max-w-3xl">
						<TwoLineHeading lead={item.title ?? "Untitled"} follow={item.subtitle} />
					</div>
					<span className="inline-flex h-10 shrink-0 items-center self-start rounded-full bg-tile px-4 text-sm text-ink transition-colors duration-200 group-hover:bg-tile-hover md:self-auto">
						Read case study
					</span>
				</div>
				<div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl bg-tile">
					{src && (
						<Image
							src={src}
							alt=""
							fill
							sizes="(max-width: 1120px) 100vw, 1060px"
							quality={80}
							className="object-cover transition-transform duration-500 ease-motion group-hover:scale-[1.015]"
						/>
					)}
				</div>
			</Link>
		</section>
	);
}

// ─── Tools strip ─────────────────────────────────────────────────────────

// Edit to match the tools actually in daily use.
const TOOLS = [
	{ name: "Figma", Icon: SiFigma },
	{ name: "Claude", Icon: SiClaude },
	{ name: "Creative Cloud", Icon: SiAdobecreativecloud },
	{ name: "ChatGPT", Icon: SiOpenai },
	{ name: "Notion", Icon: SiNotion },
	{ name: "Canva", Icon: SiCanva },
	{ name: "Next.js", Icon: SiNextdotjs },
	{ name: "Netlify", Icon: SiNetlify },
];

export function ToolsBand() {
	return (
		<section className="mt-28 md:mt-36" aria-labelledby="tools-heading">
			<div id="tools-heading">
				<TwoLineHeading
					lead="Designing with Claude, ChatGPT and the usual suspects."
					follow="AI sits in the workflow, not on top of it."
				/>
			</div>
			<ul className="mt-10 grid grid-cols-4 gap-y-8 md:grid-cols-8">
				{TOOLS.map(({ name, Icon }) => (
					<li key={name} className="flex flex-col items-center gap-3 text-center">
						<Icon className="h-7 w-7 text-ink/70" aria-hidden="true" />
						<span className="text-sm text-muted">{name}</span>
					</li>
				))}
			</ul>
		</section>
	);
}

// ─── Capabilities: lit tiles ─────────────────────────────────────────────

const SKILLS = [
	{ title: "Brand architecture", body: "Master brand, fund and product names that hold together as the line grows.", Icon: LuLayers },
	{ title: "Identity systems", body: "Type, color and layout rules a team can reuse without asking.", Icon: LuLayoutGrid },
	{ title: "Brand governance", body: "Guardrails that make the compliant choice the fast one.", Icon: LuShieldCheck },
	{ title: "AI-enabled production", body: "Workflows that ship more work without losing the brand.", Icon: LuSparkles },
	{ title: "Creative direction", body: "Campaigns, video and launch moments for a regulated audience.", Icon: LuClapperboard },
	{ title: "Team leadership", body: "Hiring, growing and mentoring in-house designers.", Icon: LuUsers },
];

export function SkillsGrid() {
	return (
		<section className="mt-28 md:mt-36" aria-labelledby="skills-heading">
			<div id="skills-heading">
				<TwoLineHeading lead="What I bring to a team." follow="Twenty years of brand, product and people." />
			</div>
			<ul className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
				{SKILLS.map(({ title, body, Icon }) => (
					<li key={title} className="flex flex-col items-center rounded-lg bg-tile px-8 pb-9 pt-8 text-center">
						<h3 className="text-base font-medium text-ink">{title}</h3>
						<div className="metal-icon my-10 flex h-24 w-24 items-center justify-center rounded-full bg-[radial-gradient(closest-side,rgb(var(--ink)/0.06),transparent)]">
							<Icon className="h-14 w-14" strokeWidth={1.25} aria-hidden="true" />
						</div>
						<p className="max-w-[30ch] text-[15px] leading-relaxed text-muted">{body}</p>
					</li>
				))}
			</ul>
		</section>
	);
}

// ─── More work: image tiles ──────────────────────────────────────────────

export function MoreWorkGrid({ items }: { items: PortfolioItem[] }) {
	if (items.length === 0) return null;
	return (
		<section className="mt-28 md:mt-36" aria-labelledby="more-work-heading">
			<div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
				<div id="more-work-heading">
					<TwoLineHeading lead="More work." follow="Campaigns, video, events and the team behind them." />
				</div>
				<Link
					href="/portfolio"
					className="inline-flex h-10 items-center self-start rounded-full bg-tile px-4 text-sm text-ink transition-colors duration-200 hover:bg-tile-hover md:self-auto"
				>
					All case studies
				</Link>
			</div>
			<ul className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
				{items.map((item) => {
					const src = caseStudyImage(item);
					return (
						<li key={item.id}>
							<Link
								href={item.slug ? `/portfolio/${item.slug}` : "/portfolio"}
								className="group flex h-full flex-col rounded-lg bg-tile p-2 transition-colors duration-200 hover:bg-tile-hover"
							>
								<div className="relative aspect-[16/10] overflow-hidden rounded-md bg-ground">
									{src && (
										<Image src={src} alt="" fill sizes="(max-width: 640px) 100vw, 360px" quality={70} className="object-cover" />
									)}
								</div>
								<h3 className="px-3 pb-3 pt-4 text-[15px] leading-snug text-ink">{item.title}</h3>
							</Link>
						</li>
					);
				})}
			</ul>
		</section>
	);
}

// ─── Writing: one tile, ruled rows ───────────────────────────────────────

export function WritingRows({ items }: { items: PostItem[] }) {
	if (items.length === 0) return null;
	return (
		<section className="mt-28 md:mt-36" aria-labelledby="writing-heading">
			<div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
				<div id="writing-heading">
					<TwoLineHeading lead="Writing." follow="On brand, design and working with AI." />
				</div>
				<Link
					href="/posts"
					className="inline-flex h-10 items-center self-start rounded-full bg-tile px-4 text-sm text-ink transition-colors duration-200 hover:bg-tile-hover md:self-auto"
				>
					All posts
				</Link>
			</div>
			<ul className="mt-10 rounded-lg bg-tile px-2 py-2">
				{items.map((post, index) => {
					const date = post.pubdate ? new Date(post.pubdate) : null;
					return (
						<li key={post.id} className={index > 0 ? "border-t border-line" : ""}>
							<Link
								href={post.slug ? `/posts/${post.slug}` : "/posts"}
								className="flex flex-col gap-1 rounded-md px-5 py-5 transition-colors duration-200 hover:bg-tile-hover sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
							>
								<span className="text-[17px] text-ink">{post.title ?? "Untitled"}</span>
								{date && (
									<time dateTime={date.toISOString().slice(0, 10)} className="shrink-0 text-sm text-muted">
										{date.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
									</time>
								)}
							</Link>
						</li>
					);
				})}
			</ul>
		</section>
	);
}
