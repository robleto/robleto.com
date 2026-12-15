"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";

// Pill switch between light and dark. Starts from the system setting.
export default function ThemeCycleButton() {
	const { resolvedTheme, setTheme } = useTheme();
	const [mounted, setMounted] = useState(false);
	useEffect(() => setMounted(true), []);

	const isDark = mounted && resolvedTheme === "dark";

	return (
		<button
			type="button"
			role="switch"
			aria-checked={isDark}
			aria-label="Dark mode"
			onClick={() => setTheme(isDark ? "light" : "dark")}
			className="relative inline-flex h-7 w-12 shrink-0 items-center rounded-full bg-ink/10 transition-colors duration-200 hover:bg-ink/15"
		>
			<span
				className={`absolute left-0.5 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-ground shadow-sm transition-transform duration-200 ease-motion ${
					isDark ? "translate-x-5" : "translate-x-0"
				} ${mounted ? "" : "opacity-0"}`}
			>
				<svg
					className="h-3.5 w-3.5 text-ink"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth={1.8}
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					{isDark ? (
						<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
					) : (
						<>
							<circle cx="12" cy="12" r="4" />
							<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
						</>
					)}
				</svg>
			</span>
		</button>
	);
}
