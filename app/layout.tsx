import React from "react";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Nunito_Sans, Oswald, Libre_Bodoni, Source_Serif_4 } from "next/font/google";
import TopNav from "./_components/layout/chrome/TopNav";
import Footer from "./_components/layout/chrome/Footer";
import ErrorBoundary from "./_components/common/ErrorBoundary";
import { ThemeProvider } from "next-themes";
import "./_style/globals.css";
import GoogleAnalytics from "./GoogleAnalytics";

// Self-hosted via next/font — eliminates render-blocking @import

// Site sans: UI, headings and body everywhere except long-form article text.
const inter = Inter({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	display: "swap",
	variable: "--font-inter",
});

// Small labels, metadata, dates.
const jetbrainsMono = JetBrains_Mono({
	subsets: ["latin"],
	weight: ["400", "500"],
	display: "swap",
	variable: "--font-jetbrains-mono",
});

// Previous site sans, kept for the few components that name font-nunito.
// 800 added for the article title's extrabold weight; 400/600/700 are the body/UI workhorses.
const nunitoSans = Nunito_Sans({
	subsets: ["latin"],
	weight: ["400", "600", "700", "800"],
	display: "swap",
	variable: "--font-nunito-sans",
});

const oswald = Oswald({
	subsets: ["latin"],
	weight: ["400", "700"],
	display: "swap",
	variable: "--font-oswald",
});

const libreBodoni = Libre_Bodoni({
	subsets: ["latin"],
	weight: ["400", "700"],
	display: "swap",
	variable: "--font-bodoni",
});

// Body serif for long-form reading on /posts/[slug]. Used only inside the
// article content; the rest of the site stays in Nunito Sans.
const sourceSerif = Source_Serif_4({
	subsets: ["latin"],
	weight: ["400", "600"],
	style: ["normal", "italic"],
	display: "swap",
	variable: "--font-source-serif",
});

export const metadata: Metadata = {
	title: "Greg Robleto – Design / Marketing / Product / Technology",
	description:
		"Greg Robleto is a creative leader versed in design, marketing, product, branding, and technology. He has a passion for creating experiences that make an impact in people's lives and tinkering with things that make the web just a bit more fun.",
	other: {
		"p:domain_verify": "b260cb5b2397df3960113f71292e7176",
	},
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			className={`${inter.variable} ${jetbrainsMono.variable} ${nunitoSans.variable} ${oswald.variable} ${libreBodoni.variable} ${sourceSerif.variable}`}
		>
			<head></head>
			<body className="font-sans overflow-x-hidden antialiased bg-ground text-ink dark:bg-ground-dark dark:text-ink-dark">
				<GoogleAnalytics />
				<ThemeProvider attribute="class" defaultTheme="system">
					<ErrorBoundary>
						<div className="flex flex-col min-h-screen">
							<TopNav />
							<main className="site-main flex-grow w-full max-w-site mx-auto px-5 md:px-8 dark:text-white">
								<ErrorBoundary>
									{children}
								</ErrorBoundary>
							</main>
							<Footer />
						</div>
					</ErrorBoundary>
				</ThemeProvider>
			</body>
		</html>
	);
}
