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
	// Two-line heading: title in ink, subtitle in grey, same size and weight.
	return (
		<div className={primary ? "mb-10 mt-24" : "mb-8 mt-16"}>
			<Heading
				className={`font-normal tracking-[-0.02em] text-ink text-balance ${
					primary ? "text-2xl leading-[1.2] md:text-[28px]" : "text-xl leading-[1.25] md:text-2xl"
				}`}
			>
				{title}
				{subtitle && (
					<>
						<br />
						<span className="text-muted">{subtitle}</span>
					</>
				)}
			</Heading>
		</div>
	);
};

export default GroupTitle;
