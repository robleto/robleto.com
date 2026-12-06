import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/**/*.{js,ts,jsx,tsx}", // Adjust paths based on your project
	],
	darkMode: "class", // Enable class-based dark mode
	theme: {
		extend: {
			colors: {
				// ─── Site palette: cool grey on grey ───────────────────────
				// Values live in globals.css as CSS variables so light and dark
				// switch in one place. ground = page, tile = raised surface,
				// ink = primary text, muted = second-line / secondary text.
				background: "rgb(var(--ground) / <alpha-value>)",
				foreground: "rgb(var(--ground) / <alpha-value>)",
				ground: { DEFAULT: "rgb(var(--ground) / <alpha-value>)", dark: "rgb(var(--ground) / <alpha-value>)" },
				tile: { DEFAULT: "rgb(var(--tile) / <alpha-value>)", hover: "rgb(var(--tile-hover) / <alpha-value>)" },
				surface: { DEFAULT: "rgb(var(--tile) / <alpha-value>)", dark: "rgb(var(--tile) / <alpha-value>)" },
				ink: { DEFAULT: "rgb(var(--ink) / <alpha-value>)", dark: "rgb(var(--ink) / <alpha-value>)" },
				muted: { DEFAULT: "rgb(var(--muted) / <alpha-value>)", dark: "rgb(var(--muted) / <alpha-value>)" },
				line: { DEFAULT: "var(--line)", dark: "var(--line)" },
				// Inverse pill: the one primary action per view
				pill: { DEFAULT: "rgb(var(--pill) / <alpha-value>)", ink: "rgb(var(--pill-ink) / <alpha-value>)" },
				link: "#2B6CB0", // Blue
				lightlink: "#3182CE", // Light blue

				ferra: "#714950", //Dark purple
				valencia: "#DA3832", //Red
				iron: "#D9D9D9", //Light grey
				mercury: "#e9ecf2", //Light blue
				nobel: "#B6B6B6", //Mid grey
				emperor: "#524C49", //Dark grey
				oracle: "#3E7075", //Dark teal
				gunpowder: "#49495C", //Dark blue
				whisper: "#F2F2F6", //Very Light grey
				gravel: "#42414D", //Darker grey
				sapling: "#E6DFA7", //Light yellow
				strikemaster: "#956387", //Light purple
				blossom: "#D6A7B8", //Light pink
				asphalt: "#4A4A4A", //Dark grey
				spindle: "#A3C1DA", //Light blue
				rosewater: "#f8e1e5", // Whisper Pink
				mauvewood: "#815C5C", // Ferra Mauve
				softkhaki: "#D9D5A7", // Sapling Khaki
				plumwine: "#996478", // Strikemaster Plum
				deepcharcoal: "#51414F", // Emperor Charcoal
				stormcloud: "#6D6D72", // Iron Gray
				seamist: "#B8C7CE", // Spindle Blue
				darkslate: "#363636", // Oracle Slate
				oceanblue: "#1E40AF", // Dark Blue
				goldenyellow: "#F59E0B", // Golden Yellow
				forestgreen: "#047857", // Forest Green
				purplehaze: "#6B21A8", // Purple Haze
				tropicalteal: "#14B8A6", // Tropical Teal
				firetruckred: "#EF4444", // Firetruck Red
				midnightindigo: "#4F46E5", // Midnight Indigo
				hotpink: "#EC4899", // Hot Pink
				icycyan: "#06B6D4", // Icy Cyan
				lemongrass: "#84CC16", // Lemongrass Green
			},
			fontFamily: {
				sans: ["var(--font-inter)", "system-ui", "sans-serif"],
				nunito: ["var(--font-nunito-sans)", "sans-serif"],
				oswald: ["var(--font-oswald)", "sans-serif"],
				bodoni: ["var(--font-bodoni)", "serif"],
				// Editorial body serif — used for long-form reading on /posts/[slug].
				// Charter / Cambria / Georgia provide metric-matched fallbacks if
				// Source Serif fails to load.
				serif: [
					"var(--font-source-serif)",
					"Charter",
					"Cambria",
					"Georgia",
					"serif",
				],
			},
			maxWidth: {
				site: "1120px",
			},
			transitionTimingFunction: {
				// Site-wide motion easing — ease-out-quart. Used on every
				// transform/opacity transition. Snappy at the start,
				// settles softly.
				motion: "cubic-bezier(0.165, 0.84, 0.44, 1)",
			},
			transitionDuration: {
				// Three timings carry the whole site:
				//   fast (200ms) — color shifts, simple state changes
				//   base (320ms) — primary hover transforms (cards, links)
				//   slow (500ms) — image zooms, reveals
				320: "320ms",
			},
		},
	},
	plugins: [],
	safelist: [
		"group-hover:text-blue-600",
		"group-hover:text-black",
		"group-hover:text-pink-500",
		"group-hover:text-gray-900",
		"group-hover:text-blue-400",
		"group-hover:text-purple-500",
		"group-hover:text-red-600",
	],
};

export default config;
