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
	MoreWorkBand,
	WritingRows,
} from "@/app/_components/views/home/HomeSections";
import type { PortfolioItem, PostItem } from "@/types";

// How many recent posts the Writing list shows
const WRITING_COUNT = 3;

/*
 * Home is the scannable portfolio. Bands alternate in shape:
 *   Hero → Case study → Tools strip → Case study → Skills grid →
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
	const more = caseStudies
		.slice(HOME_FEATURED_CASE_STUDIES)
		.filter((item) => item.slug && item.title)
		.map((item) => ({ slug: item.slug as string, title: item.title as string }));

	const writing = sortByPinnedAndDate(postItems, "pubdate").slice(0, WRITING_COUNT);

	// The non-case-study bands that sit between features, in order
	const interludes = [<ToolsBand key="tools" />, <SkillsGrid key="skills" />];

	return (
		<div>
			<HomeHero />

			{featured.map((item, index) => (
				<React.Fragment key={item.id}>
					<CaseStudyFeature item={item} index={index} flip={index % 2 === 1} />
					{interludes[index] ?? null}
				</React.Fragment>
			))}

			{/* If case studies fail to load, still show the capability bands */}
			{featured.length === 0 && interludes}

			<MoreWorkBand items={more} startAt={featured.length} />
			<WritingRows items={writing} />
		</div>
	);
}
