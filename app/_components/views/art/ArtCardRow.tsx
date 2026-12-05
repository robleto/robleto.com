import React from "react";
import Image from "next/image";
import Link from "next/link";

export type ArtItem = {
	id: string;
	slug?: string;
	title?: string;
	url?: string;
	image?: string;
	animated?: boolean;
};

type ArtCardRowProps = {
	items: ArtItem[];
	/** Folder under /public/art for this collection. Empty for the CSS collection, which sits at /public/art/<slug>. */
	folder?: string;
};

// Horizontal-scroll row of artwork, same scroll behaviour as the home page builds.
const ArtCardRow: React.FC<ArtCardRowProps> = ({ items, folder = "" }) => (
	<div className="overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
		<div className="flex gap-4 snap-x snap-mandatory">
			{items.map((item) => {
				const ext = item.animated ? "gif" : "png";
				const local = item.slug
					? `/art/${folder ? `${folder}/` : ""}${item.slug}.${ext}`
					: "";
				const src = local || item.image || "";
				const href = item.url && item.url !== "#" ? item.url : "";
				const isExternal = /^https?:\/\//i.test(href);

				const card = (
					<article className="overflow-hidden rounded-md border border-line bg-surface transition-colors duration-200 group-hover:border-muted/40 dark:border-line-dark dark:bg-surface-dark">
						<div className="relative aspect-[4/3] w-full bg-line dark:bg-line-dark">
							{src && (
								<Image
									src={src}
									alt={item.title || "Artwork"}
									fill
									sizes="(max-width: 640px) 208px, 256px"
									quality={70}
									loading="lazy"
									className="motion-card-media object-cover"
								/>
							)}
						</div>
						<div className="p-3">
							<h3 className="line-clamp-2 text-sm font-semibold text-ink dark:text-ink-dark">
								{item.title || "Untitled"}
							</h3>
						</div>
					</article>
				);

				return (
					<div key={item.id} className="snap-start w-[13rem] sm:w-[16rem] shrink-0 group">
						{!href ? (
							card
						) : isExternal ? (
							<a href={href} target="_blank" rel="noopener noreferrer" className="block">
								{card}
							</a>
						) : (
							<Link href={href} className="block">
								{card}
							</Link>
						)}
					</div>
				);
			})}
		</div>
	</div>
);

export default ArtCardRow;
