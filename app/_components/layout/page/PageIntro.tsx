import React from "react";
import Link from "next/link";

export type Crumb = { label: string; href?: string };

type PageIntroProps = {
	title: string;
	/** Small mono trail above the title, e.g. Projects / Art */
	crumbs?: Crumb[];
	children?: React.ReactNode;
	action?: React.ReactNode;
};

/**
 * Shared page opener: mono breadcrumb, large tight headline, short intro.
 * PageHeader (Notion-driven copy) and ArtHeader (copy in code) both render
 * through this so every section page opens the same way.
 */
export default function PageIntro({ title, crumbs, children, action }: PageIntroProps) {
	return (
		<header className="mb-10 border-b border-line pb-12 pt-14 md:pb-14 md:pt-20 dark:border-line-dark">
			{crumbs && crumbs.length > 0 && (
				<nav aria-label="Breadcrumb">
					<ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted dark:text-muted-dark">
						{crumbs.map((crumb, i) => (
							<li key={crumb.label} className="flex items-center gap-2">
								{i > 0 && <span aria-hidden="true">/</span>}
								{crumb.href ? (
									<Link
										href={crumb.href}
										className="transition-colors duration-200 hover:text-ink dark:hover:text-ink-dark"
									>
										{crumb.label}
									</Link>
								) : (
									<span>{crumb.label}</span>
								)}
							</li>
						))}
					</ol>
				</nav>
			)}
			<h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-5xl dark:text-ink-dark">
				{title}
			</h1>
			{children && (
				<div className="mt-5 max-w-2xl text-lg leading-relaxed text-muted dark:text-muted-dark [&>p]:my-0 [&>p+p]:mt-3 [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:decoration-line [&_a]:underline-offset-4 hover:[&_a]:decoration-ink dark:[&_a]:text-ink-dark">
					{children}
				</div>
			)}
			{action && <div className="mt-7">{action}</div>}
		</header>
	);
}
