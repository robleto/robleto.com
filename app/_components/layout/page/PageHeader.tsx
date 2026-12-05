"use client";

import React from "react";
import { renderBlock } from "@/utils/renderItems";
import PageIntro, { type Crumb } from "./PageIntro";

interface PageHeaderProps {
	title: string;
	/** Legacy: the old header showed a line icon. Kept so call sites compile. */
	icon?: string;
	crumbs?: Crumb[];
	linkUrl?: string;
	linkText?: string;
	pageContent: any[];
}

// Page opener whose intro copy comes from the page's Notion blocks.
const PageHeader: React.FC<PageHeaderProps> = ({ title, crumbs, linkUrl, linkText, pageContent }) => (
	<PageIntro
		title={title}
		crumbs={crumbs}
		action={
			linkUrl && linkText ? (
				<a
					href={linkUrl}
					className="inline-block rounded border border-line px-5 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink dark:border-line-dark dark:text-ink-dark dark:hover:border-ink-dark"
				>
					{linkText}
				</a>
			) : undefined
		}
	>
		{pageContent.length > 0 ? (
			<div className="notion-page-content">{pageContent.map((block: any) => renderBlock(block))}</div>
		) : undefined}
	</PageIntro>
);

export default PageHeader;
