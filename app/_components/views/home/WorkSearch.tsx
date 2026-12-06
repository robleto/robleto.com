"use client";

import React, { useId, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export type SearchEntry = {
	title: string;
	summary?: string;
	href: string;
	kind: "Case study" | "Writing";
};

type WorkSearchProps = {
	entries: SearchEntry[];
	suggestions: string[];
};

const MAX_RESULTS = 6;

/**
 * Pill search over case studies and posts. Matches every word of the
 * query against title and summary. This is the slot the AI "ask" feature
 * will take over later; until then it answers by pointing at the work.
 */
export default function WorkSearch({ entries, suggestions }: WorkSearchProps) {
	const router = useRouter();
	const [query, setQuery] = useState("");
	const listId = useId();

	const results = useMemo(() => {
		const words = query.toLowerCase().split(/\s+/).filter(Boolean);
		if (words.length === 0) return [];
		return entries
			.filter((entry) => {
				const haystack = `${entry.title} ${entry.summary ?? ""}`.toLowerCase();
				return words.every((word) => haystack.includes(word));
			})
			.slice(0, MAX_RESULTS);
	}, [entries, query]);

	const hasQuery = query.trim().length > 0;

	const onSubmit = (event: React.FormEvent) => {
		event.preventDefault();
		if (results[0]) router.push(results[0].href);
	};

	return (
		<div className="relative mx-auto w-full max-w-[600px] text-left">
			<form
				role="search"
				onSubmit={onSubmit}
				className="flex h-12 items-center gap-2 rounded-full bg-tile pl-5 pr-1.5 ring-1 ring-inset ring-line transition-shadow duration-200 focus-within:ring-ink/30"
			>
				<label htmlFor="work-search" className="sr-only">
					Search case studies and writing
				</label>
				<input
					id="work-search"
					type="search"
					autoComplete="off"
					value={query}
					onChange={(event) => setQuery(event.target.value)}
					placeholder="Search my work and writing"
					aria-controls={hasQuery ? listId : undefined}
					className="min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-muted focus:outline-none [&::-webkit-search-cancel-button]:hidden"
				/>
				<button
					type="submit"
					className="h-9 shrink-0 rounded-full bg-ink/10 px-4 text-[15px] text-ink transition-colors duration-200 hover:bg-ink/15"
				>
					Search
				</button>
			</form>

			{hasQuery ? (
				<div
					id={listId}
					aria-live="polite"
					className="absolute inset-x-0 top-14 z-20 overflow-hidden rounded-2xl bg-tile p-1.5 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.35)] ring-1 ring-line"
				>
					{results.length > 0 ? (
						<ul>
							{results.map((entry) => (
								<li key={entry.href}>
									<Link
										href={entry.href}
										className="flex items-baseline justify-between gap-4 rounded-xl px-4 py-3 transition-colors duration-150 hover:bg-tile-hover"
									>
										<span className="text-[15px] text-ink">{entry.title}</span>
										<span className="shrink-0 text-sm text-muted">{entry.kind}</span>
									</Link>
								</li>
							))}
						</ul>
					) : (
						<p className="px-4 py-3 text-[15px] text-muted">
							Nothing matches &ldquo;{query.trim()}&rdquo;. Try a broader word, like
							brand or AI.
						</p>
					)}
				</div>
			) : (
				<ul className="mt-4 flex flex-wrap justify-center gap-2" aria-label="Suggested searches">
					{suggestions.map((suggestion) => (
						<li key={suggestion}>
							<button
								type="button"
								onClick={() => setQuery(suggestion)}
								className="h-8 rounded-full px-3.5 text-sm text-muted ring-1 ring-inset ring-line transition-colors duration-200 hover:text-ink"
							>
								{suggestion}
							</button>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
