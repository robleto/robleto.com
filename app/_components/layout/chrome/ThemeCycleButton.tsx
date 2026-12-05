"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";

// One button that cycles light → dark → system, replacing the sidebar's
// three-way toggle so it fits in the top bar.
const ORDER = ["light", "dark", "system"] as const;
type ThemeName = (typeof ORDER)[number];

const LABELS: Record<ThemeName, string> = {
	light: "Theme: light",
	dark: "Theme: dark",
	system: "Theme: system",
};

export default function ThemeCycleButton() {
	const { theme, setTheme } = useTheme();
	const [mounted, setMounted] = useState(false);

	useEffect(() => setMounted(true), []);

	// Keep the slot reserved before hydration so the bar doesn't shift
	if (!mounted) return <span className="inline-block h-11 w-11" aria-hidden="true" />;

	const current: ThemeName = ORDER.includes(theme as ThemeName)
		? (theme as ThemeName)
		: "system";
	const next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];

	return (
		<button
			type="button"
			onClick={() => setTheme(next)}
			aria-label={`${LABELS[current]}. Switch to ${next}.`}
			title={LABELS[current]}
			className="flex h-11 w-11 items-center justify-center rounded text-muted transition-colors duration-200 hover:text-ink dark:text-muted-dark dark:hover:text-ink-dark"
		>
			<svg
				className="h-[18px] w-[18px]"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				strokeWidth={1.6}
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden="true"
			>
				{current === "light" && (
					<>
						<circle cx="12" cy="12" r="4" />
						<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
					</>
				)}
				{current === "dark" && <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />}
				{current === "system" && (
					<>
						<rect x="3" y="4" width="18" height="12" rx="1.5" />
						<path d="M8 20h8M12 16v4" />
					</>
				)}
			</svg>
		</button>
	);
}
