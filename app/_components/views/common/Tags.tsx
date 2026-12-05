import React from "react";

interface TagsProps {
	tags: string[];
}

// Outline chips in mono. The old hashed color pills fought the grey palette.
const Tags: React.FC<TagsProps> = ({ tags }) => (
	<ul className="flex flex-wrap gap-1.5" aria-label="Tags">
		{tags.map((tag) => (
			<li
				key={tag}
				className="whitespace-nowrap rounded-[3px] border border-line px-2 py-0.5 font-mono text-[11px] text-muted dark:border-line-dark dark:text-muted-dark"
			>
				{tag}
			</li>
		))}
	</ul>
);

export default Tags;
