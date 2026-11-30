js
import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

export default {
        preprocess: vitePreprocess({ script: true }),
        kit: {
                adapter: adapter(),
                prerender: {
                        handleUnseenRoutes: 'ignore'
                }
        }
};
