import { build, context } from "esbuild";

const options = {
  entryPoints: ["src/main.ts"],
  bundle: true,
  external: ["obsidian", "@codemirror/view", "@codemirror/state"],
  format: "cjs",
  target: "es2020",
  outfile: "main.js",
};

if (process.argv[2] === "production") {
  await build(options);
} else {
  const ctx = await context(options);
  await ctx.watch();
}
