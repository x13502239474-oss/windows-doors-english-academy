import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// GitHub Pages serves a project site at https://<user>.github.io/<repo-name>/.
// Override with VITE_BASE_PATH if your repository name differs.
export default defineConfig(function (_a) {
    var mode = _a.mode;
    return ({
        base: process.env.VITE_BASE_PATH || (mode === 'production' ? '/windows-doors-english-academy/' : '/'),
        plugins: [react()],
        build: {
            outDir: 'dist',
            chunkSizeWarningLimit: 900,
        },
    });
});
