import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DEFAULT_LANGUAGE } from './i18n';
import { I18N } from './i18n/translations';

const ROOT = join(__dirname, '..');
const read = (file: string) => readFileSync(join(ROOT, file), 'utf8');
const html = read('index.html');
const SITE = 'https://typing.josuetorressibaja.com/';

describe('index.html', () => {
  it('starts in the default language with its page title', () => {
    expect(html).toContain(`<html lang="${DEFAULT_LANGUAGE}">`);
    expect(html).toContain(`<title>${I18N[DEFAULT_LANGUAGE].page_title}</title>`);
  });

  it('describes the game for search engines and link previews', () => {
    expect(html).toMatch(/<meta name="description" content="[^"]{50,}"/);
    expect(html).toContain(`<link rel="canonical" href="${SITE}" />`);
    ['og:title', 'og:description', 'og:url', 'og:type', 'og:image'].forEach((p) =>
      expect(html, p).toMatch(new RegExp(`<meta property="${p}" content="[^"]+"`))
    );
    expect(html).toContain(`<meta property="og:image" content="${SITE}og-image.png" />`);
  });

  it('links every icon and the manifest, and each one exists in public/', () => {
    const links = [...html.matchAll(/<link rel="(?:icon|apple-touch-icon|manifest)" href="\/([^"]+)"/g)].map((m) => m[1]);
    expect(links.sort()).toEqual(['apple-touch-icon.png', 'favicon.ico', 'favicon.svg', 'site.webmanifest']);
    links.forEach((f) => expect(existsSync(join(ROOT, 'public', f)), f).toBe(true));
  });
});

describe('public files', () => {
  it('ships PNG icons and share image', () => {
    ['apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'og-image.png'].forEach((f) =>
      expect(readFileSync(join(ROOT, 'public', f)).subarray(0, 8).toString('hex'), f).toBe('89504e470d0a1a0a')
    );
  });

  it('has a favicon.ico whose sizes are multiples of 48 px', () => {
    const ico = readFileSync(join(ROOT, 'public', 'favicon.ico'));
    expect(ico.subarray(0, 4).toString('hex')).toBe('00000100');
    const count = ico.readUInt16LE(4);
    const sizes = Array.from({ length: count }, (_, i) => ico[6 + i * 16] || 256);
    expect(sizes.length).toBeGreaterThan(0);
    sizes.forEach((s) => expect(s % 48, String(s)).toBe(0));
  });

  it('names the game in the manifest and lists icons that exist', () => {
    const manifest = JSON.parse(read('public/site.webmanifest'));
    expect(manifest.name).toBe('Typing Zoo');
    expect(manifest.icons.length).toBeGreaterThanOrEqual(2);
    manifest.icons.forEach((i: { src: string }) => expect(existsSync(join(ROOT, 'public', i.src)), i.src).toBe(true));
  });

  it('lets crawlers in and points them to the sitemap', () => {
    expect(read('public/robots.txt')).toContain(`Sitemap: ${SITE}sitemap.xml`);
    expect(read('public/sitemap.xml')).toContain(`<loc>${SITE}</loc>`);
  });

  it('serves the manifest with its content type and revalidates it', () => {
    const headers = JSON.parse(read('firebase.json')).hosting.headers;
    const h = headers.find((x: { source: string }) => x.source === '**/*.webmanifest');
    expect(h.headers).toEqual(expect.arrayContaining([
      { key: 'Cache-Control', value: 'no-cache' },
      { key: 'Content-Type', value: 'application/manifest+json' },
    ]));
  });
});
