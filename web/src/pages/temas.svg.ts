import type { APIRoute } from 'astro';
import { optimize } from 'svgo/browser';

export const prerender = true;

// El índice usa todos los logos. Las páginas individuales conservan su propio SVG.
const logos = import.meta.glob<string>('/public/logos/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
});

export const GET: APIRoute = () => {
  const symbols = Object.entries(logos).map(([path, source]) => {
    const id = path.split('/').pop()!.replace(/\.svg$/, '');
    const { data } = optimize(source, {
      plugins: [
        'preset-default',
        'removeDimensions',
        { name: 'prefixIds', params: { prefix: id } },
      ],
    });
    return data.replace('<svg ', `<symbol id="${id}" `).replace('</svg>', '</symbol>');
  });

  return new Response(`<svg xmlns="http://www.w3.org/2000/svg">${symbols.join('')}</svg>`, {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
};
