"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeCycleButton from "./ThemeCycleButton";

type NavItem = {
	label: string;
	href: string;
	/** Path prefixes that light this item up */
	match: string[];
};

const NAV_ITEMS: NavItem[] = [
	{ label: "Portfolio", href: "/portfolio", match: ["/portfolio", "/case-studies"] },
	{ label: "Projects", href: "/projects", match: ["/projects", "/art", "/resources"] },
	{ label: "Writing", href: "/posts", match: ["/posts"] },
	{ label: "About", href: "/about", match: ["/about"] },
];

// Secondary tabs shown under the bar inside the Projects section
const PROJECT_TABS: NavItem[] = [
	{ label: "Side projects", href: "/projects", match: ["/projects"] },
	{ label: "Art", href: "/art", match: ["/art"] },
	{ label: "Resources", href: "/resources", match: ["/resources"] },
];

const RESUME_HREF = "/portfolio/resume-greg-robleto.pdf";

const isMatch = (pathname: string, prefixes: string[]) =>
	prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));

export default function TopNav() {
	const pathname = usePathname() ?? "/";
	const [menuOpen, setMenuOpen] = useState(false);

	// Close the mobile menu whenever the route changes
	useEffect(() => {
		setMenuOpen(false);
	}, [pathname]);

	const inProjects = isMatch(pathname, NAV_ITEMS[1].match);

	return (
		<header className="sticky top-0 z-50 border-b border-line bg-ground/90 backdrop-blur dark:border-line-dark dark:bg-ground-dark/90">
			<nav
				aria-label="Main"
				className="mx-auto flex h-16 max-w-site items-center justify-between gap-6 px-5 md:px-8"
			>
				<Link
					href="/"
					className="flex items-center gap-2.5 text-[15px] font-semibold text-ink dark:text-ink-dark"
				>
					<img
						src="/_brand/gr-logo.svg"
						alt=""
						aria-hidden="true"
						className="h-6 w-6 dark:invert"
					/>
					Greg Robleto
				</Link>

				<ul className="hidden items-center gap-7 text-sm md:flex">
					{NAV_ITEMS.map((item) => {
						const active = isMatch(pathname, item.match);
						return (
							<li key={item.href}>
								<Link
									href={item.href}
									aria-current={active ? "page" : undefined}
									className={`py-2 transition-colors duration-200 ${
										active
											? "font-medium text-ink dark:text-ink-dark"
											: "text-muted hover:text-ink dark:text-muted-dark dark:hover:text-ink-dark"
									}`}
								>
									{item.label}
								</Link>
							</li>
						);
					})}
				</ul>

				<div className="flex items-center gap-2">
					<ThemeCycleButton />
					<a
						href={RESUME_HREF}
						className="hidden rounded-[3px] border border-ink px-3.5 py-2 text-[13px] font-medium text-ink transition-colors duration-200 hover:bg-ink hover:text-ground sm:inline-block dark:border-ink-dark dark:text-ink-dark dark:hover:bg-ink-dark dark:hover:text-ground-dark"
					>
						Résumé
					</a>
					<button
						type="button"
						onClick={() => setMenuOpen((open) => !open)}
						aria-expanded={menuOpen}
						aria-controls="mobile-menu"
						aria-label={menuOpen ? "Close menu" : "Open menu"}
						className="flex h-11 w-11 items-center justify-center rounded text-ink md:hidden dark:text-ink-dark"
					>
						<svg
							className="h-5 w-5"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
							strokeWidth={1.75}
							aria-hidden="true"
						>
							{menuOpen ? (
								<path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
							) : (
								<path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
							)}
						</svg>
					</button>
				</div>
			</nav>

			{menuOpen && (
				<div
					id="mobile-menu"
					className="border-t border-line px-5 pb-5 md:hidden dark:border-line-dark"
				>
					<ul className="flex flex-col">
						{NAV_ITEMS.map((item) => {
							const active = isMatch(pathname, item.match);
							return (
								<li key={item.href} className="border-b border-line dark:border-line-dark">
									<Link
										href={item.href}
										aria-current={active ? "page" : undefined}
										className={`block py-3.5 text-base ${
											active
												? "font-medium text-ink dark:text-ink-dark"
												: "text-muted dark:text-muted-dark"
										}`}
									>
										{item.label}
									</Link>
								</li>
							);
						})}
					</ul>
					<a
						href={RESUME_HREF}
						className="mt-4 inline-block rounded-[3px] bg-ink px-4 py-3 text-sm font-medium text-ground dark:bg-ink-dark dark:text-ground-dark"
					>
						Download résumé
					</a>
				</div>
			)}

			{inProjects && (
				<div className="border-t border-line dark:border-line-dark">
					<ul
						aria-label="Projects sections"
						className="mx-auto flex max-w-site gap-1 overflow-x-auto px-5 md:px-8"
					>
						{PROJECT_TABS.map((tab) => {
							const active = isMatch(pathname, tab.match);
							return (
								<li key={tab.href}>
									<Link
										href={tab.href}
										aria-current={active ? "page" : undefined}
										className={`-mb-px block whitespace-nowrap border-b-2 px-3 py-3 text-sm transition-colors duration-200 ${
											active
												? "border-ink font-medium text-ink dark:border-ink-dark dark:text-ink-dark"
												: "border-transparent text-muted hover:text-ink dark:text-muted-dark dark:hover:text-ink-dark"
										}`}
									>
										{tab.label}
									</Link>
								</li>
							);
						})}
					</ul>
				</div>
			)}
		</header>
	);
}
