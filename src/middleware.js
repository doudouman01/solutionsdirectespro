import { NextResponse } from 'next/server';

// ============================================================
// MIDDLEWARE — Solutions Directes Pro
// ============================================================
// 1. Redirige le .vercel.app vers le domaine principal (301)
// 2. Renvoie 410 (Gone) pour toutes les anciennes URLs mortes
// ============================================================

// Liste complète des anciennes URLs flat (ancien site)
const GONE_SLUGS = new Set([
  // --- ANCIENNES PAGES ARTICLES (flat URLs) ---
  // Français
  'dompter-la-colere',
  'jeunes-mamans-fr',
  'addictions-et-dependances-fr',
  'remedes-naturels-du-quotidien',
  'mini-collections-emotionnelles',
  'lepuisement-invisible',
  'reprogrammer-son-esprit-guide-scientifique-fr',
  'sante-bien-etre-francais',
  'romans-litterature-francais',
  'e-books-francais',
  'medecine-naturelle-fr',
  'addiction-au-sucre-cerveau-fr',
  'boissons-de-noel-sans-stress',
  'boissons-de-noel-de-derniere-minute',
  'arreter-sans-volonte',
  'chutes-chez-les-seniors',
  'respiration-abdominale-calmer-systeme-nerveux',
  'inflammation-silencieuse',
  'seniors-60-ans',
  'developpement-personnel',
  'surcharge-mentale',
  'fatigue-mentale-femme-que-faire',
  'articles-fr',
  'solutions-concretes-domaines',
  'articles-internationaux',
  'solutions-quotidiennes-a-propos',
  'entrepreneuriat',
  'resources-ebooks-articles',

  // Anglais
  'why-you-feel-unsteady-after-60',
  'abdominal-breathing',
  'overloaded',
  'essential-everyday-natural-remedies-en',
  'first-time-single-mother-en',
  'preventing-falls-after-60',
  'english-articles-en',
  'functional-exhaustion',
  'chronic-exhaustion',
  'insulin-resistance-metabolic-fatigue-glp-1',
  'first-time-mom-at-35',
  'natural-medicine-en',
  'why-you-feel-mentally-exhausted-all-the-time',
  'personal-development-english',
  'young-mothers-an',
  'seniors-60-english-usa-canada-uk-australia',
  'digital-product-business-and-global-ecommerce',
  'guide-to-payhip',
  'articles-and-guides-multilingues',

  // Allemand
  'nervensystem-beruhigen',
  'erschopft-ohne-diagnose',
  'erschopfung-ohne-diagnose',
  'deutsche-gesundheit-and-wohlbefinden',
  'deutsche-literatur-and-romane',
  'deutsche-artikel',
  'naturheilkunde-de',
  'personlichkeitsentwicklung-deutsch',
  'gesunde-gewohnheiten-statt-sucht-de',
  'unverzichtbare-naturliche-heilmittel-20252026-de',
  'sturze-im-alter-vermeiden',
  'wut-kontrollieren',
  'finanzen',
  'senioren-60-deutschland-schweiz-belgien-osterreich-niederlande',
  'raus-aus-der-mentalen-uberlastung',
  'warum-kann-ich-nicht-abschalten',
  'sucht-und-abhaengigkeit',

  // Espagnol
  'por-que-pierdes-el-equilibrio-despues-de-los-60',
  'salud-bienestar-espanol',
  'novelas-literatura-espanol',
  'articulos-es',
  'prevenir-caidas-despues-de-los-60',
  'remedios-naturales-efectivos-es',
  'respiracion-abdominal',
  'ebooks-en-espanol',
  'ansiedad-cansancio-y-niebla-mental',
  'por-que-estoy-cansada-si-no-hago-nada',

  // Portugais
  'por-que-voce-comeca-a-perder-o-equilibrio-depois-dos-60-anos',
  'cansaco-feminino-depois-dos-40',
  'romances-e-literatura-portugues',
  'burnout-no-trabalho',
  'por-que-estou-cansada-mentalmente-o-tempo-todo',
  'desenvolvimento-pessoal-portugues',
  '60-ativo-and-saudavel-portugues',
  'saude-e-bem-estar-portugues',
  'prevencao-de-quedas-apos-os-60',
  'respiracao-abdominal',
  'por-que-estou-sempre-cansado',

  // Italien
  'prevenire-le-cadute-dopo-i-60-anni',
  'articoli-in-italiano',
  'over-60-italiano',
  'salute-e-benessere-it',
  'ebook-letteratura-italiana',
  'respirazione-addominale',
  'la-grande-illusione-mediterranea',
  'perche-inizi-a-perdere-equilibrio-dopo-i-60-anni',

  // Néerlandais
  'waarom-ben-ik-altijd-moe',
  'gezondheid-and-welzijn-nederlands',
  'literatuur-and-romans-nederlands',
  'senioren-60-nederlands-nederland-belgie',
  'nederlandse-e-books',
  'praktische-nederlandse-artikelen-and-gidsen',
  'vallen-voorkomen-na-je-60e',
  'waarom-ben-ik-altijd-moe-zelfs-na-8-uur-slaap',
  'mentale-vermoeidheid',
  'hoe-darmflora-herstellen-natuurlijk',

  // Suédois
  'halsa-och-valbefinnande-se',
  'personlig-utveckling-bocker-svenska',
  'litteratur-och-romaner-svenska',
  'svenska-e-bocker-suedois',
  'seniorer-60-sverige',

  // Suédois
  'halsa-och-valbefinnande-se',
  'personlig-utveckling-bocker-svenska',
  'litteratur-och-romaner-svenska',
  'svenska-e-bocker-suedois',
  'seniorer-60-sverige',
  'endometrios-klimakteriet-och-kvinnors-halsa',
  'ondun-i-kvid',
  'varfor-okar-ensamheten-i-sverige',
  'den-metabola-klockan',
  'metoden-for-bukandning',

  // Danois
  'personlig-udvikling-dansk',
  'abdominal-vejrtraekning',
  'forebyg-fald-efter-60',
  'naturlig-forstehjaelp-derhjemme',
  'seniorer-60-danmark',
  'sundhed-og-velvaere-dk',
  'viden-og-guides-pa-dansk',

  // Polonais
  'polskie-powiesci-polski',
  'polskie-e-booki',
  'seniorzy-60-polski',
  'oddychanie-przeponowe',
  'rozwoj-osobisty',
  'zdrowie-i-dobrostan',

  // Finnois
  'talous-suomi',

  // Tchèque
  'finance-a-nezavislost-cestina-cz',
  'e-knihy-v-cestine',
  'zdravi-a-pohoda-cz',
  'prevence-padu-po-60-roce',

  // Roumain
  'seniori-60-romania',
  'cheltuieli-medicale-in-romania-cnas-2026',
  'prevenirea-caderilor-dupa-60-de-ani',
  'respiratia-abdominala',
  'sanatate-si-bunastare-ro',

  // Indonésien
  'kesehatan-dan-kesejahteraan-id',
  'menenangkan-sistem-saraf-secara-alami',
  'sastra-dan-novel-indonesia',
  'lansia-60-indonesia',
  'pengembangan-diri-indonesia',
  'mencegah-jatuh-setelah-usia-60-tahun',
  'bangsa-yang-diprogram-kecanduan-gula',
  'artikel-id',

  // Vietnamien
  'phong-ngua-te-nga-cho-nguoi-cao-tuoi',
  'sach-djien-tu-tieng-viet',
  'van-hoc-and-tieu-thuyet-tieng-viet',
  'phat-trien-ca-nhan-vietnam',
  'suc-khoe-va-hanh-phuc-viet',
  'nguoi-cao-tuoi-60-viet',
  'bai-viet-bang-tieng-viet',
  'kiet-suc-trong-xa-hoi-viet-nam',

  // Malais
  'ebook-bahasa-melayu',
  'kesihatan-dan-kesejahteraan-ms',
  '60-bahasa-melayu',
  'sastera-dan-novel-melayu-',

  // Grec
  'oikonomika-ebooks-ellhnika',
  'ugeia-kai-euexia-ellinika',
  'anw-twn-60-ellinika',
  'ar8ra-sta-ellhnika',

  // --- URLs CASSÉES (domaine collé dans le slug) ---
  'httpssolutionsdirectesprocomdesarrollo-personal-espanol',
  'httpssolutionsdirectesprocompersoonlijke-ontwikkeling-nederlands',
  'httpssolutionsdirectesprocomsviluppo-personale-italiano',
  'httpssolutionsdirectesprocomhealth-wellness-en',
  'httpssolutionsdirectesprocom60-mayores-activos-salud-espanol',
  'httpssolutionsdirectesprocomrozwoj-osobisty-polski',
  'solutions-quotidiennes',

  // --- Ajouts GSC 2026-11-28 (URLs en 404 non couvertes) ---
  // Suédois
  'klimakteriet',
  'tappa-balansen-efter-60',
  'varfor-ar-jag-alltid-trott',
  'varfor-ar-jag-alltid-trott-och-har-angest',
  // Finnois
  'miksi-suomalaiset-juovat-liikaa',
  'talous-stressi-suomi',
  'terveys-ja-hyvinvointi',
  'taloudellinen-selviytyminen',
  'miksi-tunnet-olosi-epavarmaksi-kavellessa-60-iassa',
  // Islandais
  'romon-og-skaldsogur-a-islandi',
  'heilsa-and-vellidan',
  'rafbaekur-a-islandi',
  'hvernig-a-ad-endurheimta-jafnvaegid-eftir-sextugt',
  'fyrir-eldri-borgara-60',
  'greinar-a-islensku',
  'forvorn-gegn-falli-eftir-60-ara',
  // Grec
  'dyskolia-sto-perpathma-meta-thn-hlikia-twn-60-etwn',
  // Tchèque
  'prakticke-clanky-a-pruvodce-v-cestine',
  // Malais
  'kenapa-anda-mula-hilang-keseimbangan-selepas-60',
  // Anglais
  'literature-and-novels',
  'deutsche-ebooks',

  // --- Ajouts GSC 2026-12-21 (URLs en 404 / explorée non indexée) ---
  // Danois
  'e-boger-dansk',
  'litteratur-og-romaner',
  'darlig-balance-efter-60',
  'hvorfor-kan-jeg-ikke-slappe-af-i-hovedet',
  // Néerlandais
  'altijd-moe',
  // Anglais
  'the-hidden-sugar-energy-trap',
  'why-most-people-lose-strength-after-60',
  // Suédois
  'praktiska-artiklar-and-guider-pa-svenska',
  'forebygga-fall-efter-60-ar',
  'privatokonomi',
  // Malais
  'artikel-bahasa-melayu-praktikal',
  'kenapa-anda-mulai-tidak-stabil-saat-berjalan-setelah-usia-60',
  'perangkap-tenaga-gula-yang-tersembunyi',
  'why-malaysians-are-always-tired',
  // Français
  'gerer-son-budget',
  'pourquoi-vous-perdez-lequilibre',
  // Portugais
  'artigos-praticos-em-portugues-and-guias-uteis',
  'por-que-estou-sempre-cansado-',
  // Polonais
  'praktyczne-artykuly-i-poradniki-po-polsku',
  'dlaczego-jestem-ciagle-zmeczony-mimo-snu',
  'dlaczego-jestem-ciagle-zmeczony',
  // Allemand
  'warum-sie-ihr-gleichgewicht-verlieren',
  // Indonésien
  // Roumain
  'cum-sa-obtii-tratament-medical-in-romania',
  'sistemul-de-sanatate-din-romania',
  // Finnois
  'suomen-e-kirjat',
  'ekirjat-senioreille-60',
  'elinkustannukset-suomi',
  'artikkelit-suomi',
]);

export function middleware(request) {
  const { pathname, hostname } = request.nextUrl;

  // ─── 1. Redirection .vercel.app → domaine principal ───
  // Production uniquement : les Previews (*.vercel.app) restent consultables pour la validation.
  // L'alias de production est toujours redirigé (aussi après un « Promote to Production » d'une Preview).
  if (hostname === 'solutionsdirectespro.vercel.app' ||
      (hostname.endsWith('.vercel.app') && process.env.VERCEL_ENV === 'production')) {
    const url = new URL(pathname, 'https://solutionsdirectespro.com');
    url.search = request.nextUrl.search;
    return NextResponse.redirect(url, 301);
  }

  // ─── 2. Redirections pour anciennes pages utilitaires ───
  const utilRedirects = {
    '/confidentialite': '/privacy-policy',
    '/mentions-legales': '/privacy-policy',
    '/contact': '/',
    '/blogs': '/',
  };
  if (utilRedirects[pathname]) {
    const url = request.nextUrl.clone();
    url.pathname = utilRedirects[pathname];
    return NextResponse.redirect(url, 301);
  }

  // ─── 2b. Redirections catégories articles mal indexées (GSC déc. 2026) ───
  // ID: Google a indexé /entertainment/ au lieu de /hiburan/
  // PL: /literatura/ au lieu de /rozrywka/
  // FR: /employment/ au lieu de /emploi/
  // EN: quelques articles dans la mauvaise catégorie
  const articleRedirects = {
    // ID entertainment → hiburan
    '/articles/id/entertainment/id-cerita-horor-kos-kosan-indonesia': '/articles/id/hiburan/id-cerita-horor-kos-kosan-indonesia',
    '/articles/id/entertainment/novel-supernatural-terbaik-2026': '/articles/id/hiburan/novel-supernatural-terbaik-2026',
    '/articles/id/entertainment/cerita-seram-melayu-novel-misteri-supernatural': '/articles/id/hiburan/cerita-seram-melayu-novel-misteri-supernatural',
    '/articles/id/entertainment/legenda-urban-indonesia-paling-seram-2026': '/articles/id/hiburan/legenda-urban-indonesia-paling-seram-2026',
    '/articles/id/entertainment/novel-romance-supernatural-indonesia-terbaik': '/articles/id/hiburan/novel-romance-supernatural-indonesia-terbaik',
    '/articles/id/entertainment/novel-horor-indonesia-terbaik-wajib-baca-2026': '/articles/id/hiburan/novel-horor-indonesia-terbaik-wajib-baca-2026',
    // PL literatura → rozrywka
    '/articles/pl/literatura/najlepsze-dark-romance-fantasy-2026': '/articles/pl/rozrywka/najlepsze-dark-romance-fantasy-2026',
    // FR employment → emploi
    '/articles/fr/employment/fr-prompts-chatgpt-agents-immobiliers': '/articles/fr/emploi/fr-prompts-chatgpt-agents-immobiliers',
    // EN relationships ↔ entertainment (fichiers dans la mauvaise catégorie GSC)
    '/articles/en/relationships/en-family-grief-guide': '/articles/en/relationships/en-family-grief-guide-v2',
    '/articles/en/entertainment/signature-christmas-drinks-recipes-2026': '/articles/en/relationships/signature-christmas-drinks-recipes-2026',
    '/articles/en/relationships/best-baltimore-crime-thrillers-detective-fiction': '/articles/en/entertainment/best-baltimore-crime-thrillers-detective-fiction',
  };
  if (articleRedirects[pathname]) {
    const url = request.nextUrl.clone();
    url.pathname = articleRedirects[pathname];
    return NextResponse.redirect(url, 301);
  }

  // ─── 3. Catch broken [catégorie]/ pattern ───
  if (pathname.includes('[') || pathname.includes('%5B')) {
    return NextResponse.redirect(new URL('/', request.url), 301);
  }

  // ─── 4. Retourner 410 Gone pour les anciennes URLs ───
  const slug = pathname.startsWith('/') ? pathname.slice(1) : pathname;

  if (slug && GONE_SLUGS.has(slug)) {
    return new NextResponse(
      `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="robots" content="noindex">
  <title>Page supprimée</title>
</head>
<body>
  <h1>410 — Cette page n'existe plus</h1>
  <p>Le contenu a été déplacé. <a href="/">Retour à l'accueil</a></p>
</body>
</html>`,
      {
        status: 410,
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      }
    );
  }

  // ─── 5. Géo-détection : injecter le pays du visiteur via cookie ───
  const response = NextResponse.next();
  const country = request.headers.get('x-vercel-ip-country') || '';
  if (country) {
    response.cookies.set('visitor-country', country, {
      httpOnly: false,   // doit être lisible par le JS client
      secure: true,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30,  // 30 jours
      path: '/',
    });
  }
  return response;
}

// Ne pas intercepter les fichiers statiques, images, API, etc.
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|covers|images|api|robots.txt|sitemap.xml).*)',
  ],
};
