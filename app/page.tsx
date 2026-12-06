import React from "react";
import { HybridContentFetcher } from "@/lib/hybridContentFetcher";
import { sortByPinnedAndDate } from "@/utils/sortItems";
import {
	selectedCaseStudySlugs,
	HOME_FEATURED_CASE_STUDIES,
} from "@/lib/caseStudyOrder";
import {
	HomeHero,
	CaseStudyFeature,
	ToolsBand,
	SkillsGrid,
	MoreWorkGrid,
	WritingRows,
} from "@/app/_components/views/home/HomeSections";
import type { SearchEntry } from "@/app/_components/views/home/WorkSearch";
import type { PortfolioItem, PostItem } from "@/types";

// How many recent posts the Writing tile lists
const WRITING_COUNT = 4;

/*
 * Home is the scannable portfolio:
 *   Hero (search) → Case study → Tools → Case study → Capabilities →
 *   Case study → More work → Writing   (footer carries the closing CTA)
 */
export default async function HomePage() {
	const [postData, portfolioData] = await Promise.allSettled([
		HybridContentFetcher.getAllPosts(),
		HybridContentFetcher.getPortfolioItems(),
	]);

	const postItems: PostItem[] =
		postData.status === "fulfilled" ? postData.value.listItems : [];
	const portfolioItems: PortfolioItem[] =
		portfolioData.status === "fulfilled" ? portfolioData.value.listItems : [];

	if (postData.status === "rejected") {
		console.error("Home: failed to load posts", postData.reason);
	}
	if (portfolioData.status === "rejected") {
		console.error("Home: failed to load case studies", portfolioData.reason);
	}

	const caseStudies = selectedCaseStudySlugs
		.map((slug) => portfolioItems.find((item) => item.slug === slug))
		.filter((item): item is PortfolioItem => Boolean(item));

	const featured = caseStudies.slice(0, HOME_FEATURED_CASE_STUDIES);
	const more = caseStudies.slice(HOME_FEATURED_CASE_STUDIES);
	const posts = sortByPinnedAndDate(postItems, "pubdate");

	const searchEntries: SearchEntry[] = [
		...caseStudies
			.filter((item) => item.slug && item.title)
			.map((item) => ({
				title: item.title as string,
				summary: [item.subtitle, item.description, ...(item.tags ?? [])].filter(Boolean).join(" "),
				href: `/portfolio/${item.slug}`,
				kind: "Case study" as const,
			})),
		...posts
			.filter((post) => post.slug && post.title)
			.map((post) => ({
				title: post.title as string,
				summary: [post.description, post.series, ...(post.tags ?? [])].filter(Boolean).join(" "),
				href: `/posts/${post.slug}`,
				kind: "Writing" as const,
			})),
	];

	// Bands that sit between the featured case studies, in order
	const interludes = [<ToolsBand key="tools" />, <SkillsGrid key="skills" />];

	return (
		<div>
			<HomeHero searchEntries={searchEntries} />

			{featured.map((item, index) => (
				<React.Fragment key={item.id}>
					<CaseStudyFeature item={item} />
					{interludes[index] ?? null}
				</React.Fragment>
			))}

			{/* If case studies fail to load, still show the capability bands */}
			{featured.length === 0 && interludes}

			<MoreWorkGrid items={more} />
			<WritingRows items={posts.slice(0, WRITING_COUNT)} />
		</div>
	);
}
