import React from "react";
import Link from "next/link";
import { socialLinks } from "../../views/common/SocialLinks";
import { MetalMonogram } from "../../brand/Metal";

const FOOTER_NAV = [
	{ label: "Portfolio", href: "/portfolio" },
	{ label: "Projects", href: "/projects" },
	{ label: "Writing", href: "/posts" },
	{ label: "About", href: "/about" },
];

const Footer: React.FC = () => {
	const social = socialLinks.filter((link) => !link.hiddenByDefault);

	return (
		<footer className="mt-32">
			<div className="mx-auto flex max-w-site flex-col items-center px-5 pb-24 text-center md:px-8">
				<MetalMonogram size={56} />
				<h2 className="mt-8 text-[32px] font-normal leading-[1.12] tracking-[-0.02em] text-ink">
					Have a brand that needs to scale?
					<br />
					<span className="text-muted">Let&rsquo;s talk.</span>
				</h2>
				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<a
						href="mailto:hello@robleto.com"
						className="inline-flex h-11 items-center rounded-full bg-pill px-5 text-[15px] font-medium text-pill-ink transition-opacity duration-200 hover:opacity-85"
					>
						Email hello@robleto.com
					</a>
					<a
						href="/portfolio/resume-greg-robleto.pdf"
						className="inline-flex h-11 items-center rounded-full bg-tile px-5 text-[15px] font-medium text-ink transition-colors duration-200 hover:bg-tile-hover"
					>
						Download résumé
					</a>
				</div>
			</div>

			<div className="mx-auto flex max-w-site flex-col gap-5 px-5 pb-10 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-8">
				<span>&copy; {new Date().getFullYear()} Greg Robleto</span>
				<nav aria-label="Footer">
					<ul className="flex flex-wrap gap-6">
						{FOOTER_NAV.map((item) => (
							<li key={item.href}>
								<Link href={item.href} className="transition-colors duration-200 hover:text-ink">
									{item.label}
								</Link>
							</li>
						))}
					</ul>
				</nav>
				<ul className="flex flex-wrap gap-4 text-base" aria-label="Social">
					{social.map((link) => (
						<li key={link.name}>
							<a
								href={link.url}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={link.name}
								className="flex h-6 items-center transition-colors duration-200 hover:text-ink"
							>
								{link.icon}
							</a>
						</li>
					))}
				</ul>
			</div>
		</footer>
	);
};

export default Footer;
