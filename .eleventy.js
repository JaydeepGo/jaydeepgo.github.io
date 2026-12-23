import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import "dotenv/config";

import eleventyNavigationPlugin from "@11ty/eleventy-navigation";
import pluginRss from "@11ty/eleventy-plugin-rss";
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import shortcodes from "./src/_11ty/shortcodes.js";

import filters from "./src/_11ty/filters.js";
import site from "./src/_data/site.js";
import tagList from "./src/_11ty/getTagList.js";
/* Markdown Plugins */
import markdownIt from "markdown-it";
import markdownItAnchor from "markdown-it-anchor";
import markdownItAttributes from "markdown-it-attrs";

export default async function (eleventyConfig) {
	// Access environment variable
	// process.env.NODE_ENV;

	eleventyConfig.on("eleventy.before", () => {
		execFileSync("npx", ["postcss", "src/css/main.css", "--o", "docs/css/main.css"], { stdio: "inherit" });
		site.cssVersion = createHash("sha256")
			.update(readFileSync(new URL("./docs/css/main.css", import.meta.url)))
			.digest("hex")
			.slice(0, 12);
	});

	// add filters
	Object.keys(filters).forEach((filterName) => {
		eleventyConfig.addFilter(filterName, filters[filterName]);
	});

	// add Shortcodes
	Object.keys(shortcodes).forEach((shortcodeName) => {
		eleventyConfig.addShortcode(shortcodeName, shortcodes[shortcodeName]);
	});

	eleventyConfig.addWatchTarget("postcss.config.js");
	eleventyConfig.addWatchTarget("src/css/main.css");

	eleventyConfig.setDataDeepMerge(false);

	eleventyConfig.addPlugin(eleventyNavigationPlugin);

	eleventyConfig.addPlugin(pluginRss);
	eleventyConfig.addPlugin(syntaxHighlight);

	eleventyConfig.addPassthroughCopy("src/assets");
	eleventyConfig.addPassthroughCopy("src/favicon.ico");
	eleventyConfig.addPassthroughCopy("src/jscripts");

	eleventyConfig.addCollection("posts", function (collectionApi) {
		return collectionApi.getFilteredByGlob("./src/posts/*.md");
	});

	eleventyConfig.addCollection("tagList", tagList);

	/* Markdown Plugins */
	let options = {
		html: true,
		breaks: true,
		linkify: true,
	};

	eleventyConfig.setLibrary("md", markdownIt(options).use(markdownItAnchor).use(markdownItAttributes));

	return {
		pathPrefix: site.pathPrefix,
		dir: {
			input: "src",
			output: "docs",
			data: "./_data",
			includes: "./_includes",
			layouts: "./_layouts",
		},
		templateFormats: ["md", "njk", "html"],
		htmlTemplateEngine: "njk",
		markdownTemplateEngine: "njk",
	};
}
