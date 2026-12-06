"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

export type SearchEntry = {
	title: string;
	summary?: string;
	href: string;
	kind: "Case study" | "Writing";
};

type AskBoxProps = {
	/** Case studies and posts, used for the fallback when the assistant is unavailable */
	entries: SearchEntry[];
	suggestions: string[];
};

type Turn = {
	question: string;
	answer: string;
	status: "waiting" | "streaming" | "done" | "failed";
	failure?: "unavailable" | "rate_limited";
};

const MAX_QUESTION_CHARS = 500;
const HISTORY_TURNS = 3; // earlier exchanges sent along for follow-ups

/**
 * The hero's ask box. A visitor asks a question; /api/ask answers from the
 * site's case studies, writing and profile, streamed into a tile below.
 * Follow-ups keep the last few exchanges. If the assistant is unavailable,
 * the question becomes a keyword search over the work instead.
 */
export default function AskBox({ entries, suggestions }: AskBoxProps) {
	const [input, setInput] = useState("");
	const [turns, setTurns] = useState<Turn[]>([]);
	const abortRef = useRef<AbortController | null>(null);
	const inputRef = useRef<HTMLInputElement>(null);

	useEffect(() => () => abortRef.current?.abort(), []);

	const busy = turns.some((t) => t.status === "waiting" || t.status === "streaming");

	const updateLast = (patch: Partial<Turn> | ((turn: Turn) => Partial<Turn>)) =>
		setTurns((prev) => {
			const next = [...prev];
			const last = next[next.length - 1];
			next[next.length - 1] = { ...last, ...(typeof patch === "function" ? patch(last) : patch) };
			return next;
		});

	const ask = async (raw: string) => {
		const question = raw.trim().slice(0, MAX_QUESTION_CHARS);
		if (!question || busy) return;

		const history = turns
			.filter((t) => t.status === "done" && t.answer)
			.slice(-HISTORY_TURNS)
			.flatMap((t) => [
				{ role: "user" as const, content: t.question },
				{ role: "assistant" as const, content: t.answer },
			]);

		setInput("");
		setTurns((prev) => [...prev, { question, answer: "", status: "waiting" }]);

		const controller = new AbortController();
		abortRef.current = controller;

		try {
			const response = await fetch("/api/ask", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ messages: [...history, { role: "user", content: question }] }),
				signal: controller.signal,
			});

			if (!response.ok || !response.body) {
				updateLast({ status: "failed", failure: response.status === 429 ? "rate_limited" : "unavailable" });
				return;
			}

			const reader = response.body.getReader();
			const decoder = new TextDecoder();
			for (;;) {
				const { done, value } = await reader.read();
				if (done) break;
				const chunk = decoder.decode(value, { stream: true });
				updateLast((turn) => ({ answer: turn.answer + chunk, status: "streaming" }));
			}
			updateLast((turn) => (turn.answer ? { status: "done" } : { status: "failed", failure: "unavailable" }));
		} catch {
			if (controller.signal.aborted) return;
			updateLast((turn) => (turn.answer ? { status: "done" } : { status: "failed", failure: "unavailable" }));
		}
	};

	const onSubmit = (event: React.FormEvent) => {
		event.preventDefault();
		ask(input);
	};

	const clear = () => {
		abortRef.current?.abort();
		setTurns([]);
		inputRef.current?.focus();
	};

	const hasTurns = turns.length > 0;

	return (
		<div className="mx-auto w-full max-w-[640px] text-left">
			<form
				onSubmit={onSubmit}
				className="flex h-12 items-center gap-2 rounded-full bg-tile pl-5 pr-1.5 ring-1 ring-inset ring-line transition-shadow duration-200 focus-within:ring-ink/30"
			>
				<label htmlFor="ask-input" className="sr-only">
					Ask a question about Greg&rsquo;s work
				</label>
				<input
					ref={inputRef}
					id="ask-input"
					type="text"
					autoComplete="off"
					enterKeyHint="send"
					maxLength={MAX_QUESTION_CHARS}
					value={input}
					onChange={(event) => setInput(event.target.value)}
					placeholder={hasTurns ? "Ask a follow-up" : "Ask anything about my work"}
					className="min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-muted focus:outline-none"
				/>
				<button
					type="submit"
					disabled={busy || !input.trim()}
					className="h-9 shrink-0 rounded-full bg-ink/10 px-4 text-[15px] text-ink transition-colors duration-200 hover:bg-ink/15 disabled:opacity-50 disabled:hover:bg-ink/10"
				>
					Ask
				</button>
			</form>

			{!hasTurns && (
				<ul className="mt-4 flex flex-wrap justify-center gap-2" aria-label="Example questions">
					{suggestions.map((suggestion) => (
						<li key={suggestion}>
							<button
								type="button"
								onClick={() => ask(suggestion)}
								className="h-8 rounded-full px-3.5 text-sm text-muted ring-1 ring-inset ring-line transition-colors duration-200 hover:text-ink"
							>
								{suggestion}
							</button>
						</li>
					))}
				</ul>
			)}

			{hasTurns && (
				<div className="mt-3 rounded-2xl bg-tile p-2 ring-1 ring-line">
					<ol aria-live="polite" aria-busy={busy}>
						{turns.map((turn, index) => (
							<li key={index} className={`px-5 py-5 ${index > 0 ? "border-t border-line" : ""}`}>
								<p className="text-[15px] text-muted">{turn.question}</p>
								<div className="mt-2.5">
									<TurnBody turn={turn} entries={entries} />
								</div>
							</li>
						))}
					</ol>
					<div className="flex items-center justify-between gap-4 border-t border-line px-5 pb-2 pt-4">
						<p className="text-[13px] leading-snug text-muted">
							Answers are written by AI from my case studies and writing, and can miss things.
						</p>
						<button
							type="button"
							onClick={clear}
							className="h-8 shrink-0 rounded-full px-3.5 text-sm text-muted ring-1 ring-inset ring-line transition-colors duration-200 hover:text-ink"
						>
							Clear
						</button>
					</div>
				</div>
			)}
		</div>
	);
}

function TurnBody({ turn, entries }: { turn: Turn; entries: SearchEntry[] }) {
	if (turn.status === "waiting") {
		return <p className="text-[17px] text-muted motion-safe:animate-pulse">Reading my work&hellip;</p>;
	}

	if (turn.status === "failed") {
		const matches = searchEntries(entries, turn.question);
		const lead =
			turn.failure === "rate_limited"
				? "That's a lot of questions in a short time. Try again in a few minutes."
				: "The assistant isn't answering right now.";
		return (
			<div className="text-[17px] leading-relaxed text-ink">
				<p>
					{lead}{" "}
					{matches.length > 0 ? "Here's what matches in my work:" : (
						<>You can email me at <a href="mailto:hello@robleto.com" className={linkClass}>hello@robleto.com</a>.</>
					)}
				</p>
				{matches.length > 0 && (
					<ul className="mt-3 space-y-1.5">
						{matches.map((entry) => (
							<li key={entry.href} className="flex items-baseline justify-between gap-4">
								<Link href={entry.href} className={linkClass}>{entry.title}</Link>
								<span className="shrink-0 text-sm text-muted">{entry.kind}</span>
							</li>
						))}
					</ul>
				)}
			</div>
		);
	}

	return <Answer text={turn.answer} />;
}

// ─── Answer rendering: paragraphs, short lists, links and bold only ─────

const linkClass =
	"text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink";

function Answer({ text }: { text: string }) {
	const blocks = text.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
	return (
		<div className="space-y-3 text-[17px] leading-relaxed text-ink">
			{blocks.map((block, i) => {
				const lines = block.split("\n");
				if (lines.every((line) => /^\s*[-*]\s+/.test(line))) {
					return (
						<ul key={i} className="list-disc space-y-1 pl-5 marker:text-muted">
							{lines.map((line, j) => (
								<li key={j}>{inline(line.replace(/^\s*[-*]\s+/, ""))}</li>
							))}
						</ul>
					);
				}
				return <p key={i}>{inline(block)}</p>;
			})}
		</div>
	);
}

function safeHref(href: string): string | null {
	if (href.startsWith("/") && !href.startsWith("//")) return href;
	if (/^(https:\/\/|mailto:)/.test(href)) return href;
	return null;
}

function inline(text: string): React.ReactNode[] {
	const nodes: React.ReactNode[] = [];
	const pattern = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
	let last = 0;
	let match: RegExpExecArray | null;
	while ((match = pattern.exec(text))) {
		if (match.index > last) nodes.push(text.slice(last, match.index));
		if (match[1]) {
			const href = safeHref(match[2]);
			if (!href) nodes.push(match[1]);
			else if (href.startsWith("/") && !href.endsWith(".pdf"))
				nodes.push(<Link key={match.index} href={href} className={linkClass}>{match[1]}</Link>);
			else
				nodes.push(<a key={match.index} href={href} className={linkClass}>{match[1]}</a>);
		} else {
			nodes.push(<strong key={match.index} className="font-medium">{match[3]}</strong>);
		}
		last = pattern.lastIndex;
	}
	if (last < text.length) nodes.push(text.slice(last));
	return nodes;
}

// ─── Fallback: keyword match over the work ───────────────────────────────

const STOP_WORDS = new Set(
	"a an and are about any can did do does for from greg greg's have he his how i in is it me my of on or tell that the this to was what when where which who why with you your".split(" "),
);

function searchEntries(entries: SearchEntry[], question: string): SearchEntry[] {
	const words = question
		.toLowerCase()
		.split(/[^a-z0-9']+/)
		.filter((w) => w.length > 1 && !STOP_WORDS.has(w));
	if (words.length === 0) return [];
	return entries
		.map((entry) => {
			const haystack = `${entry.title} ${entry.summary ?? ""}`.toLowerCase();
			return { entry, score: words.filter((w) => haystack.includes(w)).length };
		})
		.filter((r) => r.score > 0)
		.sort((a, b) => b.score - a.score)
		.slice(0, 5)
		.map((r) => r.entry);
}
