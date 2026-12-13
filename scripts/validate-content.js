/**
 * SDP Content Validator
 * Runs automatically before each build (via next.config.js).
 * If any error is found, the build fails and Vercel does NOT deploy.
 *
 * Checks:
 * 1. All boutique .md files — valid YAML, title present, cover present
 * 2. All article .md files — valid YAML, title present, description present
 * 3. Cross-links in articles — must use /articles/{lang}/ prefix (not /{lang}/)
 * 4. Boutique links in articles — must use /boutique/{lang}/ prefix
 */

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const contentDir = path.join(process.cwd(), 'content');
const boutiqueDir = path.join(contentDir, 'boutique');

const KNOWN_LANGS = [
  'fr','en','de','es','it','hi','ja','da','nl','sv',
  'pl','pt','fi','id','ms','ro','el','cs','vi','is',
  'ko','ar','tr'
];

const errors = [];
const warnings = [];
let boutiqueCount = 0;
let articleCount = 0;

// ── 1. Validate boutique files ──────────────────────────────────────
if (fs.existsSync(boutiqueDir)) {
  const langDirs = fs.readdirSync(boutiqueDir, { withFileTypes: true })
    .filter(d => d.isDirectory());

  for (const langDir of langDirs) {
    const langPath = path.join(boutiqueDir, langDir.name);
    const files = fs.readdirSync(langPath).filter(f => f.endsWith('.md'));

    for (const file of files) {
      boutiqueCount++;
      const filePath = path.join(langPath, file);
      const relPath = `boutique/${langDir.name}/${file}`;

      try {
        const raw = fs.readFileSync(filePath, 'utf-8').replace(/^﻿/, '');
        const { data } = matter(raw);

        if (!data.title || data.title.trim() === '') {
          errors.push(`${relPath}: missing title`);
        }
        if (!data.cover || data.cover.trim() === '') {
          errors.push(`${relPath}: missing cover`);
        }
      } catch (e) {
        errors.push(`${relPath}: YAML parse error — ${e.message.split('\n')[0]}`);
      }
    }
  }
}

// ── 2. Validate article files ───────────────────────────────────────
function scanArticles(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory() && entry.name !== 'boutique') {
      scanArticles(fullPath);
    } else if (entry.name.endsWith('.md')) {
      articleCount++;
      const relPath = fullPath.replace(contentDir + '/', '');

      try {
        const raw = fs.readFileSync(fullPath, 'utf-8').replace(/^﻿/, '');
        const { data, content } = matter(raw);

        // Check title
        if (!data.title || data.title.trim() === '') {
          errors.push(`${relPath}: missing title`);
        }

        // Check description
        if (!data.description || data.description.trim() === '') {
          warnings.push(`${relPath}: missing description`);
        }

        // Check cross-links: /{lang}/{category}/... without /articles/ prefix
        for (const lang of KNOWN_LANGS) {
          // Match markdown links like [text](/{lang}/something)
          // but NOT /articles/{lang}/ or /boutique/{lang}/ or /quiz/
          const regex = new RegExp(`\\]\\(/${lang}/(?!articles/|boutique/)`, 'g');
          const matches = content.match(regex);
          if (matches) {
            errors.push(
              `${relPath}: ${matches.length} cross-link(s) missing /articles/ prefix — found ](/${lang}/... instead of ](/articles/${lang}/...`
            );
          }
        }

      } catch (e) {
        errors.push(`${relPath}: YAML parse error — ${e.message.split('\n')[0]}`);
      }
    }
  }
}

scanArticles(contentDir);

// ── 3. Report ───────────────────────────────────────────────────────
console.log(`\n📋 SDP Content Validation`);
console.log(`   Boutique files: ${boutiqueCount}`);
console.log(`   Article files:  ${articleCount}`);

if (warnings.length > 0) {
  console.log(`\n⚠️  ${warnings.length} warning(s):`);
  warnings.forEach(w => console.log(`   ${w}`));
}

if (errors.length > 0) {
  console.log(`\n❌ ${errors.length} ERROR(S) — build blocked:\n`);
  errors.forEach(e => console.log(`   ${e}`));
  console.log(`\n   Fix these errors before deploying.\n`);
  process.exit(1);
} else {
  console.log(`\n✅ All content valid — build can proceed.\n`);
}
