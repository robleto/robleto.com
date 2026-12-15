"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeCycleButton from "./ThemeCycleButton";

type NavItem = { label: string; href: string; match: string[] };

const NAV_ITEMS: NavItem[] = [
	{ label: "Portfolio", href: "/portfolio", match: ["/portfolio", "/case-studies"] },
	{ label: "Projects", href: "/projects", match: ["/projects", "/art", "/resources"] },
	{ label: "Writing", href: "/posts", match: ["/posts"] },
	{ label: "About", href: "/about", match: ["/about"] },
];

const RESUME_HREF = "/portfolio/resume-greg-robleto.pdf";

const isMatch = (pathname: string, prefixes: string[]) =>
	prefixes.some((p) => pathname === p || pathname.startsWith(`${p}/`));

export default function TopNav() {
	const pathname = usePathname() ?? "/";
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => setMenuOpen(false), [pathname]);

	return (
		<header className="sticky top-0 z-50 bg-ground/80 backdrop-blur-xl backdrop-saturate-150">
			<nav
				aria-label="Main"
				className="mx-auto grid h-16 max-w-site grid-cols-[1fr_auto] items-center gap-6 px-5 md:grid-cols-[1fr_auto_1fr] md:px-8"
			>
				<Link href="/" className="flex items-center gap-2.5 justify-self-start text-[15px] font-medium text-ink">
					<img src="/_brand/gr-logo.svg" alt="" aria-hidden="true" className="h-6 w-6 dark:invert" />
					Greg Robleto
				</Link>

				<ul className="hidden items-center gap-8 text-sm font-medium md:flex">
					{NAV_ITEMS.map((item) => {
						const active = isMatch(pathname, item.match);
						return (
							<li key={item.href}>
								<Link
									href={item.href}
									aria-current={active ? "page" : undefined}
									className={`transition-colors duration-200 ${
										active ? "text-ink" : "text-ink/50 hover:text-ink"
									}`}
								>
									{item.label}
								</Link>
							</li>
						);
					})}
				</ul>

				<div className="flex items-center gap-3 justify-self-end">
					<ThemeCycleButton />
					<a
						href={RESUME_HREF}
						className="hidden h-9 items-center rounded-full bg-pill px-4 text-sm font-medium text-pill-ink transition-opacity duration-200 hover:opacity-85 sm:inline-flex"
					>
						Résumé
					</a>
					<button
						type="button"
						onClick={() => setMenuOpen((open) => !open)}
						aria-expanded={menuOpen}
						aria-controls="mobile-menu"
						aria-label={menuOpen ? "Close menu" : "Open menu"}
						className="flex h-11 w-11 items-center justify-center rounded-full text-ink md:hidden"
					>
						<svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
							{menuOpen ? (
								<path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
							) : (
								<path strokeLinecap="round" d="M4 9h16M4 15h16" />
							)}
						</svg>
					</button>
				</div>
			</nav>

			{menuOpen && (
				<div id="mobile-menu" className="px-5 pb-6 md:hidden">
					<ul className="flex flex-col gap-1 rounded-xl bg-tile p-2">
						{NAV_ITEMS.map((item) => {
							const active = isMatch(pathname, item.match);
							return (
								<li key={item.href}>
									<Link
										href={item.href}
										aria-current={active ? "page" : undefined}
										className={`block rounded-lg px-4 py-3 text-base ${
											active ? "bg-tile-hover text-ink" : "text-ink/60"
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
						className="mt-3 flex h-11 items-center justify-center rounded-full bg-pill text-sm font-medium text-pill-ink"
					>
						Download résumé
					</a>
				</div>
			)}
		</header>
	);
}
