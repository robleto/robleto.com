import React from "react";
import PageIntro, { type Crumb } from "@/app/_components/layout/page/PageIntro";

type ArtHeaderProps = {
	title: string;
	/** Legacy: the old header showed a line icon. Kept so call sites compile. */
	icon?: string;
	children: React.ReactNode;
};

// Art pages sit under Projects / Art; the landing page itself is the end of the trail.
const ArtHeader: React.FC<ArtHeaderProps> = ({ title, children }) => {
	const crumbs: Crumb[] =
		title === "Art"
			? [{ label: "Projects", href: "/projects" }, { label: "Art" }]
			: [
					{ label: "Projects", href: "/projects" },
					{ label: "Art", href: "/art" },
					{ label: title },
			  ];

	return (
		<PageIntro title={title} crumbs={crumbs}>
			{children}
		</PageIntro>
	);
};

export default ArtHeader;
