import { existsSync, readFileSync } from "fs";
import { resolve } from "path";
import { defineConfig } from "vite";
import { generateResourcesFile } from "../../resources/shared/generate-resources.mjs";

// The suite entry declares a resources.txt, which tests/unittests/suites.mjs
// validates, so emit it once the bundle is on disk.
function resourcesManifest() {
    return {
        name: "discussion-forum-resources-manifest",
        closeBundle() {
            generateResourcesFile(resolve(__dirname, "dist"));
        },
    };
}

// Lit ships minified files whose own sourcemaps lead back to its TypeScript
// sources. Rollup only chains maps that a plugin hands it, so load those
// files with their maps, and the bundle's sourcemap reaches Lit's sources.
function dependencySourcemaps() {
    return {
        name: "discussion-forum-dependency-sourcemaps",
        load(id) {
            if (!/[\\/]node_modules[\\/](lit|lit-html|lit-element|@lit[\\/][^\\/]+)[\\/].*\.js$/.test(id) || !existsSync(`${id}.map`))
                return null;
            return { code: readFileSync(id, "utf8"), map: JSON.parse(readFileSync(`${id}.map`, "utf8")) };
        },
    };
}

export default defineConfig({
    // Since this will be loaded from the project root.
    base: "./",
    plugins: [dependencySourcemaps(), resourcesManifest()],
    build: {
        modulePreload: { polyfill: false },
        minify: "esbuild",
        sourcemap: true,
        rollupOptions: {
            input: {
                index: resolve(__dirname, "index.html"),
            },
            output: {
                entryFileNames: "assets/[name].js",
                chunkFileNames: "assets/[name].js",
                assetFileNames: "assets/[name].[ext]",
            },
        },
    },
});
