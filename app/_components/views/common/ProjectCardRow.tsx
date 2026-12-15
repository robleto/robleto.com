import React from "react";
import Image from "next/image";
import Link from "next/link";

// Horizontal-scroll row of project cards (Featured Apps, Featured Sites)
const ProjectCardRow = ({ items }: { items: any[] }) => (
	<div className="overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
		<div className="flex gap-2 snap-x snap-mandatory">
			{items.map((item: any) => {
				// No URL: render the card unlinked (there is no /projects/[slug] route)
				let href = item.url && item.url !== "#" ? item.url : "";

				if (href && /^www\./i.test(href)) {
					href = `https://${href}`;
				}

				// Prefer the local image: Notion file URLs are presigned and expire
				// after ~1h, which breaks on statically cached pages.
				const imageSrc = (item.slug ? `/projects/${item.slug}.png` : "") || item.image || "";
				const isExternal = /^https?:\/\//i.test(href);

				const card = (
					<article className="flex h-[19rem] flex-col rounded-lg bg-tile p-2 transition-colors duration-200 group-hover:bg-tile-hover">
						<div className="relative h-32 w-full shrink-0 overflow-hidden rounded-md bg-ground">
							{imageSrc ? (
								<Image
									src={imageSrc}
									alt={item.title || "Project image"}
									fill
									sizes="(max-width: 640px) 240px, 256px"
									quality={60}
									loading="lazy"
									className="object-cover"
								/>
							) : (
								<div className="h-full w-full" />
							)}
						</div>
						<div className="flex flex-1 flex-col px-2 pb-2 pt-3.5">
							<h3 className="line-clamp-2 text-[15px] leading-snug text-ink">
								{item.title || "Untitled"}
							</h3>
							<p className="mt-1.5 line-clamp-5 text-sm leading-relaxed text-muted">
								{item.description || ""}
							</p>
						</div>
					</article>
				);

				return (
					<div key={item.id} className="snap-start w-[13rem] sm:w-[16rem] shrink-0 group">
						{!href ? (
							card
						) : isExternal ? (
							<a href={href} target="_blank" rel="noopener noreferrer" className="block h-full">
								{card}
							</a>
						) : (
							<Link href={href} className="block h-full">
								{card}
							</Link>
						)}
					</div>
				);
			})}
		</div>
	</div>
);

export default ProjectCardRow;
