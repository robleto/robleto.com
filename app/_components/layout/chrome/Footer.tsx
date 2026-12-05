import React from "react";
import Link from "next/link";
import { socialLinks } from "../../views/common/SocialLinks";

const FOOTER_NAV = [
	{ label: "Portfolio", href: "/portfolio" },
	{ label: "Projects", href: "/projects" },
	{ label: "Writing", href: "/posts" },
	{ label: "About", href: "/about" },
];

const Footer: React.FC = () => {
	const social = socialLinks.filter((link) => !link.hiddenByDefault);

	return (
		<footer className="mt-24 border-t border-line dark:border-line-dark">
			<div className="mx-auto max-w-site px-5 py-16 text-center md:px-8">
				<h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl dark:text-ink-dark">
					Let&rsquo;s talk.
				</h2>
				<p className="mt-3 text-base text-muted dark:text-muted-dark">
					Collaborations, roles, or just to say hello.
				</p>
				<div className="mt-7 flex flex-wrap justify-center gap-3">
					<a
						href="mailto:hello@robleto.com"
						className="rounded bg-ink px-5 py-3 text-sm font-medium text-ground transition-opacity duration-200 hover:opacity-85 dark:bg-ink-dark dark:text-ground-dark"
					>
						hello@robleto.com
					</a>
					<a
						href="/portfolio/resume-greg-robleto.pdf"
						className="rounded border border-line px-5 py-3 text-sm font-medium text-ink transition-colors duration-200 hover:border-ink dark:border-line-dark dark:text-ink-dark dark:hover:border-ink-dark"
					>
						Download résumé
					</a>
				</div>
			</div>

			<div className="border-t border-line dark:border-line-dark">
				<div className="mx-auto flex max-w-site flex-col gap-4 px-5 py-6 font-mono text-xs text-muted md:flex-row md:items-center md:justify-between md:px-8 dark:text-muted-dark">
					<span>&copy; {new Date().getFullYear()} Greg Robleto</span>
					<nav aria-label="Footer">
						<ul className="flex flex-wrap gap-5">
							{FOOTER_NAV.map((item) => (
								<li key={item.href}>
									<Link
										href={item.href}
										className="transition-colors duration-200 hover:text-ink dark:hover:text-ink-dark"
									>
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
									className="flex h-6 items-center transition-colors duration-200 hover:text-ink dark:hover:text-ink-dark"
								>
									{link.icon}
								</a>
							</li>
						))}
					</ul>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
