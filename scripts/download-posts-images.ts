import { Client } from "@notionhq/client";
import { resolveDataSourceId } from "../lib/notionDatabaseQuery";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

// Downloads each post's Notion "Image" to public/posts/<slug>.png so the
// article page and its og:image / twitter:image have a stable, non-expiring
// URL. Runs automatically before every build (see "prebuild" in package.json).
//
// This script must never fail the build: any error is logged and the script
// exits 0, leaving whatever images are already in public/posts in place.

dotenv.config();

const DOWNLOAD_TIMEOUT_MS = 30_000;
const OVERALL_TIMEOUT_MS = 5 * 60_000;

type ImageJob = { url: string; slug: string };

async function getPostsImages(notion: Client, databaseId: string): Promise<ImageJob[]> {
	const dataSourceId = await resolveDataSourceId(notion, databaseId);
	const jobs: ImageJob[] = [];
	let cursor: string | undefined;

	do {
		const response: any = await notion.dataSources.query({
			data_source_id: dataSourceId,
			start_cursor: cursor,
			page_size: 100,
		});

		for (const entry of response.results) {
			const file = entry.properties?.Image?.files?.[0];
			// Match the slug the site uses for /posts/<slug> (lib/dataMappers.ts).
			const slug: string = entry.properties?.Slug?.rich_text?.[0]?.plain_text?.trim() || "";
			if (!file || !slug) continue;

			const url =
				file.type === "file" ? file.file?.url : file.type === "external" ? file.external?.url : undefined;
			if (url) jobs.push({ url, slug });
		}

		cursor = response.has_more ? response.next_cursor ?? undefined : undefined;
	} while (cursor);

	return jobs;
}

async function downloadImage(url: string, destination: string): Promise<void> {
	const response = await fetch(url, { signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS) });
	if (!response.ok) throw new Error(`HTTP ${response.status}`);

	const buffer = Buffer.from(await response.arrayBuffer());
	if (buffer.length === 0) throw new Error("empty response");

	// Write to a temp file first so a failed download never replaces a good image.
	const tmp = `${destination}.tmp`;
	fs.writeFileSync(tmp, buffer);
	fs.renameSync(tmp, destination);
}

async function main() {
	const apiKey = process.env.NOTION_API_KEY;
	const databaseId = process.env.NOTION_POSTS_DB_ID;
	if (!apiKey || !databaseId) {
		console.warn("[posts-images] NOTION_API_KEY or NOTION_POSTS_DB_ID not set; skipping download.");
		return;
	}

	const publicPath = path.join(process.cwd(), "public", "posts");
	fs.mkdirSync(publicPath, { recursive: true });

	const notion = new Client({ auth: apiKey });
	const jobs = await getPostsImages(notion, databaseId);
	console.log(`[posts-images] Found ${jobs.length} post images. Downloading...`);

	const results = await Promise.allSettled(
		jobs.map(({ url, slug }) => downloadImage(url, path.join(publicPath, `${slug}.png`)))
	);

	let failed = 0;
	results.forEach((result, i) => {
		if (result.status === "rejected") {
			failed++;
			console.warn(`[posts-images] Failed for "${jobs[i].slug}": ${result.reason?.message ?? result.reason}`);
		}
	});
	console.log(`[posts-images] Done: ${jobs.length - failed} downloaded, ${failed} failed.`);
}

const overallTimeout = setTimeout(() => {
	console.warn("[posts-images] Timed out; continuing build with existing images.");
	process.exit(0);
}, OVERALL_TIMEOUT_MS);

main()
	.catch((error) => {
		console.warn("[posts-images] Error downloading post images; continuing build:", error?.message ?? error);
	})
	.finally(() => {
		clearTimeout(overallTimeout);
		process.exit(0);
	});
