import React from "react";
import fs from "fs";
import path from "path";
import { fetchNotionData } from "@/lib/notionContentFetcher";
import PageHeader from "@/app/_components/layout/page/PageHeader";
import GroupTitle from "@/app/_components/views/common/GroupTitle";

// Each list is one Tags value in the Resources DB. Notion has no entries yet.
const sections = ["Figma", "Notion", "GitHub", "CodePen"];

type ResourceItem = {
	id: string;
	title: string;
	url: string;
	description: string;
	tags: string[];
	slug?: string;
	animated?: boolean;
};

// Same convention as GalleryCard: /resources/<slug>.png, or .gif when animated.
// Returns null when no local file exists, so the row has no image.
const getImageSrc = (item: ResourceItem): string | null => {
	if (!item.slug) return null;
	const ext = item.animated ? "gif" : "png";
	const file = path.join(process.cwd(), "public", "resources", `${item.slug}.${ext}`);
	return fs.existsSync(file) ? `/resources/${item.slug}.${ext}` : null;
};

export default async function ResourcesPage() {
	const { pageContent, listItems } = await fetchNotionData({
		databaseId: process.env.NOTION_RESOURCES_DB_ID!,
		pageId: process.env.NOTION_RESOURCES_PAGE_ID!,
		entryType: "resources",
	});

	const items = listItems as ResourceItem[];

	return (
		<div>
			<PageHeader
				title="Resources"
				section="projects"
				pageContent={pageContent}
			/>

			{sections.map((section) => {
				const sectionItems = items
					.filter((item) => item.tags?.includes(section))
					.sort((a, b) => a.title.localeCompare(b.title));

				return (
					<div key={section}>
						<GroupTitle variant="left" as="h2" title={section} />
						{sectionItems.length === 0 ? (
							<p className="rounded-lg bg-tile px-6 py-10 text-center text-[15px] text-muted">Resources for this tool are on the way.</p>
						) : (
							<ul className="divide-y divide-line rounded-lg bg-tile px-6">
								{sectionItems.map((item) => (
									<li key={item.id} className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 py-5">
										<div className="min-w-0 md:max-w-[60ch]">
											<a
												href={item.url}
												target="_blank"
												rel="noopener noreferrer"
												className="text-[17px] text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:decoration-ink"
											>
												{item.title}
											</a>
											{item.description && (
												<p className="mt-1.5 text-[15px] leading-relaxed text-muted">
													{item.description}
												</p>
											)}
										</div>
										{getImageSrc(item) && (
											<img
												src={getImageSrc(item)!}
												alt=""
												className="order-first md:order-none shrink-0 w-full h-40 md:w-36 md:h-24 md:ml-auto object-cover rounded-md"
											/>
										)}
									</li>
								))}
							</ul>
						)}
					</div>
				);
			})}
		</div>
	);
}
