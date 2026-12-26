// ============================================================
// Amazon Affiliates — Géo-détection centralisée
// ============================================================
// Mapping pays (ISO 3166-1 alpha-2) → marketplace Amazon + tag affilié
// Utilisé par GeoAmazonRedirect.js pour rediriger les visiteurs
// vers leur Amazon local avec le bon tag Associates.
//
// 14 comptes Associates actifs + redirections régionales
// ============================================================

export const countryToAmazon = {
  // ── Comptes Associates actifs (14 pays) ──
  US: { domain: 'amazon.com',    tag: 'mypagematch20-20' },
  CA: { domain: 'amazon.ca',     tag: 'mypagematch-20' },
  FR: { domain: 'amazon.fr',     tag: 'mypagematch-21' },
  GB: { domain: 'amazon.co.uk',  tag: 'mypagematch00-21' },
  DE: { domain: 'amazon.de',     tag: 'mypagematch04-21' },
  ES: { domain: 'amazon.es',     tag: 'mypagematches-21' },
  IT: { domain: 'amazon.it',     tag: 'mypagematchit-21' },
  NL: { domain: 'amazon.nl',     tag: 'mypagematchnl-21' },
  SE: { domain: 'amazon.se',     tag: 'mypagematchse-21' },
  PL: { domain: 'amazon.pl',     tag: 'mypagematchpl-21' },
  AU: { domain: 'amazon.com.au', tag: 'mypagematchau-22' },
  SG: { domain: 'amazon.sg',     tag: 'mypagematchsg-22' },
  BE: { domain: 'amazon.com.be', tag: 'mypagematchbe-21' },
  JP: { domain: 'amazon.co.jp',  tag: 'mypagematchjp-22' },

  // ── Europe — redirections régionales ──
  IE: { domain: 'amazon.co.uk',  tag: 'mypagematch00-21' },  // Irlande → UK
  AT: { domain: 'amazon.de',     tag: 'mypagematch04-21' },  // Autriche → Allemagne
  CH: { domain: 'amazon.de',     tag: 'mypagematch04-21' },  // Suisse → Allemagne
  PT: { domain: 'amazon.es',     tag: 'mypagematches-21' },  // Portugal → Espagne
  LU: { domain: 'amazon.fr',     tag: 'mypagematch-21' },    // Luxembourg → France
  MC: { domain: 'amazon.fr',     tag: 'mypagematch-21' },    // Monaco → France
  FI: { domain: 'amazon.se',     tag: 'mypagematchse-21' },  // Finlande → Suède
  DK: { domain: 'amazon.de',     tag: 'mypagematch04-21' },  // Danemark → Allemagne
  NO: { domain: 'amazon.se',     tag: 'mypagematchse-21' },  // Norvège → Suède
  CZ: { domain: 'amazon.de',     tag: 'mypagematch04-21' },  // Rép. tchèque → Allemagne
  RO: { domain: 'amazon.de',     tag: 'mypagematch04-21' },  // Roumanie → Allemagne
  HU: { domain: 'amazon.de',     tag: 'mypagematch04-21' },  // Hongrie → Allemagne
  GR: { domain: 'amazon.de',     tag: 'mypagematch04-21' },  // Grèce → Allemagne
  HR: { domain: 'amazon.de',     tag: 'mypagematch04-21' },  // Croatie → Allemagne
  SK: { domain: 'amazon.de',     tag: 'mypagematch04-21' },  // Slovaquie → Allemagne
  SI: { domain: 'amazon.de',     tag: 'mypagematch04-21' },  // Slovénie → Allemagne
  BG: { domain: 'amazon.de',     tag: 'mypagematch04-21' },  // Bulgarie → Allemagne
  IS: { domain: 'amazon.co.uk',  tag: 'mypagematch00-21' },  // Islande → UK
  EE: { domain: 'amazon.de',     tag: 'mypagematch04-21' },  // Estonie → Allemagne
  LV: { domain: 'amazon.de',     tag: 'mypagematch04-21' },  // Lettonie → Allemagne
  LT: { domain: 'amazon.de',     tag: 'mypagematch04-21' },  // Lituanie → Allemagne

  // ── Océanie ──
  NZ: { domain: 'amazon.com.au', tag: 'mypagematchau-22' },  // Nouvelle-Zélande → Australie

  // ── Amérique latine → US (pas de compte local) ──
  MX: { domain: 'amazon.com',    tag: 'mypagematch20-20' },
  BR: { domain: 'amazon.com',    tag: 'mypagematch20-20' },
  AR: { domain: 'amazon.com',    tag: 'mypagematch20-20' },
  CO: { domain: 'amazon.com',    tag: 'mypagematch20-20' },
  CL: { domain: 'amazon.com',    tag: 'mypagematch20-20' },
  PE: { domain: 'amazon.com',    tag: 'mypagematch20-20' },

  // ── Asie du Sud-Est → Singapour ──
  MY: { domain: 'amazon.sg',     tag: 'mypagematchsg-22' },  // Malaisie → Singapour
  TH: { domain: 'amazon.sg',     tag: 'mypagematchsg-22' },  // Thaïlande → Singapour
  PH: { domain: 'amazon.sg',     tag: 'mypagematchsg-22' },  // Philippines → Singapour
  VN: { domain: 'amazon.sg',     tag: 'mypagematchsg-22' },  // Vietnam → Singapour
  ID: { domain: 'amazon.sg',     tag: 'mypagematchsg-22' },  // Indonésie → Singapour

  // ── Asie — autres ──
  IN: { domain: 'amazon.com',    tag: 'mypagematch20-20' },  // Inde → US (pas de compte IN)
  KR: { domain: 'amazon.co.jp',  tag: 'mypagematchjp-22' },  // Corée du Sud → Japon
  TW: { domain: 'amazon.co.jp',  tag: 'mypagematchjp-22' },  // Taïwan → Japon
  HK: { domain: 'amazon.sg',     tag: 'mypagematchsg-22' },  // Hong Kong → Singapour

  // ── Moyen-Orient / Afrique → US ──
  AE: { domain: 'amazon.com',    tag: 'mypagematch20-20' },
  SA: { domain: 'amazon.com',    tag: 'mypagematch20-20' },
  EG: { domain: 'amazon.com',    tag: 'mypagematch20-20' },
  ZA: { domain: 'amazon.com',    tag: 'mypagematch20-20' },
  TR: { domain: 'amazon.de',     tag: 'mypagematch04-21' },  // Turquie → Allemagne
};

// Fallback pour les pays non listés → Amazon US
export const defaultAmazon = { domain: 'amazon.com', tag: 'mypagematch20-20' };

/**
 * Extrait l'ASIN d'une URL Amazon
 * Supporte : /dp/ASIN, /gp/product/ASIN, /product/ASIN
 */
export function extractASIN(url) {
  const match = url.match(/\/(?:dp|gp\/product|product)\/([A-Z0-9]{10})/i);
  return match ? match[1] : null;
}

/**
 * Construit l'URL Amazon localisée pour un visiteur
 * @param {string} originalUrl - URL Amazon originale (ex: https://www.amazon.com/dp/B0HJ86J1YN)
 * @param {string} countryCode - Code pays ISO du visiteur (ex: "FR", "DE")
 * @returns {string} URL redirigée avec le bon domaine et tag
 */
export function buildLocalizedAmazonUrl(originalUrl, countryCode) {
  if (!originalUrl || originalUrl === '#') return originalUrl;

  const asin = extractASIN(originalUrl);
  if (!asin) return originalUrl; // pas un lien produit Amazon, on ne touche pas

  const config = countryToAmazon[countryCode] || defaultAmazon;
  const newUrl = new URL(`https://www.${config.domain}/dp/${asin}`);
  newUrl.searchParams.set('tag', config.tag);
  return newUrl.toString();
}
