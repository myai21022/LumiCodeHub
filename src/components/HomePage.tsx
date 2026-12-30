import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  DatabaseBackup,
  GitBranch,
  Lock,
  RefreshCw,
  Scale,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Ticket,
} from 'lucide-react';
import { GAME_ORDER, GAMES } from '../config/games';
import { HOME_SLIDE_IDS } from '../config/home';
import { EASE_APPLE, SPRING_FLUID, SPRING_SNAPPY } from '../config/motion';
import { t } from '../data/i18n';
import { getOverallApiStatus, getQuestsApiStatus } from '../utils/apiStatus';
import { formatDateShort } from '../utils/date';
import { AnimatedNumber } from './AnimatedNumber';
import { DiscordIcon } from './ActiveQuestBanner';
import { Footer } from './Footer';
import { HeroBentoDashboard } from './HeroBentoDashboard';
import { HeroAmbientIcons, HeroIconMarquee } from './HeroIconShowcase';
import type {
  CodesDataset,
  CompletedQuestsMap,
  DiscordQuestEntry,
  FlattenedCodeEntry,
  GameFilter,
  GameId,
  Locale,
  QuestsDataset,
  RedeemedMap,
} from '../types';

interface HomePageProps {
  locale: Locale;
  dataset: CodesDataset | null;
  questsDataset: QuestsDataset | null;
  allCodes: FlattenedCodeEntry[];
  redeemed: RedeemedMap;
  activeQuests: DiscordQuestEntry[];
  completedQuests: CompletedQuestsMap;
  activeQuestsCount: number;
  expiredQuestsCount: number;
  activeTotals: Record<GameFilter, number>;
  unclaimedCounts: Record<GameFilter, number>;
  expiredTotals: Record<GameId, number>;
  pendingSectionId: string | null;
  onClearPendingSection: () => void;
  onActiveSlideChange: (slideIndex: number) => void;
  onScrollerReady: (el: HTMLDivElement | null) => void;
  onSelectGameCodes: (game: GameFilter) => void;
  onOpenQuests: (game?: GameFilter) => void;
  onCopyCode: (entry: FlattenedCodeEntry) => Promise<boolean>;
  onNavigateHome: (sectionId?: string) => void;
  onOpenGuide: () => void;
  onOpenBackup: () => void;
}

export function HomePage({
  locale,
  dataset,
  questsDataset,
  allCodes,
  redeemed,
  activeQuests,
  completedQuests,
  activeQuestsCount,
  expiredQuestsCount,
  activeTotals,
  unclaimedCounts,
  expiredTotals,
  pendingSectionId,
  onClearPendingSection,
  onActiveSlideChange,
  onScrollerReady,
  onSelectGameCodes,
  onOpenQuests,
  onCopyCode,
  onNavigateHome,
  onOpenGuide,
  onOpenBackup,
}: HomePageProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [visitedSlides, setVisitedSlides] = useState<Set<number>>(() => new Set([0]));

  // Expose scroller ref to parent App so fixed HomeSnapNav rail can control smooth scrolling
  useEffect(() => {
    onScrollerReady(scrollerRef.current);
    return () => onScrollerReady(null);
  }, [onScrollerReady]);

  // Observe visible slide inside the snap scroller
  useEffect(() => {
    const rootEl = scrollerRef.current;
    if (!rootEl) return;

    const sections = HOME_SLIDE_IDS.map((id) => rootEl.querySelector<HTMLElement>(`#${id}`)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestIdx = HOME_SLIDE_IDS.indexOf(entry.target.id as (typeof HOME_SLIDE_IDS)[number]);
          }
        }
        if (bestIdx >= 0) {
          onActiveSlideChange(bestIdx);
          setVisitedSlides((prev) => {
            if (prev.has(bestIdx)) return prev;
            const next = new Set(prev);
            next.add(bestIdx);
            return next;
          });
        }
      },
      {
        root: window.innerWidth >= 860 ? rootEl : null,
        threshold: [0.35, 0.55, 0.75],
      }
    );

    for (const section of sections) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, [onActiveSlideChange]);

  // Scroll to requested section when navigated via Footer or external action
  useEffect(() => {
    if (!pendingSectionId) return;
    const target = scrollerRef.current?.querySelector<HTMLElement>(`#${pendingSectionId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    onClearPendingSection();
  }, [pendingSectionId, onClearPendingSection]);

  const scrollToSlide = (id: string) => {
    const target = scrollerRef.current?.querySelector<HTMLElement>(`#${id}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const overallStatus = getOverallApiStatus(dataset);
  const gachaDetail = dataset?.sourceDetails?.['gacha-gg'];
  const prydwenDetail = dataset?.sourceDetails?.prydwen;
  const wikiDetail = dataset?.sourceDetails?.['wiki-fandom'];
  const manualDetail = dataset?.sourceDetails?.manual;
  const questsApiStatus = getQuestsApiStatus(questsDataset);
  const questDetail = questsDataset?.sourceDetails?.discordquest;
  const questAamiaaDetail = questsDataset?.sourceDetails?.aamiaa;
  const questManualDetail = questsDataset?.sourceDetails?.manual;
  const matchedQuestsCount =
    questDetail?.matchedCount ?? questAamiaaDetail?.matchedCount ?? null;

  const overallLabel =
    overallStatus === 'ok'
      ? t(locale, 'apiOverallOk')
      : overallStatus === 'partial'
        ? t(locale, 'apiOverallPartial')
        : overallStatus === 'seed'
          ? t(locale, 'apiOverallSeed')
          : t(locale, 'apiOverallUnavailable');

  const formatStatusBadge = (status?: string) => {
    if (status === 'ok') return t(locale, 'apiStatusOk');
    if (status === 'partial') return t(locale, 'apiStatusPartial');
    if (status === 'seed') return t(locale, 'apiStatusSeed');
    return t(locale, 'apiStatusUnavailable');
  };

  const formatEndpointHost = (endpoint?: string, fallback?: string) => {
    const raw = endpoint || fallback || '';
    try {
      return new URL(raw).host;
    } catch {
      return raw;
    }
  };

  const isRevealed = (idx: number) => visitedSlides.has(idx);

  return (
    <div ref={scrollerRef} className="home-snap-scroller">
      {/* ====================================================================
          Slide 1: Full-Viewport Editorial Hero + Live Bento Dashboard + Marquee
          ==================================================================== */}
      <section id="home-hero" className="home-slide home-slide--hero">
        <HeroAmbientIcons />
        <div className="container home-slide__inner home-slide__inner--hero">
          <div className="home-hero-grid">
            <motion.div
              className="home-hero-copy"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: EASE_APPLE }}
            >
              <span className="home-eyebrow">{t(locale, 'homeHeroEyebrow')}</span>
              <h1 className="home-hero-title">{t(locale, 'homeHeroTitle')}</h1>
              <p className="home-hero-subtitle">{t(locale, 'homeHeroSubtitle')}</p>

              <div className="home-hero-actions">
                <motion.button
                  id="home-cta-codes"
                  type="button"
                  className="home-cta home-cta--primary"
                  onClick={() => onSelectGameCodes('all')}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_SNAPPY}
                >
                  <span>{t(locale, 'homeHeroCtaPrimary')}</span>
                  <ArrowRight size={17} strokeWidth={2.4} />
                </motion.button>

                <motion.button
                  id="home-cta-guide"
                  type="button"
                  className="home-cta home-cta--secondary"
                  onClick={onOpenGuide}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_SNAPPY}
                >
                  <BookOpen size={16} strokeWidth={2.2} />
                  <span>{t(locale, 'homeHeroCtaSecondary')}</span>
                </motion.button>
              </div>

              <div className="home-hero-stats">
                <div className="home-stat-pill">
                  <span className="home-stat-pill__val">
                    <AnimatedNumber value={activeTotals.all} />
                  </span>
                  <span className="home-stat-pill__label">{t(locale, 'homeStatActive')}</span>
                </div>
                <span className="home-stat-divider" aria-hidden="true" />
                <div className="home-stat-pill">
                  <span className="home-stat-pill__val">{GAME_ORDER.length}</span>
                  <span className="home-stat-pill__label">{t(locale, 'homeStatGames')}</span>
                </div>
                <span className="home-stat-divider" aria-hidden="true" />
                <div className="home-stat-pill">
                  <Clock size={14} strokeWidth={2.2} className="home-stat-pill__icon" />
                  <span className="home-stat-pill__label">{t(locale, 'homeStatInterval')}</span>
                </div>
                <button
                  id="home-stat-quests"
                  type="button"
                  className="home-stat-pill home-stat-pill--link home-stat-pill--discord"
                  onClick={() => onOpenQuests('all')}
                >
                  <DiscordIcon size={14} className="home-stat-pill__discord-icon" />
                  <span className="home-stat-pill__val">
                    <AnimatedNumber value={activeQuestsCount} />
                  </span>
                  <span className="home-stat-pill__label">{t(locale, 'homeStatQuests')}</span>
                </button>
              </div>
            </motion.div>

            {/* Interactive 3-Card Live Bento Dashboard */}
            <HeroBentoDashboard
              locale={locale}
              allCodes={allCodes}
              redeemed={redeemed}
              activeTotals={activeTotals}
              unclaimedCounts={unclaimedCounts}
              activeQuests={activeQuests}
              completedQuests={completedQuests}
              onSelectGameCodes={onSelectGameCodes}
              onOpenQuests={onOpenQuests}
              onCopyCode={onCopyCode}
            />
          </div>

          <HeroIconMarquee
            locale={locale}
            activeTotals={activeTotals}
            unclaimedCounts={unclaimedCounts}
            onSelectGameCodes={onSelectGameCodes}
          />

          <motion.button
            id="home-scroll-hint"
            type="button"
            className="home-scroll-hint"
            onClick={() => scrollToSlide('home-about')}
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span>{t(locale, 'homeScrollHint')}</span>
            <ChevronDown size={16} strokeWidth={2.2} />
          </motion.button>
        </div>
      </section>

      {/* ====================================================================
          Slide 2: Full-Viewport Website Introduction
          ==================================================================== */}
      <section id="home-about" className="home-slide home-slide--alt">
        <div className="container home-slide__inner">
          <motion.div
            className="home-section-head"
            initial={false}
            animate={isRevealed(1) ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.45, ease: EASE_APPLE }}
          >
            <span className="home-eyebrow">{t(locale, 'homeAboutEyebrow')}</span>
            <h2 className="home-section-title">{t(locale, 'homeAboutTitle')}</h2>
            <p className="home-section-lead">{t(locale, 'homeAboutLead')}</p>
          </motion.div>

          <div className="home-features-grid">
            {[
              {
                id: 'redeem',
                icon: Ticket,
                title: t(locale, 'homeFeature1Title'),
                desc: t(locale, 'homeFeature1Desc'),
              },
              {
                id: 'sync',
                icon: RefreshCw,
                title: t(locale, 'homeFeature2Title'),
                desc: t(locale, 'homeFeature2Desc'),
              },
              {
                id: 'local',
                icon: DatabaseBackup,
                title: t(locale, 'homeFeature3Title'),
                desc: t(locale, 'homeFeature3Desc'),
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  className="home-feature-card"
                  initial={false}
                  animate={isRevealed(1) ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                  transition={{
                    delay: isRevealed(1) ? 0.08 + idx * 0.08 : 0,
                    duration: 0.44,
                    ease: EASE_APPLE,
                  }}
                  whileHover={{ y: -3 }}
                >
                  <div className="home-feature-card__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={2} />
                  </div>
                  <h3 className="home-feature-card__title">{item.title}</h3>
                  <p className="home-feature-card__desc">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            className="home-flow-strip"
            initial={false}
            animate={isRevealed(1) ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ delay: isRevealed(1) ? 0.28 : 0, duration: 0.42, ease: EASE_APPLE }}
          >
            <div className="home-flow-step">
              <span className="home-flow-step__num">01</span>
              <span>{t(locale, 'homeFlowStep1')}</span>
            </div>
            <ArrowRight size={15} className="home-flow-arrow" aria-hidden="true" />
            <div className="home-flow-step">
              <span className="home-flow-step__num">02</span>
              <span>{t(locale, 'homeFlowStep2')}</span>
            </div>
            <ArrowRight size={15} className="home-flow-arrow" aria-hidden="true" />
            <div className="home-flow-step">
              <span className="home-flow-step__num">03</span>
              <span>{t(locale, 'homeFlowStep3')}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          Slide 3: Full-Viewport Live API Status (4 Source Cards + 12-Game Grid)
          ==================================================================== */}
      <section id="home-api" className="home-slide">
        <div className="container home-slide__inner">
          <motion.div
            className="home-section-head home-section-head--split"
            initial={false}
            animate={isRevealed(2) ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.45, ease: EASE_APPLE }}
          >
            <div>
              <span className="home-eyebrow">{t(locale, 'homeApiEyebrow')}</span>
              <h2 className="home-section-title">{t(locale, 'homeApiTitle')}</h2>
              <p className="home-section-lead">{t(locale, 'homeApiLead')}</p>
            </div>
            <div className="home-api-overall">
              <span className={`api-status-badge api-status-badge--${overallStatus}`}>
                <span className="status-dot" aria-hidden="true" />
                <span>{overallLabel}</span>
              </span>
              <span className="home-api-overall__meta">
                {dataset?.updatedAt
                  ? `${t(locale, 'apiLastSyncedAt', { time: formatDateShort(dataset.updatedAt, locale) })} · `
                  : ''}
                {t(locale, 'apiSyncCadence')}
              </span>
            </div>
          </motion.div>

          <div className="home-api-grid">
            {/* gacha-gg */}
            <motion.div
              id="api-card-gacha-gg"
              className="home-api-card"
              initial={false}
              animate={isRevealed(2) ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              transition={{ delay: isRevealed(2) ? 0.06 : 0, duration: 0.42, ease: EASE_APPLE }}
            >
              <div className="home-api-card__top">
                <div className="home-api-card__title-group">
                  <Activity size={18} strokeWidth={2.1} className="home-api-card__icon" />
                  <div>
                    <h3 className="home-api-card__title">{t(locale, 'apiSourceGachaGgTitle')}</h3>
                    <span className="home-api-card__host">
                      {formatEndpointHost(gachaDetail?.endpoint, 'https://www.gacha.gg')}
                    </span>
                  </div>
                </div>
                <span
                  className={`api-status-badge api-status-badge--${
                    gachaDetail?.status ?? dataset?.sourceStatus?.['gacha-gg'] ?? 'seed'
                  }`}
                >
                  <span className="status-dot" aria-hidden="true" />
                  <span>
                    {formatStatusBadge(gachaDetail?.status ?? dataset?.sourceStatus?.['gacha-gg'])}
                  </span>
                </span>
              </div>
              <p className="home-api-card__desc">{t(locale, 'apiSourceGachaGgDesc')}</p>
              <div className="home-api-metrics">
                <div>
                  <span className="home-api-metrics__label">{t(locale, 'apiGamesCovered')}</span>
                  <span className="home-api-metrics__val">
                    {gachaDetail ? `${gachaDetail.okGames} / ${gachaDetail.totalGames}` : '—'}
                  </span>
                </div>
                <div>
                  <span className="home-api-metrics__label">{t(locale, 'apiAvgLatency')}</span>
                  <span className="home-api-metrics__val">
                    {gachaDetail?.avgLatencyMs != null
                      ? `${gachaDetail.avgLatencyMs} ms`
                      : t(locale, 'apiLatencyUnknown')}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* prydwen */}
            <motion.div
              id="api-card-prydwen"
              className="home-api-card"
              initial={false}
              animate={isRevealed(2) ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              transition={{ delay: isRevealed(2) ? 0.12 : 0, duration: 0.42, ease: EASE_APPLE }}
            >
              <div className="home-api-card__top">
                <div className="home-api-card__title-group">
                  <Server size={18} strokeWidth={2.1} className="home-api-card__icon" />
                  <div>
                    <h3 className="home-api-card__title">{t(locale, 'apiSourcePrydwenTitle')}</h3>
                    <span className="home-api-card__host">
                      {formatEndpointHost(prydwenDetail?.endpoint, 'https://www.prydwen.gg')}
                    </span>
                  </div>
                </div>
                <span
                  className={`api-status-badge api-status-badge--${
                    prydwenDetail?.status ?? dataset?.sourceStatus?.prydwen ?? 'seed'
                  }`}
                >
                  <span className="status-dot" aria-hidden="true" />
                  <span>
                    {formatStatusBadge(prydwenDetail?.status ?? dataset?.sourceStatus?.prydwen)}
                  </span>
                </span>
              </div>
              <p className="home-api-card__desc">{t(locale, 'apiSourcePrydwenDesc')}</p>
              <div className="home-api-metrics">
                <div>
                  <span className="home-api-metrics__label">{t(locale, 'apiGamesCovered')}</span>
                  <span className="home-api-metrics__val">
                    {prydwenDetail ? `${prydwenDetail.okGames} / ${prydwenDetail.totalGames}` : '—'}
                  </span>
                </div>
                <div>
                  <span className="home-api-metrics__label">{t(locale, 'apiAvgLatency')}</span>
                  <span className="home-api-metrics__val">
                    {prydwenDetail?.avgLatencyMs != null
                      ? `${prydwenDetail.avgLatencyMs} ms`
                      : t(locale, 'apiLatencyUnknown')}
                  </span>
                </div>
                {prydwenDetail?.fallbackUsed && (
                  <span className="meta-badge meta-badge--regional">
                    {t(locale, 'apiFallbackBadge')}
                  </span>
                )}
              </div>
            </motion.div>

            {/* Discord Quests */}
            <motion.div
              id="api-card-discord-quests"
              className="home-api-card home-api-card--discord"
              initial={false}
              animate={isRevealed(2) ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              transition={{ delay: isRevealed(2) ? 0.18 : 0, duration: 0.42, ease: EASE_APPLE }}
            >
              <div className="home-api-card__top">
                <div className="home-api-card__title-group">
                  <DiscordIcon size={18} className="home-api-card__icon home-api-card__icon--discord" />
                  <div>
                    <h3 className="home-api-card__title">{t(locale, 'apiSourceQuestsTitle')}</h3>
                    <span className="home-api-card__host">api.discordquest.com · aamiaa</span>
                  </div>
                </div>
                <span className={`api-status-badge api-status-badge--${questsApiStatus}`}>
                  <span className="status-dot" aria-hidden="true" />
                  <span>{formatStatusBadge(questsApiStatus)}</span>
                </span>
              </div>
              <p className="home-api-card__desc">{t(locale, 'apiSourceQuestsDesc')}</p>
              <div className="home-api-metrics">
                <div>
                  <span className="home-api-metrics__label">{t(locale, 'apiQuestsTracked')}</span>
                  <span className="home-api-metrics__val">
                    {t(locale, 'apiQuestsActiveSummary', {
                      active: activeQuestsCount,
                      expired: expiredQuestsCount,
                    })}
                  </span>
                </div>
                {matchedQuestsCount !== null && (
                  <div>
                    <span className="home-api-metrics__label">{t(locale, 'apiGamesCovered')}</span>
                    <span className="home-api-metrics__val">{matchedQuestsCount}</span>
                  </div>
                )}
                <div>
                  <span className="home-api-metrics__label">{t(locale, 'apiAvgLatency')}</span>
                  <span className="home-api-metrics__val">
                    {questDetail?.latencyMs != null
                      ? `${questDetail.latencyMs} ms`
                      : t(locale, 'apiLatencyUnknown')}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Manual Overrides + wiki-fandom badge */}
            <motion.div
              id="api-card-manual"
              className="home-api-card"
              initial={false}
              animate={isRevealed(2) ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              transition={{ delay: isRevealed(2) ? 0.24 : 0, duration: 0.42, ease: EASE_APPLE }}
            >
              <div className="home-api-card__top">
                <div className="home-api-card__title-group">
                  <SlidersHorizontal size={18} strokeWidth={2.1} className="home-api-card__icon" />
                  <div>
                    <h3 className="home-api-card__title">{t(locale, 'apiSourceManualTitle')}</h3>
                    <span className="home-api-card__host">
                      {wikiDetail
                        ? 'data/manual-*.json · fandom.com'
                        : 'data/manual-codes.json · quests'}
                    </span>
                  </div>
                </div>
                <span className="api-status-badge api-status-badge--priority">
                  <GitBranch size={12} strokeWidth={2.3} />
                  <span>{t(locale, 'apiStatusPriority')}</span>
                </span>
              </div>
              <p className="home-api-card__desc">{t(locale, 'apiSourceManualDesc')}</p>
              <div className="home-api-metrics">
                <div>
                  <span className="home-api-metrics__label">{t(locale, 'apiActiveNode')}</span>
                  <span className="home-api-metrics__val">
                    {t(locale, 'apiManualOverridesCount', {
                      count:
                        (manualDetail?.overrideCount ?? 0) +
                        (questManualDetail?.overrideCount ?? 0),
                    })}
                  </span>
                </div>
                <div>
                  <span className="home-api-metrics__label">forceExpire</span>
                  <span className="home-api-metrics__val">
                    {t(locale, 'apiManualExpireCount', {
                      count:
                        (manualDetail?.forceExpireCount ?? 0) +
                        (questManualDetail?.forceExpireCount ?? 0),
                    })}
                  </span>
                </div>
                <div>
                  <span className="home-api-metrics__label">
                    {t(locale, 'apiSourceWikiTitle')}
                  </span>
                  <span
                    className="home-api-metrics__val"
                    title={t(locale, 'apiSourceWikiDesc')}
                  >
                    {t(locale, 'apiWikiExpirySummary', {
                      count: wikiDetail?.enrichedCount ?? 0,
                    })}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Symmetrical 12-Game Coverage Bar (4x3 grid on desktop) */}
          <motion.div
            id="home-coverage-grid"
            className="home-coverage-grid"
            initial={false}
            animate={isRevealed(2) ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ delay: isRevealed(2) ? 0.28 : 0, duration: 0.4, ease: EASE_APPLE }}
          >
            {GAME_ORDER.map((gameId) => {
              const game = GAMES[gameId];
              const active = activeTotals[gameId] ?? 0;
              const expired = expiredTotals[gameId] ?? 0;
              const isComingSoon = Boolean(game.comingSoon && active === 0 && expired === 0);
              return (
                <button
                  key={gameId}
                  id={`coverage-item-${gameId}`}
                  type="button"
                  className={`home-coverage-item ${isComingSoon ? 'home-coverage-item--coming-soon' : ''}`}
                  onClick={() => onSelectGameCodes(gameId)}
                >
                  <img src={game.image} alt="" />
                  <div className="home-coverage-item__info">
                    <strong>{game.shortName[locale]}</strong>
                    <span>
                      {isComingSoon
                        ? `${t(locale, 'comingSoonShort')} · ${t(locale, 'comingSoonBadge')}`
                        : `${t(locale, 'homeCardActiveCount', { count: active })} · ${t(
                            locale,
                            'apiExpiredArchived',
                            { count: expired }
                          )}`}
                    </span>
                  </div>
                  <ArrowRight size={14} className="home-coverage-item__arrow" />
                </button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          Slide 4: Full-Viewport Disclaimer & Privacy Notice
          ==================================================================== */}
      <section id="home-disclaimer" className="home-slide home-slide--alt">
        <div className="container home-slide__inner">
          <motion.div
            className="home-section-head"
            initial={false}
            animate={isRevealed(3) ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.45, ease: EASE_APPLE }}
          >
            <span className="home-eyebrow">{t(locale, 'homeDisclaimerEyebrow')}</span>
            <h2 className="home-section-title">{t(locale, 'homeDisclaimerTitle')}</h2>
            <p className="home-section-lead">{t(locale, 'homeDisclaimerLead')}</p>
          </motion.div>

          <div className="home-disclaimer-grid">
            {[
              {
                id: 'unofficial',
                icon: ShieldCheck,
                title: t(locale, 'disclaimer1Title'),
                desc: t(locale, 'disclaimer1Desc'),
              },
              {
                id: 'trademark',
                icon: Scale,
                title: t(locale, 'disclaimer2Title'),
                desc: t(locale, 'disclaimer2Desc'),
              },
              {
                id: 'validity',
                icon: CheckCircle2,
                title: t(locale, 'disclaimer3Title'),
                desc: t(locale, 'disclaimer3Desc'),
              },
              {
                id: 'privacy',
                icon: Lock,
                title: t(locale, 'disclaimer4Title'),
                desc: t(locale, 'disclaimer4Desc'),
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  className="home-disclaimer-card"
                  initial={false}
                  animate={isRevealed(3) ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{
                    delay: isRevealed(3) ? 0.08 + idx * 0.06 : 0,
                    duration: 0.42,
                    ease: EASE_APPLE,
                  }}
                >
                  <div className="home-disclaimer-card__head">
                    <Icon size={18} strokeWidth={2.1} className="home-disclaimer-card__icon" />
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            className="home-disclaimer-cta-row"
            initial={false}
            animate={isRevealed(3) ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: isRevealed(3) ? 0.28 : 0, duration: 0.4, ease: EASE_APPLE }}
          >
            <motion.button
              id="home-disclaimer-cta"
              type="button"
              className="home-cta home-cta--primary"
              onClick={() => onSelectGameCodes('all')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_FLUID}
            >
              <span>{t(locale, 'homeDisclaimerCta')}</span>
              <ArrowRight size={17} strokeWidth={2.4} />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Shared Multi-Column Footer (natural height, NOT full-screen) */}
      <div className="home-footer-snap">
        <Footer
          locale={locale}
          dataset={dataset}
          onNavigateHome={onNavigateHome}
          onSelectGameCodes={onSelectGameCodes}
          onOpenQuests={() => onOpenQuests('all')}
          onOpenGuide={onOpenGuide}
          onOpenBackup={onOpenBackup}
        />
      </div>
    </div>
  );
}
