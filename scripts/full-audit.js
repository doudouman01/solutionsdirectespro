/**
 * SDP Full Site Audit
 * Comprehensive check of ALL content: boutique products, articles, links, covers, categories.
 */

const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const contentDir = path.join(process.cwd(), 'content');
const boutiqueDir = path.join(contentDir, 'boutique');
const publicDir = path.join(process.cwd(), 'public');

const KNOWN_LANGS = [
  'fr','en','de','es','it','hi','ja','da','nl','sv',
  'pl','pt','fi','id','ms','ro','el','cs','vi','is',
  'ko','ar','tr'
];

// Valid boutique categories
const BOUTIQUE_CATEGORIES = [
  'ai-express','literature','health-wellness','personal-development',
  'natural-medicine','travel','young-mothers','finance','employment',
  'writing-publishing','halloween','memorial','holiday','seniors',
  'digital-business','relationships','addiction','entertainment'
];

// Article categories per language
const ARTICLE_CATEGORIES = {
  fr: ['finances','emploi','sante','logement','droit','relations','divertissement','luxe','retraite'],
  en: ['finances','employment','health','housing','law','relationships','entertainment','luxury','retirement'],
  de: ['finanzen','arbeit','gesundheit','wohnen','recht','beziehungen','unterhaltung','luxus','rente'],
  es: ['finanzas','empleo','salud','vivienda','derecho','relaciones','entretenimiento','lujo','jubilacion'],
  it: ['finanze','lavoro','salute','alloggio','diritto','relazioni','intrattenimento','lusso','pensione','letteratura'],
  pt: ['financas','emprego','saude','moradia','direito','relacionamentos','entretenimento'],
  pl: ['finanse','praca','zdrowie','mieszkanie','prawo','relacje','rozrywka'],
  da: ['finans','arbejde','sundhed','bolig','jura','relationer','underholdning','litteratur'],
  nl: ['financien','werk','gezondheid','huisvesting','recht','relaties','entertainment','literatuur'],
  sv: ['ekonomi','arbete','halsa','bostad','ratt','relationer','underhallning','litteratur'],
  fi: ['talous','tyo','terveys','asuminen','oikeus','suhteet','viihde','kirjallisuus'],
  ja: ['zaimu','shigoto','kenko','jutaku','horitsu','kankei','goraku','jiko-keihatsu','seikatsu'],
  hi: ['vikas','rishtey','rozgar','swasthya'],
  id: ['hiburan'],
  ro: ['divertisment','finante','munca','literatura'],
  el: ['psychagogia','ergasia','oikonomika','ygeia','scheseis','stegasi'],
  vi: ['entertainment','van-hoc'],
  ms: ['sastera'],
  is: ['Afþreying'],
  cs: [],
};

const errors = [];
const warnings = [];
const stats = {
  boutique: { total: 0, langs: {} },
  articles: { total: 0, langs: {} },
  covers: { found: 0, missing: 0, missingList: [] },
  links: { internal: 0, broken: 0, brokenList: [] },
  external: { amazon: 0, google_play: 0, gumroad: 0, etsy: 0 }
};

// Collect all existing article paths for link validation
const existingArticles = new Set();
const existingBoutique = new Set();

// ══════════════════════════════════════════════════════════════════════
// 1. BOUTIQUE AUDIT
// ══════════════════════════════════════════════════════════════════════
function auditBoutique() {
  if (!fs.existsSync(boutiqueDir)) return;
  const langDirs = fs.readdirSync(boutiqueDir, { withFileTypes: true }).filter(d => d.isDirectory());

  for (const langDir of langDirs) {
    const lang = langDir.name;
    const langPath = path.join(boutiqueDir, lang);
    const files = fs.readdirSync(langPath).filter(f => f.endsWith('.md'));
    stats.boutique.langs[lang] = files.length;

    for (const file of files) {
      stats.boutique.total++;
      const slug = file.replace('.md', '');
      const filePath = path.join(langPath, file);
      const relPath = `boutique/${lang}/${file}`;
      existingBoutique.add(`/boutique/${lang}/${slug}`);

      try {
        const raw = fs.readFileSync(filePath, 'utf-8').replace(/^﻿/, '');
        const { data, content } = matter(raw);

        // Title
        if (!data.title || data.title.trim() === '' || data.title === 'Sans titre') {
          errors.push(`[BOUTIQUE] ${relPath}: titre manquant ou "Sans titre"`);
        }

        // Cover
        if (!data.cover || data.cover.trim() === '') {
          errors.push(`[BOUTIQUE] ${relPath}: cover manquante`);
        } else {
          const coverPath = path.join(publicDir, data.cover);
          if (!fs.existsSync(coverPath)) {
            stats.covers.missing++;
            stats.covers.missingList.push(`${relPath} → ${data.cover}`);
            warnings.push(`[BOUTIQUE] ${relPath}: fichier cover introuvable: ${data.cover}`);
          } else {
            stats.covers.found++;
          }
        }

        // Category
        if (data.category && !BOUTIQUE_CATEGORIES.includes(data.category)) {
          errors.push(`[BOUTIQUE] ${relPath}: catégorie invalide "${data.category}" — valides: ${BOUTIQUE_CATEGORIES.join(', ')}`);
        }

        // Excerpt
        if (!data.excerpt || data.excerpt.trim() === '') {
          warnings.push(`[BOUTIQUE] ${relPath}: excerpt vide`);
        }

        // Cover path format
        if (data.cover && !data.cover.startsWith('/covers/')) {
          errors.push(`[BOUTIQUE] ${relPath}: cover doit commencer par /covers/ — trouvé: "${data.cover}"`);
        }

        // Markets format validation (for new format)
        if (data.markets && Array.isArray(data.markets)) {
          for (let i = 0; i < data.markets.length; i++) {
            const m = data.markets[i];
            if (!m.id) {
              errors.push(`[BOUTIQUE] ${relPath}: markets[${i}] manque le champ "id"`);
            }
          }
        }

        // Links - check format (not empty "#")
        if (data.amazon_link === '#' && data.kindle_link === '#' && !data.gumroad_link && !data.google_play_link && !data.etsy_link) {
          if (!data.markets || data.markets.length === 0 || !data.markets.some(m => m.kindle_link || m.amazon_link)) {
            warnings.push(`[BOUTIQUE] ${relPath}: aucun lien d'achat (Amazon/Kindle/Gumroad/Google Play/Etsy)`);
          }
        }

        // Amazon links format (also accept mybook.to universal book links)
        if (data.amazon_link && data.amazon_link !== '#' && !data.amazon_link.startsWith('https://www.amazon') && !data.amazon_link.startsWith('https://mybook.to/')) {
          errors.push(`[BOUTIQUE] ${relPath}: amazon_link format invalide: "${data.amazon_link}"`);
        }
        if (data.kindle_link && data.kindle_link !== '#' && data.kindle_link !== '' && !data.kindle_link.startsWith('https://www.amazon') && !data.kindle_link.startsWith('https://mybook.to/')) {
          errors.push(`[BOUTIQUE] ${relPath}: kindle_link format invalide: "${data.kindle_link}"`);
        }

        // Google Play link format
        if (data.google_play_link && !data.google_play_link.startsWith('https://play.google.com/')) {
          errors.push(`[BOUTIQUE] ${relPath}: google_play_link format invalide: "${data.google_play_link}"`);
        }

        // Gumroad link format
        if (data.gumroad_link && !data.gumroad_link.includes('gumroad.com')) {
          errors.push(`[BOUTIQUE] ${relPath}: gumroad_link format invalide: "${data.gumroad_link}"`);
        }

        // Etsy link format
        if (data.etsy_link && !data.etsy_link.includes('etsy.com')) {
          errors.push(`[BOUTIQUE] ${relPath}: etsy_link format invalide: "${data.etsy_link}"`);
        }

        // External link counts
        if (data.amazon_link && data.amazon_link !== '#') stats.external.amazon++;
        if (data.kindle_link && data.kindle_link !== '#' && data.kindle_link !== '') stats.external.amazon++;
        if (data.google_play_link) stats.external.google_play++;
        if (data.gumroad_link) stats.external.gumroad++;
        if (data.etsy_link) stats.external.etsy++;

        // Check markets array links too
        if (data.markets && Array.isArray(data.markets)) {
          for (const m of data.markets) {
            if (m.amazon_link && m.amazon_link !== '#') stats.external.amazon++;
            if (m.kindle_link && m.kindle_link !== '#') stats.external.amazon++;
            if (m.google_play_link) stats.external.google_play++;
          }
        }

      } catch (e) {
        errors.push(`[BOUTIQUE] ${relPath}: ERREUR YAML — ${e.message.split('\n')[0]}`);
      }
    }
  }
}

// ══════════════════════════════════════════════════════════════════════
// 2. ARTICLES AUDIT
// ══════════════════════════════════════════════════════════════════════
function auditArticles(dir, depth = 0) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory() && entry.name !== 'boutique') {
      auditArticles(fullPath, depth + 1);
    } else if (entry.name.endsWith('.md')) {
      stats.articles.total++;
      const relPath = fullPath.replace(contentDir + '/', '');
      const parts = relPath.split('/');
      const lang = parts[0];
      const category = parts.length >= 3 ? parts[1] : null;
      const slug = entry.name.replace('.md', '');

      stats.articles.langs[lang] = (stats.articles.langs[lang] || 0) + 1;
      existingArticles.add(`/articles/${lang}/${category}/${slug}`);

      try {
        const raw = fs.readFileSync(fullPath, 'utf-8').replace(/^﻿/, '');
        const { data, content } = matter(raw);

        // Title
        if (!data.title || data.title.trim() === '') {
          errors.push(`[ARTICLE] ${relPath}: titre manquant`);
        }

        // Description
        if (!data.description || data.description.trim() === '') {
          warnings.push(`[ARTICLE] ${relPath}: description manquante`);
        } else if (data.description.length > 160) {
          warnings.push(`[ARTICLE] ${relPath}: description trop longue (${data.description.length} chars, max 155)`);
        }

        // Category validation
        if (category && ARTICLE_CATEGORIES[lang] && !ARTICLE_CATEGORIES[lang].includes(category)) {
          warnings.push(`[ARTICLE] ${relPath}: catégorie "${category}" non standard pour ${lang} — connues: ${ARTICLE_CATEGORIES[lang].join(', ')}`);
        }

        // Cross-links: check for missing /articles/ prefix
        for (const l of KNOWN_LANGS) {
          const regex = new RegExp(`\\]\\(/${l}/(?!articles/|boutique/)`, 'g');
          const matches = content.match(regex);
          if (matches) {
            errors.push(`[ARTICLE] ${relPath}: ${matches.length} cross-link(s) sans préfixe /articles/ — ](/${l}/...)`);
          }
        }

        // Check internal links point to existing articles
        const articleLinkRegex = /\]\(\/articles\/([a-z]{2})\/([^/]+)\/([^)\s]+)\)/g;
        let match;
        while ((match = articleLinkRegex.exec(content)) !== null) {
          stats.links.internal++;
          const targetPath = `/articles/${match[1]}/${match[2]}/${match[3]}`;
          const targetFile = path.join(contentDir, match[1], match[2], `${match[3]}.md`);
          if (!fs.existsSync(targetFile)) {
            stats.links.broken++;
            stats.links.brokenList.push(`${relPath} → ${targetPath}`);
          }
        }

        // Check boutique links point to existing products
        const boutiqueLinkRegex = /\]\(\/boutique\/([a-z]{2})\/([^)\s]+)\)/g;
        while ((match = boutiqueLinkRegex.exec(content)) !== null) {
          stats.links.internal++;
          const targetFile = path.join(boutiqueDir, match[1], `${match[2]}.md`);
          if (!fs.existsSync(targetFile)) {
            stats.links.broken++;
            stats.links.brokenList.push(`${relPath} → /boutique/${match[1]}/${match[2]}`);
          }
        }

        // Check content is not too short
        const wordCount = content.trim().split(/\s+/).length;
        if (wordCount < 100) {
          warnings.push(`[ARTICLE] ${relPath}: contenu très court (${wordCount} mots)`);
        }

        // Check H1 exists in body
        if (!content.includes('# ')) {
          warnings.push(`[ARTICLE] ${relPath}: pas de H1 dans le body`);
        }

        // Date check
        if (!data.date) {
          warnings.push(`[ARTICLE] ${relPath}: date manquante`);
        }

      } catch (e) {
        errors.push(`[ARTICLE] ${relPath}: ERREUR YAML — ${e.message.split('\n')[0]}`);
      }
    }
  }
}

// ══════════════════════════════════════════════════════════════════════
// 3. STRUCTURAL CHECKS
// ══════════════════════════════════════════════════════════════════════
function auditStructure() {
  // Check for orphan cover files (covers without products)
  const coversDir = path.join(publicDir, 'covers');
  if (fs.existsSync(coversDir)) {
    const coverFiles = fs.readdirSync(coversDir);
    // Not an error, just info
    stats.covers.totalFiles = coverFiles.length;
  }

  // Check src files exist
  const criticalFiles = [
    'src/lib/boutique.js',
    'src/lib/articles.js',
    'src/lib/config.js',
    'src/app/articles/[lang]/[category]/[slug]/page.js',
    'src/app/boutique/[lang]/page.js',
    'src/app/boutique/[lang]/[slug]/page.js',
  ];
  for (const f of criticalFiles) {
    if (!fs.existsSync(path.join(process.cwd(), f))) {
      errors.push(`[STRUCTURE] Fichier critique manquant: ${f}`);
    }
  }
}

// ══════════════════════════════════════════════════════════════════════
// RUN AUDIT
// ══════════════════════════════════════════════════════════════════════
console.log('\n🔍 AUDIT COMPLET SDP — Démarrage...\n');

auditBoutique();
auditArticles(contentDir);
auditStructure();

// ══════════════════════════════════════════════════════════════════════
// REPORT
// ══════════════════════════════════════════════════════════════════════
console.log('═══════════════════════════════════════════════════════');
console.log('  📊 STATISTIQUES GLOBALES');
console.log('═══════════════════════════════════════════════════════');
console.log(`  Produits boutique : ${stats.boutique.total}`);
const bLangs = Object.entries(stats.boutique.langs).sort((a,b) => b[1]-a[1]);
bLangs.forEach(([l, c]) => console.log(`    ${l}: ${c}`));
console.log(`  Articles : ${stats.articles.total}`);
const aLangs = Object.entries(stats.articles.langs).sort((a,b) => b[1]-a[1]);
aLangs.forEach(([l, c]) => console.log(`    ${l}: ${c}`));
console.log(`  Couvertures : ${stats.covers.found} trouvées / ${stats.covers.missing} manquantes`);
if (stats.covers.totalFiles) console.log(`    Fichiers dans /covers/: ${stats.covers.totalFiles}`);
console.log(`  Liens internes vérifiés : ${stats.links.internal}`);
console.log(`    Cassés : ${stats.links.broken}`);
console.log(`  Liens externes :`);
console.log(`    Amazon/Kindle : ${stats.external.amazon}`);
console.log(`    Google Play : ${stats.external.google_play}`);
console.log(`    Gumroad : ${stats.external.gumroad}`);
console.log(`    Etsy : ${stats.external.etsy}`);

if (stats.links.brokenList.length > 0) {
  console.log('\n═══════════════════════════════════════════════════════');
  console.log('  🔗 LIENS INTERNES CASSÉS');
  console.log('═══════════════════════════════════════════════════════');
  stats.links.brokenList.forEach(l => console.log(`  ${l}`));
}

if (stats.covers.missingList.length > 0) {
  console.log('\n═══════════════════════════════════════════════════════');
  console.log('  🖼️  COUVERTURES MANQUANTES');
  console.log('═══════════════════════════════════════════════════════');
  stats.covers.missingList.forEach(c => console.log(`  ${c}`));
}

if (warnings.length > 0) {
  console.log('\n═══════════════════════════════════════════════════════');
  console.log(`  ⚠️  ${warnings.length} AVERTISSEMENT(S)`);
  console.log('═══════════════════════════════════════════════════════');
  warnings.forEach(w => console.log(`  ${w}`));
}

if (errors.length > 0) {
  console.log('\n═══════════════════════════════════════════════════════');
  console.log(`  ❌ ${errors.length} ERREUR(S)`);
  console.log('═══════════════════════════════════════════════════════');
  errors.forEach(e => console.log(`  ${e}`));
  console.log(`\n  ${errors.length} erreur(s) à corriger.\n`);
  process.exit(1);
} else {
  console.log('\n═══════════════════════════════════════════════════════');
  console.log('  ✅ ZÉRO ERREUR — Site 100% valide');
  console.log('═══════════════════════════════════════════════════════\n');
}
