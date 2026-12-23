/** @type {import('tailwindcss').Config} */
import plugin from "tailwindcss/plugin.js";

export default {
	content: ["./src/**/*.{html,js,njk,md}"],
	darkMode: "class",
	theme: {
		extend: {
			fontFamily: {
				display: ["Outfit", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
				base: ["'Atkinson Hyperlegible'", "system-ui", "sans-serif"],
			},
			colors: {
				base: {
					light: "#fff6ee",
					dark: "#22296B",
				},
				main: {
					light: "#f2ae83",
					dark: "#035C9E",
				},
				imp: {
					light: "#11514E",
					dark: "#ED3659",
				},
				normal: {
					light: "#FE9C9B",
					dark: "#FE9600",
				},
				rest: {
					light: "#FFFFFF",
					dark: "#000000",
				},
				text: {
					light: "#191919",
					dark: "#FFFFFF",
				},
			},
		},
	},
	plugins: [
		plugin(function ({ addBase, addComponents, addUtilities, theme }) {
			addBase([
				{
					"@font-face": {
						fontFamily: '"Atkinson Hyperlegible"',
						fontStyle: "normal",
						fontDisplay: "swap",
						fontWeight: "400",
						src: 'url("/assets/fonts/atkinson/atkinson-hyperlegible-regular.woff2") format("woff2")',
					},
				},
				{
					"@font-face": {
						fontFamily: '"Atkinson Hyperlegible"',
						fontStyle: "italic",
						fontDisplay: "swap",
						fontWeight: "400",
						src: 'url("/assets/fonts/atkinson/atkinson-hyperlegible-italic.woff2") format("woff2")',
					},
				},
				{
					"@font-face": {
						fontFamily: '"Atkinson Hyperlegible"',
						fontStyle: "normal",
						fontDisplay: "swap",
						fontWeight: "700",
						src: 'url("/assets/fonts/atkinson/atkinson-hyperlegible-bold.woff2") format("woff2")',
					},
				},
				{
					"@font-face": {
						fontFamily: '"Outfit"',
						fontStyle: "normal",
						fontDisplay: "swap",
						fontWeight: "400",
						src: 'url("/assets/fonts/outfit/outfit-regular.woff2") format("woff2")',
					},
				},
				{
					"@font-face": {
						fontFamily: '"Outfit"',
						fontStyle: "normal",
						fontDisplay: "swap",
						fontWeight: "700",
						src: 'url("/assets/fonts/outfit/outfit-bold.woff2") format("woff2")',
					},
				},
				{
					body: {
						fontFamily: theme("fontFamily.base"),
						fontSize: "clamp(1.1875rem, 1.06rem + 0.63vw, 1.75rem)",
						fontSizeAdjust: "from-font",
					},
					"h1, h2, h3": {
						fontFamily: theme("fontFamily.display"),
					},
					h3: {
						fontSize: "clamp(1.4375rem, 1.2rem + 1.18vw, 2.5rem)",
						fontWeight: 700,
					},
				},
			]);
			addUtilities({
				".flow > * + *": {
					marginBlockStart: "var(--flow-space, 1em)",
				},
			});
		}),
	],
};
