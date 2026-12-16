import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

/**
 * Articles live as markdown files in content/blog/<slug>.md, one file per article, read at build time.
 * Front matter is a short "key: value" block; values written by the SEO tool are JSON-quoted so titles
 * with colons or quotes survive without a YAML parser. Plain unquoted values work too.
 */
const CONTENT_DIR = path.join(process.cwd(), 'content', 'blog');
export const DEFAULT_COVER = '/blog-01.webp';
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function parseFrontMatter(raw) {
    const text = raw.replace(/\r\n?/g, '\n');
    const match = /^---\n([\s\S]*?)\n---\n?/.exec(text);
    if (!match) return { data: {}, body: text };
    const data = {};
    for (const line of match[1].split('\n')) {
        const colon = line.indexOf(':');
        if (colon < 1) continue;
        const key = line.slice(0, colon).trim();
        const value = line.slice(colon + 1).trim();
        if (!key) continue;
        if (value.startsWith('"')) { try { data[key] = JSON.parse(value); continue; } catch { /* fall through to the raw value */ } }
        data[key] = value;
    }
    return { data, body: text.slice(match[0].length) };
}

const readingTime = words => Math.max(1, Math.round(words / 200)) + ' min read';
const formatDate = iso => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

function loadPost(file) {
    const slug = file.slice(0, -3);
    if (!SLUG.test(slug)) return null;
    const { data, body } = parseFrontMatter(fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8'));
    if (!data.title || !data.date || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) return null;
    const words = body.split(/\s+/).filter(Boolean).length;
    return { slug, title: String(data.title), description: String(data.description || ''), date: data.date, dateLabel: formatDate(data.date),
        author: String(data.author || 'Next Apps'), cover: String(data.cover || DEFAULT_COVER), readTime: readingTime(words), words,
        html: marked.parse(body, { gfm: true, breaks: false }) };
}

/** Every article, newest first. Missing folder or a malformed file never breaks the build: it is just left out. */
export function getPosts() {
    if (!fs.existsSync(CONTENT_DIR)) return [];
    return fs.readdirSync(CONTENT_DIR).filter(file => file.endsWith('.md')).map(loadPost).filter(Boolean)
        .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}
export function getPost(slug) {
    if (!SLUG.test(slug) || !fs.existsSync(path.join(CONTENT_DIR, slug + '.md'))) return null;
    return loadPost(slug + '.md');
}
