import React from "react";

interface TagsProps {
	tags: string[];
}

// Quiet pills. The old hashed color pills fought the grey palette.
const Tags: React.FC<TagsProps> = ({ tags }) => (
	<ul className="flex flex-wrap gap-1.5" aria-label="Tags">
		{tags.map((tag) => (
			<li
				key={tag}
				className="whitespace-nowrap rounded-full bg-ink/[0.06] px-2.5 py-1 text-xs text-muted"
			>
				{tag}
			</li>
		))}
	</ul>
);

export default Tags;
