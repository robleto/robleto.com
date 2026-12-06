import "server-only";
import { unstable_cache } from "next/cache";
import { HybridContentFetcher } from "@/lib/hybridContentFetcher";
import { getPageContent } from "@/lib/notion";
import { selectedCaseStudySlugs } from "@/lib/caseStudyOrder";
import { experience, leadership, proofPoints, topics } from "@/lib/profile";
import type { PortfolioItem, PostItem } from "@/types";

/*
 * The material the Ask box answers from: profile facts, the full text of
 * the selected case studies, and the list of posts. Built from Notion and
 * cached for an hour so a visitor's question doesn't wait on nine page
 * fetches.
 */

// Flatten Notion blocks to plain text, keeping headings and list markers
// so the model can follow the structure of a case study.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function blocksToText(blocks: any[]): string {
	const lines: string[] = [];
	for (const block of blocks ?? []) {
		const body = block?.[block?.type];
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const text = (body?.rich_text ?? []).map((t: any) => t.plain_text).join("").trim();
		if (text) {
			if (block.type.startsWith("heading")) lines.push(`\n## ${text}`);
			else if (block.type.endsWith("list_item")) lines.push(`- ${text}`);
			else if (block.type === "quote" || block.type === "callout") lines.push(`> ${text}`);
			else lines.push(text);
		}
		if (block.children?.length) lines.push(blocksToText(block.children));
	}
	return lines.join("\n");
}

function profileText(): string {
	const jobs = experience
		.map((job) => {
			const roles = "roles" in job && job.roles ? `\n  ${job.roles.join("\n  ")}` : "";
			return `- ${job.title}, ${job.org} (${job.dates})${roles}`;
		})
		.join("\n");
	const service = leadership
		.map((role) => `- ${role.title}, ${role.org} (${role.dates}). ${role.note}`)
		.join("\n");
	const proof = proofPoints
		.map((item) => `- ${item.year}: ${item.text}${item.href ? ` (${item.href})` : ""}`)
		.join("\n");
	const speaking = topics
		.map((topic) => `- ${topic.title}: ${topic.text}${topic.href ? ` (${topic.href})` : ""}`)
		.join("\n");

	return `# About Greg Robleto
Creative leader across brand, marketing and product at Motley Fool Asset Management (MFAM). Twenty years designing for investing and asset management. Contact: hello@robleto.com. Résumé: /portfolio/resume-greg-robleto.pdf

His thesis: the most important design work now happens before anything gets made. AI can produce the artifact and increasingly the system behind it, but it can't decide what a brand stands for, what it will and won't say, and where the edges are. In regulated finance that was always the job. He spends his time setting the boundaries that let designers, contractors, agencies and AI tools move fast and still ship one brand. He still builds: he codes components, ships apps, and prototypes the AI workflows he later brings to his team (side projects: /projects).

Background: performed at Walt Disney World, designed Wawa's website early in his career, co-founded the Delaware Shakespeare Festival, and spent twenty years at The Motley Fool. Taught design courses through 2U, mentored designers at the University of Delaware, and advised a software CEO on design systems. Outside work he is a husband and a dad, runs Creative Madness (a studio and shop for his illustrations), and makes CSS art out of a single div (/art).

## Experience
${jobs}

## Leadership and service
${service}

## Selected proof
${proof}

## Topics he speaks and advises on
${speaking}`;
}

async function buildKnowledge(): Promise<string> {
	const [portfolio, posts] = await Promise.allSettled([
		HybridContentFetcher.getPortfolioItems(),
		HybridContentFetcher.getAllPosts(),
	]);

	const portfolioItems: PortfolioItem[] =
		portfolio.status === "fulfilled" ? portfolio.value.listItems : [];
	const postItems: PostItem[] = posts.status === "fulfilled" ? posts.value.listItems : [];

	const caseStudies = selectedCaseStudySlugs
		.map((slug) => portfolioItems.find((item) => item.slug === slug))
		.filter((item): item is PortfolioItem => Boolean(item));

	const caseStudyTexts = await Promise.all(
		caseStudies.map(async (item) => {
			const blocks = await getPageContent(item.id);
			const summary = [item.subtitle, item.description].filter(Boolean).join(". ");
			return `# Case study: ${item.title}
URL: /portfolio/${item.slug}
${summary}

${blocksToText(blocks)}`;
		}),
	);

	const postList = postItems
		.filter((post) => post.slug && post.title)
		.map((post) => `- ${post.title} (/posts/${post.slug})${post.description ? `: ${post.description}` : ""}`)
		.join("\n");

	return [
		profileText(),
		...caseStudyTexts,
		`# Writing (posts on the site)\n${postList}`,
	].join("\n\n---\n\n");
}

export const getAskKnowledge = unstable_cache(buildKnowledge, ["ask-knowledge-v1"], {
	revalidate: 3600,
});
