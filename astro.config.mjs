import { defineConfig } from 'astro/config';
import { rehypeCamNang } from './src/lib/rehype-camnang.mjs';

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  markdown: {
    syntaxHighlight: false,
    rehypePlugins: [rehypeCamNang],
  },
});
