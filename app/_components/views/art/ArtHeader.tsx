import React from "react";
import PageIntro, { type Crumb } from "@/app/_components/layout/page/PageIntro";

type ArtHeaderProps = {
	title: string;
	/** Legacy: the old header showed a line icon. Kept so call sites compile. */
	icon?: string;
	children: React.ReactNode;
};

// Art pages sit in the Projects section; collections link back to /art.
const ArtHeader: React.FC<ArtHeaderProps> = ({ title, children }) => {
	// Sub-collections link back to the Art landing page
	const crumbs: Crumb[] | undefined = title === "Art" ? undefined : [{ label: "Art", href: "/art" }];

	return (
		<PageIntro title={title} crumbs={crumbs} section="projects">
			{children}
		</PageIntro>
	);
};

export default ArtHeader;
