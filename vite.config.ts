import { page_data } from '@mdsvex/plugin-page-data';
import { external_links } from '@mdsvex/plugin-external-links';
import { figures } from '@mdsvex/plugin-figures';
import { code_blocks } from '@mdsvex/plugin-code-blocks';
import { mdsvex } from 'mdsvex';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

export default defineConfig({
	plugins: [
		mdsvex({
			unwrap_images: true,
			plugins: [code_blocks(), figures(), external_links(), page_data()]
		}),
		tailwindcss(),
		{
			name: 'serve-sveltia-admin',
			configureServer(server) {
				server.middlewares.use((req, res, next) => {
					const pathname = req.url?.split('?')[0];
					if (pathname === '/admin' || pathname === '/admin/') {
						const htmlPath = path.resolve('static/admin/index.html');
						res.setHeader('Content-Type', 'text/html; charset=utf-8');
						res.end(fs.readFileSync(htmlPath, 'utf-8'));
						return;
					}
					next();
				});
			}
		},
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			adapter: adapter()
		})
	]
});
