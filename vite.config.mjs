import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
    base: process.env.CI ? '/isi/' : undefined,
    build: {
        chunkSizeWarningLimit: 2048,
        rollupOptions: {
            input: {
                main: resolve(__dirname, "index.html"),
                1: resolve(__dirname, "1.html"),
                404: resolve(__dirname, "404.html"),
            },
        },
    },
});
