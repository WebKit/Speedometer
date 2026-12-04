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

export default defineConfig({
    // Since this will be loaded from the project root.
    base: "./",
    plugins: [resourcesManifest()],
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
