import React from "react";
import Link from "next/link";
import ProjectsTabs from "./ProjectsTabs";

export type Crumb = { label: string; href?: string };

type PageIntroProps = {
	title: string;
	/** Parent pages, shown as a quiet back link above the title */
	crumbs?: Crumb[];
	/** Show the Projects segmented control above the title */
	section?: "projects";
	children?: React.ReactNode;
	action?: React.ReactNode;
};

/**
 * Shared page opener: two-line heading (title in ink, intro in grey) at
 * regular weight, the same pattern as the home page sections.
 */
export default function PageIntro({ title, crumbs, section, children, action }: PageIntroProps) {
	// The nearest linked parent becomes a single back link
	const parent = crumbs?.filter((crumb) => crumb.href).pop();

	return (
		<header className="mb-14 pt-14 md:mb-20 md:pt-20">
			{section === "projects" && (
				<div className="mb-12">
					<ProjectsTabs />
				</div>
			)}
			{parent?.href && (
				<Link
					href={parent.href}
					className="mb-4 inline-block text-[15px] text-muted transition-colors duration-200 hover:text-ink"
				>
					{parent.label}
				</Link>
			)}
			<h1 className="text-[40px] font-normal leading-[1.08] tracking-[-0.025em] text-ink md:text-5xl">
				{title}
			</h1>
			{children && (
				<div className="mt-4 max-w-2xl text-xl leading-[1.45] tracking-[-0.01em] text-muted [&>div>p]:my-0 [&>p]:my-0 [&_a]:text-ink [&_a]:underline [&_a]:decoration-ink/25 [&_a]:underline-offset-4 hover:[&_a]:decoration-ink">
					{children}
				</div>
			)}
			{action && <div className="mt-8">{action}</div>}
		</header>
	);
}
