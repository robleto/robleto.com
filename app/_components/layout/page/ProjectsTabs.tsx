"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
	{ label: "Side projects", href: "/projects" },
	{ label: "Art", href: "/art" },
	{ label: "Resources", href: "/resources" },
];

// Segmented pill switching between the Projects section's pages.
export default function ProjectsTabs() {
	const pathname = usePathname() ?? "";
	return (
		<nav aria-label="Projects sections">
			<ul className="inline-flex rounded-full bg-tile p-1 ring-1 ring-inset ring-line">
				{TABS.map((tab) => {
					const active = pathname === tab.href || pathname.startsWith(`${tab.href}/`);
					return (
						<li key={tab.href}>
							<Link
								href={tab.href}
								aria-current={active ? "page" : undefined}
								className={`inline-flex h-9 items-center rounded-full px-4 text-[15px] transition-colors duration-200 ${
									active ? "bg-ink/10 text-ink" : "text-muted hover:text-ink"
								}`}
							>
								{tab.label}
							</Link>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
