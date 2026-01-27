export default defineNuxtConfig({
    compatibilityDate: '2026-01-27', // 경고 해결

    devtools: { enabled: true },

    sourcemap: {
        server: true,
        client: true
    },

    vite: {
        build: {
            sourcemap: true
        }
    },

    nitro: {
        sourceMap: true
    }
})