import React from "react";

type GroupTitleProps = {
	title: string;
	subtitle?: string;
	/** "centered" (default): primary section heading, larger.
	 *  "left": secondary/supplementary section heading.
	 *  Both are left-aligned in the current look; the name is kept for call sites. */
	variant?: "centered" | "left";
	/** Semantic heading level depends on the page's heading hierarchy. */
	as?: "h2" | "h3";
};

const GroupTitle: React.FC<GroupTitleProps> = ({
	title,
	subtitle,
	variant = "centered",
	as: Heading = "h3",
}) => {
	const primary = variant === "centered";
	return (
		<div className={primary ? "mb-8 mt-16" : "mb-6 mt-14"}>
			<Heading
				className={`font-semibold tracking-[-0.02em] text-ink dark:text-ink-dark ${
					primary ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
				}`}
			>
				{title}
			</Heading>
			{subtitle && (
				<p className="mt-1.5 text-[15px] text-muted dark:text-muted-dark">{subtitle}</p>
			)}
		</div>
	);
};

export default GroupTitle;
