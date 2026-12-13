import { defineConfig } from "vite";
import { resolve } from "node:path";

const dirname = import.meta.dirname;

export default defineConfig({
    base: process.env.CI ? '/isi/' : undefined,
    build: {
        chunkSizeWarningLimit: 2048,
        rollupOptions: {
            input: {
                main: resolve(dirname, "index.html"),
                1: resolve(dirname, "1.html"),
                404: resolve(dirname, "404.html"),
            },
        },
    },
});
