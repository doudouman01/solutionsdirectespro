import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { languages } from './config';

const contentDir = path.join(process.cwd(), 'content');

/* Strict front matter parsing (gray-matter cache disabled with {}; see lib/boutique.js). */
function parseStrict(filePath) {
  let parsed;
  try {
    parsed = matter(fs.readFileSync(filePath, 'utf-8').replace(/^﻿/, ''), {});
  } catch (e) {
    throw new Error(`Invalid front matter in ${filePath}: ${e.message.split('\n')[0]}`);
  }
  if (!parsed.data || typeof parsed.data.title !== 'string' || !parsed.data.title.trim()) {
    throw new Error(`Missing title in front matter of ${filePath}`);
  }
  return parsed;
}

/* ── Internal link resolution (rendering only; markdown files are not modified) ──
   Many articles link to "/el/ergasia/slug" (missing the /articles prefix) or to an existing slug
   filed under another category. Links are resolved to the real page when the target is unambiguous;
   anything else is left untouched (and reported by scripts/validate-content.mjs). */
let slugIndex = null;
function getSlugIndex() {
  if (slugIndex) return slugIndex;
  slugIndex = new Map();
  for (const p of getAllArticlePaths()) {
    const key = `${p.lang}/${p.slug}`;
    if (!slugIndex.has(key)) slugIndex.set(key, []);
    slugIndex.get(key).push(p.category);
  }
  return slugIndex;
}

export function resolveArticleHref(href) {
  let m = href.match(/^\/([a-z]{2})\/([^/?#]+)\/([^/?#]+)\/?([?#].*)?$/);
  if (m && languages[m[1]]) href = `/articles/${m[1]}/${m[2]}/${m[3]}${m[4] || ''}`;
  m = href.match(/^\/articles\/([a-z]{2})\/([^/?#]+)\/([^/?#]+)\/?([?#].*)?$/);
  if (!m || !languages[m[1]]) return href;
  const [, lang, category, slug, rest] = m;
  if (fs.existsSync(path.join(contentDir, lang, category, `${slug}.md`))) return `/articles/${lang}/${category}/${slug}${rest || ''}`;
  const cats = getSlugIndex().get(`${lang}/${slug}`) || [];
  if (cats.length === 1) return `/articles/${lang}/${cats[0]}/${slug}${rest || ''}`;
  return href;
}

function resolveInternalLinks(html) {
  return html.replace(/href="(\/[^"]*)"/g, (all, href) => `href="${resolveArticleHref(href)}"`);
}

// Get all articles for a language, optionally filtered by category
export function getArticles(lang, category = null) {
  const langConfig = languages[lang];
  if (!langConfig) return [];

  const langDir = path.join(contentDir, lang);
  if (!fs.existsSync(langDir)) return [];

  const articles = [];

  // Read all category folders
  const categoryDirs = fs.readdirSync(langDir, { withFileTypes: true })
    .filter(d => d.isDirectory());

  for (const catDir of categoryDirs) {
    if (category && catDir.name !== category) continue;

    const catPath = path.join(langDir, catDir.name);
    const files = fs.readdirSync(catPath).filter(f => f.endsWith('.md'));

    for (const file of files) {
      const filePath = path.join(catPath, file);
      const { data, content } = parseStrict(filePath);

      articles.push({
        slug: file.replace('.md', ''),
        category: catDir.name,
        categoryLabel: langConfig.categories[catDir.name] || catDir.name,
        title: data.title,
        date: data.date || '2026-01-01',
        excerpt: data.excerpt || content.substring(0, 200) + '...',
        author: data.author || 'Solutions Directes Pro',
        image: data.image || null,
        content: content,
        lang: lang,
      });
    }
  }

  // Sort by date descending
  articles.sort((a, b) => new Date(b.date) - new Date(a.date));
  return articles;
}

// ─── Extract FAQ pairs from markdown (H3 questions + following content) ───
function extractFAQs(markdownContent) {
  const faqs = [];
  // Split by H3 headings
  const lines = markdownContent.split('\n');
  let currentQuestion = null;
  let currentAnswer = [];

  for (const line of lines) {
    const h3Match = line.match(/^###\s+(.+)/);
    if (h3Match) {
      // Save previous Q&A if question ends with ?
      if (currentQuestion && currentAnswer.length > 0) {
        faqs.push({
          question: currentQuestion,
          answer: currentAnswer.join(' ').replace(/[#*_`\[\]()]/g, '').trim(),
        });
      }
      const questionText = h3Match[1].trim();
      // Only treat as FAQ if the heading looks like a question
      if (questionText.endsWith('?') || questionText.endsWith('？')) {
        currentQuestion = questionText;
        currentAnswer = [];
      } else {
        currentQuestion = null;
        currentAnswer = [];
      }
    } else if (currentQuestion) {
      // Skip empty lines and H2+ headings
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('##') && !trimmed.startsWith('---') && !trimmed.startsWith('**[>>>')) {
        // Strip markdown formatting for clean text answer
        currentAnswer.push(trimmed);
      }
    }
  }
  // Don't forget the last Q&A
  if (currentQuestion && currentAnswer.length > 0) {
    faqs.push({
      question: currentQuestion,
      answer: currentAnswer.join(' ').replace(/[#*_`\[\]()]/g, '').trim(),
    });
  }

  return faqs;
}

// Get a single article by slug
export function getArticle(lang, category, slug) {
  const langConfig = languages[lang];
  if (!langConfig) return null;

  const filePath = path.join(contentDir, lang, category, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const { data, content } = parseStrict(filePath);

  return {
    slug,
    category,
    categoryLabel: langConfig.categories[category] || category,
    title: data.title,
    date: data.date || '2026-01-01',
    excerpt: data.excerpt || '',
    author: data.author || 'Solutions Directes Pro',
    image: data.image || null,
    html: resolveInternalLinks(marked(content)),
    faqs: extractFAQs(content),
    content: content,
    lang,
  };
}

// Get all possible [lang]/[category]/[slug] paths for static generation
export function getAllArticlePaths() {
  const paths = [];

  for (const lang of Object.keys(languages)) {
    const langDir = path.join(contentDir, lang);
    if (!fs.existsSync(langDir)) continue;

    const categoryDirs = fs.readdirSync(langDir, { withFileTypes: true })
      .filter(d => d.isDirectory());

    for (const catDir of categoryDirs) {
      const catPath = path.join(langDir, catDir.name);
      const files = fs.readdirSync(catPath).filter(f => f.endsWith('.md'));

      for (const file of files) {
        paths.push({
          lang,
          category: catDir.name,
          slug: file.replace('.md', ''),
        });
      }
    }
  }

  return paths;
}

// Get all languages that have at least one article
export function getActiveLanguages() {
  const active = [];
  for (const lang of Object.keys(languages)) {
    const articles = getArticles(lang);
    if (articles.length > 0) {
      active.push({ code: lang, ...languages[lang], count: articles.length });
    }
  }
  return active;
}

// Get categories with article counts for a language
export function getCategoriesWithCounts(lang) {
  const langConfig = languages[lang];
  if (!langConfig) return [];

  const result = [];
  for (const [catSlug, catLabel] of Object.entries(langConfig.categories)) {
    const articles = getArticles(lang, catSlug);
    result.push({
      slug: catSlug,
      label: catLabel,
      count: articles.length,
    });
  }
  return result;
}
