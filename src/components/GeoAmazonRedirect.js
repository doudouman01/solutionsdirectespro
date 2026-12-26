'use client';

// ============================================================
// GeoAmazonRedirect — Réécriture dynamique des liens Amazon
// ============================================================
// Composant global (inséré dans layout.js) qui :
// 1. Lit le cookie "visitor-country" (injecté par le middleware)
// 2. Trouve tous les liens Amazon sur la page
// 3. Réécrit chaque lien vers le marketplace Amazon local du visiteur
//    avec le bon tag Associates
//
// Fonctionne avec les pages SSG : le HTML statique contient les liens
// d'origine, et ce script les remplace côté client au premier render.
// Si le cookie n'existe pas (premier visit, bot, etc.), les liens
// d'origine restent inchangés.
// ============================================================

import { useEffect } from 'react';
import { countryToAmazon, defaultAmazon, extractASIN } from '../lib/amazonAffiliates';

function getCookie(name) {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return match ? decodeURIComponent(match[1]) : null;
}

export default function GeoAmazonRedirect() {
  useEffect(() => {
    const country = getCookie('visitor-country');
    if (!country) return;

    const config = countryToAmazon[country] || defaultAmazon;

    // Trouver tous les liens Amazon sur la page
    const links = document.querySelectorAll('a[href*="amazon."]');

    links.forEach((link) => {
      const href = link.getAttribute('href');
      if (!href) return;

      try {
        const url = new URL(href);
        const host = url.hostname.replace('www.', '');

        // Ne traiter que les liens Amazon
        if (!host.startsWith('amazon.')) return;

        // Si le lien pointe déjà vers le bon store, juste vérifier le tag
        if (host === config.domain) {
          url.searchParams.set('tag', config.tag);
          link.setAttribute('href', url.toString());
          return;
        }

        // Extraire l'ASIN et reconstruire pour le store local
        const asin = extractASIN(href);
        if (!asin) return; // pas un lien produit, on ne touche pas

        const newUrl = new URL(`https://www.${config.domain}/dp/${asin}`);
        newUrl.searchParams.set('tag', config.tag);
        link.setAttribute('href', newUrl.toString());
      } catch {
        // URL invalide, on skip
      }
    });
  }, []);

  // Ce composant ne rend rien visuellement
  return null;
}
