'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { languages, navigation } from '../lib/config';

// Detect current language from URL path
function detectLang(pathname) {
  // Match /articles/{lang}/... or /boutique/{lang}/...
  const match = pathname.match(/^\/(articles|boutique)\/([a-z]{2})\b/);
  if (match && languages[match[2]]) return match[2];
  // Match /quiz paths — no language in URL, default to path-based detection
  return 'fr'; // Default to French for pages without language in URL
}

function t(key, lang) {
  const entry = navigation[key];
  if (!entry) return key;
  return entry[lang] || entry['en'] || entry['fr'] || key;
}

export default function Header() {
  const pathname = usePathname();
  const lang = detectLang(pathname);
  const langEntries = Object.entries(languages);

  return (
    <header className="site-header">
      <div className="header-main">
        <Link href="/" className="logo">
          <span className="logo-icon">⚡</span>
          <span>Solutions Directes Pro</span>
        </Link>

        <nav className="nav-main">
          <Link href="/">{t('home', lang)}</Link>
          <Link href="/a-propos">{t('about', lang)}</Link>
          <Link href="/domaines">{t('domains', lang)}</Link>
          <Link href="/ressources">{t('resources', lang)}</Link>

          {/* Articles dropdown */}
          <div className="nav-dropdown">
            <span className="nav-dropdown-trigger">{t('articles', lang)}</span>
            <div className="nav-dropdown-menu">
              {langEntries.map(([code, langObj]) => (
                <Link key={code} href={`/articles/${code}`}>
                  {langObj.flag} {langObj.articlesLabel}
                </Link>
              ))}
            </div>
          </div>

          {/* Boutique dropdown */}
          <div className="nav-dropdown">
            <span className="nav-dropdown-trigger">{t('boutique', lang)}</span>
            <div className="nav-dropdown-menu">
              {langEntries.map(([code, langObj]) => (
                <Link key={code} href={`/boutique/${code}`}>
                  {langObj.flag} {langObj.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Quiz dropdown */}
          <div className="nav-dropdown">
            <span className="nav-dropdown-trigger nav-quiz-link">{t('quiz', lang)}</span>
            <div className="nav-dropdown-menu">
              <Link href="/quiz/book-match">📚 Book Match</Link>
              <Link href="/quiz/manipulation-test">🧠 Manipulation Test</Link>
            </div>
          </div>

          <Link href="/blogs">{t('blogs', lang)}</Link>
        </nav>
      </div>

      {/* Language bar */}
      <div className="lang-bar">
        <div className="lang-bar-inner">
          {langEntries.map(([code, langObj]) => (
            <Link key={code} href={`/articles/${code}`} className="lang-pill">
              {langObj.flag} {langObj.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
