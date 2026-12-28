import YAML from "yaml";

export default function (eleventyConfig) {
  eleventyConfig.addDataExtension("yaml", (contents) => YAML.parse(contents));

  // Reversed base64, decoded in the browser by the reveal button in index.njk.
  eleventyConfig.addFilter("obscure", (value) =>
    Buffer.from(value).toString("base64").split("").reverse().join(""),
  );

  eleventyConfig.addPassthroughCopy({
    "src/robots.txt": "robots.txt",
    "src/icons": ".",
    "node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2":
      "fonts/hanken-grotesk.woff2",
  });

  // Tailwind writes the CSS straight to _site; reload the browser when it does.
  eleventyConfig.setServerOptions({ watch: ["_site/css/*.css"] });

  return { dir: { input: "src", output: "_site" } };
}
