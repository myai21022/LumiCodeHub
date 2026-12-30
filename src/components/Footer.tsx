import { ArrowUpRight, Sparkles } from 'lucide-react';
import { GAME_ORDER, GAMES } from '../config/games';
import { t } from '../data/i18n';
import { getOverallApiStatus } from '../utils/apiStatus';
import { formatDateShort } from '../utils/date';
import type { CodesDataset, GameFilter, Locale } from '../types';

const CURRENT_YEAR = new Date().getFullYear();
const SISTER_SITE_URL = 'https://hoyocodehub.flareup.cc.cd/#/home';
const GITHUB_REPO_URL = 'https://github.com/myai21022/LumiCodeHub';

interface FooterProps {
  locale: Locale;
  dataset: CodesDataset | null;
  onNavigateHome: (sectionId?: string) => void;
  onSelectGameCodes: (game: GameFilter) => void;
  onOpenQuests: () => void;
  onOpenGuide: () => void;
  onOpenBackup: () => void;
}

export function Footer({
  locale,
  dataset,
  onNavigateHome,
  onSelectGameCodes,
  onOpenQuests,
  onOpenGuide,
  onOpenBackup,
}: FooterProps) {
  const overall = getOverallApiStatus(dataset);
  const year = CURRENT_YEAR;

  const statusText =
    overall === 'ok'
      ? t(locale, 'apiStatusOk')
      : overall === 'partial'
        ? t(locale, 'apiStatusPartial')
        : overall === 'seed'
          ? t(locale, 'apiStatusSeed')
          : t(locale, 'apiStatusUnavailable');

  return (
    <footer id="site-footer" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand, Sync Status & Sister Site */}
          <div className="footer-brand-col">
            <button
              id="footer-brand-home"
              type="button"
              className="footer-brand"
              onClick={() => onNavigateHome()}
            >
              <span className="brand-mark brand-mark--sm" aria-hidden="true">
                <Sparkles size={15} strokeWidth={2.2} />
              </span>
              <span className="footer-brand__title">{t(locale, 'brandTitle')}</span>
            </button>
            <p className="footer-brand__desc">{t(locale, 'brandSubtitle')}</p>
            <button
              id="footer-sync-status"
              type="button"
              className={`footer-status-pill footer-status-pill--${overall}`}
              onClick={() => onNavigateHome('home-api')}
            >
              <span className="status-dot" aria-hidden="true" />
              <span>
                {t(locale, 'footerSyncStatusLabel')}: {statusText}
              </span>
            </button>
            {dataset?.updatedAt && (
              <span className="footer-sync-time">
                {t(locale, 'lastUpdated')} {formatDateShort(dataset.updatedAt, locale)}
              </span>
            )}
            <a
              id="footer-sister-site-link"
              href={SISTER_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-sister-card"
            >
              <span className="footer-sister-card__title">
                <span>{t(locale, 'sisterSiteLabel')}</span>
                <ArrowUpRight size={13} strokeWidth={2.3} aria-hidden="true" />
              </span>
              <span className="footer-sister-card__desc">{t(locale, 'sisterSiteDesc')}</span>
            </a>
          </div>

          {/* Column 2: 12 Games Directory (2-column compact sub-grid) */}
          <div className="footer-col footer-col--games">
            <h3 className="footer-col__title">{t(locale, 'footerColGames')}</h3>
            <ul className="footer-links footer-links--two-col">
              <li>
                <button
                  type="button"
                  className="footer-link"
                  onClick={() => onSelectGameCodes('all')}
                >
                  {t(locale, 'footerAllGames')}
                </button>
              </li>
              {GAME_ORDER.map((gameId) => (
                <li key={gameId}>
                  <button
                    type="button"
                    className="footer-link"
                    onClick={() => onSelectGameCodes(gameId)}
                    title={GAMES[gameId].name[locale]}
                  >
                    {GAMES[gameId].shortName[locale]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: 12 Official Redemption Portals */}
          <div className="footer-col footer-col--portals">
            <h3 className="footer-col__title">{t(locale, 'footerColPortals')}</h3>
            <ul className="footer-links footer-links--two-col">
              {GAME_ORDER.map((gameId) => (
                <li key={gameId}>
                  <a
                    href={GAMES[gameId].portalUrl(locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link footer-link--external"
                    title={GAMES[gameId].name[locale]}
                  >
                    <span>{GAMES[gameId].shortName[locale]}</span>
                    <ArrowUpRight size={13} strokeWidth={2.2} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Site Tools & Repository */}
          <div className="footer-col">
            <h3 className="footer-col__title">{t(locale, 'footerColTools')}</h3>
            <ul className="footer-links">
              <li>
                <button type="button" className="footer-link" onClick={() => onNavigateHome()}>
                  {t(locale, 'footerHomeLink')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link"
                  onClick={() => onSelectGameCodes('all')}
                >
                  {t(locale, 'footerCodesLink')}
                </button>
              </li>
              <li>
                <button type="button" className="footer-link" onClick={onOpenQuests}>
                  {t(locale, 'footerQuestsLink')}
                </button>
              </li>
              <li>
                <button type="button" className="footer-link" onClick={onOpenGuide}>
                  {t(locale, 'guideBtn')}
                </button>
              </li>
              <li>
                <button type="button" className="footer-link" onClick={onOpenBackup}>
                  {t(locale, 'backupBtn')}
                </button>
              </li>
              <li>
                <a
                  id="footer-github-link"
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link footer-link--external"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={13} strokeWidth={2.2} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t(locale, 'footerCopyright', { year })}</span>
          <span>{t(locale, 'footerSyncHint')}</span>
        </div>
      </div>
    </footer>
  );
}
