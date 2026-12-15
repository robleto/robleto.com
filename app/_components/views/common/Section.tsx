import React from "react";
import Link from "next/link";

/*
 * Shared section pieces for the pen.dev-style pages: a two-line heading
 * (statement in ink, follow-up in grey, same size, regular weight) and
 * pill links for secondary actions.
 */

export function TwoLineHeading({
	lead,
	follow,
	as: Tag = "h2",
	size = "md",
	align = "left",
}: {
	lead: React.ReactNode;
	follow?: React.ReactNode;
	as?: "h1" | "h2" | "h3";
	size?: "md" | "lg";
	align?: "left" | "center";
}) {
	const sizeClass =
		size === "lg"
			? "text-[34px] leading-[1.1] sm:text-[44px] sm:leading-[1.08]"
			: "text-2xl leading-[1.2] md:text-[28px] md:leading-[1.18]";
	return (
		<Tag
			className={`font-normal tracking-[-0.02em] text-ink text-balance ${sizeClass} ${
				align === "center" ? "text-center" : ""
			}`}
		>
			{lead}
			{follow && (
				<>
					<br />
					<span className="text-muted">{follow}</span>
				</>
			)}
		</Tag>
	);
}

const pillBase =
	"inline-flex h-10 shrink-0 items-center rounded-full px-4 text-sm text-ink transition-colors duration-200";
const pillTone = {
	// On the page ground
	ground: "bg-tile hover:bg-tile-hover",
	// Inside a tile, where bg-tile would vanish
	tile: "bg-ink/[0.07] hover:bg-ink/[0.12]",
};

/** Secondary action as a quiet pill. Internal paths use next/link. */
export function PillLink({
	href,
	children,
	className = "",
	tone = "ground",
}: {
	href: string;
	children: React.ReactNode;
	className?: string;
	tone?: "ground" | "tile";
}) {
	const pillClass = `${pillBase} ${pillTone[tone]}`;
	const external = /^(https?:|mailto:)|\.pdf$/.test(href);
	return external ? (
		<a href={href} className={`${pillClass} ${className}`}>
			{children}
		</a>
	) : (
		<Link href={href} className={`${pillClass} ${className}`}>
			{children}
		</Link>
	);
}

/** Section wrapper: generous top spacing, heading row with optional pill action. */
export function Section({
	lead,
	follow,
	action,
	children,
	id,
}: {
	lead: React.ReactNode;
	follow?: React.ReactNode;
	action?: { href: string; label: string };
	children: React.ReactNode;
	id: string;
}) {
	return (
		<section className="mt-28 md:mt-36" aria-labelledby={id}>
			<div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
				<div id={id} className="max-w-3xl">
					<TwoLineHeading lead={lead} follow={follow} />
				</div>
				{action && <PillLink href={action.href} className="self-start md:self-auto">{action.label}</PillLink>}
			</div>
			<div className="mt-10">{children}</div>
		</section>
	);
}
