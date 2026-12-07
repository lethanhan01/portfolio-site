import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { GET as handleCvGet } from './api/cv';

function localCvApiPlugin(): Plugin {
    return {
        name: 'local-cv-api',
        configureServer(server) {
            server.middlewares.use('/api/cv', async (req, res, next) => {
                if (req.method !== 'GET') {
                    next();
                    return;
                }
                const origin = `http://${req.headers.host || 'localhost:3000'}`;
                const requestUrl = new URL(
                    req.originalUrl || '/api/cv',
                    origin
                );
                const response = await handleCvGet(new Request(requestUrl));
                res.statusCode = response.status;
                response.headers.forEach((value, key) => {
                    res.setHeader(key, value);
                });
                const buffer = Buffer.from(await response.arrayBuffer());
                res.end(buffer);
            });
        },
    };
}

export default defineConfig({
    plugins: [react(), localCvApiPlugin()],
    server: {
        port: 3000,
    },
});
