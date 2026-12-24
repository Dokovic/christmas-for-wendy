export default {
    // index.html now lives in the project root
    root: './',
    // relative paths so the site works under https://<user>.github.io/<repo>/
    base: './',
    publicDir: 'static/',
    server: {
        host: true,
        open: !('SANDBOX_URL' in process.env || 'CODESANDBOX_HOST' in process.env),
    },
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        sourcemap: true,
        chunkSizeWarningLimit: 700, // three.js alone is ~500 kB minified (~150 kB gzipped)
    },
}
