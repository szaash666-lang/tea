import { useEffect, useMemo, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  ArrowLeft,
  BookOpenText,
  ChevronRight,
  Clock3,
  Compass,
  Droplets,
  Home,
  Leaf,
  MapPinned,
  Route,
  Scale,
  Sparkles,
  Thermometer,
  Timer,
  Waves,
  X,
} from "lucide-react";
import { getTeaRecommendation, mapRegions } from "./data/tea.js";

gsap.registerPlugin(useGSAP);

const navItems = [
  { id: "home", label: "今日茶", icon: Home },
  { id: "map", label: "茶地图", icon: MapPinned },
];

function formatClock(date) {
  return new Intl.DateTimeFormat("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

function useViewEntrance(scope, dependencies = []) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-animate]", { autoAlpha: 1, y: 0, scale: 1, clearProps: "all" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-animate]", {
          autoAlpha: 0,
          y: 18,
          duration: 0.68,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "transform,opacity,visibility",
        });
      });

      return () => mm.revert();
    },
    { scope, dependencies },
  );
}

function App() {
  const [now, setNow] = useState(() => new Date());
  const [screen, setScreen] = useState("home");
  const [activeRegionId, setActiveRegionId] = useState(mapRegions[0].id);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);

  const recommendation = useMemo(() => getTeaRecommendation(now), [now]);
  const activeRegion = mapRegions.find((region) => region.id === activeRegionId) || mapRegions[0];

  const goHome = () => setScreen("home");
  const goMap = () => setScreen("map");
  const goDetail = () => setScreen("detail");

  return (
    <div className="app-shell">
      {screen === "detail" ? (
        <TeaDetail tea={recommendation.tea} onBack={goHome} />
      ) : (
        <>
          <main className="app-main">
            {screen === "home" ? (
              <TodayTea recommendation={recommendation} now={now} onOpenDetail={goDetail} />
            ) : (
              <TeaMap
                activeRegion={activeRegion}
                activeRegionId={activeRegionId}
                onSelectRegion={setActiveRegionId}
              />
            )}
          </main>
          <BottomNav active={screen} onHome={goHome} onMap={goMap} />
        </>
      )}
    </div>
  );
}

function TodayTea({ recommendation, now, onOpenDetail }) {
  const rootRef = useRef(null);
  const { tea, season, timeSlot, exact } = recommendation;

  useViewEntrance(rootRef, [tea.id, season.id, timeSlot.id]);

  return (
    <main className="home-view animated-view" ref={rootRef}>
      <header className="page-header" data-animate>
        <div>
          <p className="eyebrow">今日茶席</p>
          <h1>现在适合喝 {tea.name}</h1>
        </div>
        <div className="time-chip" aria-label={`当前时间 ${formatClock(now)}`}>
          <Clock3 size={16} aria-hidden="true" />
          <span>{formatClock(now)}</span>
        </div>
      </header>

      <section className="context-band" aria-label="推荐依据" data-animate>
        <span>{season.label}</span>
        <span>{timeSlot.label}</span>
        <span>{exact ? "精准匹配" : "季节推荐"}</span>
      </section>

      <TeaScene tea={tea} />

      <button className="tea-card" type="button" onClick={onOpenDetail} data-animate>
        <span className="tea-card__art" style={{ "--tea": tea.color, "--accent": tea.accent }}>
          <Leaf size={54} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <span className="tea-card__content">
          <span className="tea-card__kicker">{tea.category} · {tea.origin}</span>
          <strong>{tea.headline}</strong>
          <span className="tea-card__reason">{tea.reason}</span>
          <span className="tag-row" aria-label="风味标签">
            {tea.flavor.map((item) => (
              <span className="tag" key={item}>{item}</span>
            ))}
          </span>
        </span>
        <ChevronRight className="tea-card__arrow" size={22} aria-hidden="true" />
      </button>

      <TeaCultureStrip tea={tea} />

      <section className="brew-grid" aria-label="冲泡参数" data-animate>
        <InfoTile icon={Thermometer} label="水温" value={tea.brew.water} />
        <InfoTile icon={Scale} label="投茶" value={tea.brew.leaf} />
        <InfoTile icon={Timer} label="时间" value={tea.brew.steep} />
        <InfoTile icon={Droplets} label="茶具" value={tea.brew.ware} />
      </section>

      <section className="note-panel tea-note" data-animate>
        <h2>今天的小提示</h2>
        <p>{tea.brew.tips}</p>
      </section>
    </main>
  );
}

function TeaScene({ tea, compact = false }) {
  const sceneRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".steam-line, .tea-ripple, .floating-leaf", { clearProps: "all" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".tea-cup", {
          autoAlpha: 0,
          y: 18,
          scale: 0.96,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
        });
        gsap.from(".floating-leaf", {
          autoAlpha: 0,
          y: 12,
          rotation: -12,
          duration: 0.72,
          ease: "power2.out",
          stagger: 0.1,
          clearProps: "opacity,visibility",
        });
        gsap.to(".floating-leaf", {
          y: (index) => (index % 2 === 0 ? -10 : 8),
          x: (index) => (index % 2 === 0 ? 7 : -6),
          rotation: (index) => (index % 2 === 0 ? 9 : -8),
          duration: 3.8,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          stagger: 0.35,
        });
        gsap.fromTo(
          ".steam-line",
          { autoAlpha: 0, y: 12, scaleY: 0.8 },
          {
            autoAlpha: 0.78,
            y: -20,
            scaleY: 1.18,
            duration: 2.8,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            stagger: 0.34,
          },
        );
        gsap.fromTo(
          ".tea-ripple",
          { autoAlpha: 0.55, scale: 0.86 },
          {
            autoAlpha: 0,
            scale: 1.24,
            duration: 2.6,
            ease: "sine.out",
            repeat: -1,
            stagger: 0.7,
          },
        );
      });

      return () => mm.revert();
    },
    { scope: sceneRef, dependencies: [tea.id] },
  );

  return (
    <section
      className={`tea-scene ${compact ? "tea-scene--compact" : ""}`}
      ref={sceneRef}
      style={{ "--tea": tea.color, "--accent": tea.accent }}
      data-animate
      aria-label="茶席场景"
    >
      <div className="tea-scene__copy">
        <p className="eyebrow">茶席气息</p>
        <h2>{tea.mood}</h2>
        <span>{tea.scene}</span>
      </div>
      <div className="tea-stage" aria-hidden="true">
        <Leaf className="floating-leaf floating-leaf--one" size={30} />
        <Leaf className="floating-leaf floating-leaf--two" size={22} />
        <Leaf className="floating-leaf floating-leaf--three" size={18} />
        <div className="steam">
          <span className="steam-line" />
          <span className="steam-line" />
          <span className="steam-line" />
        </div>
        <div className="tea-cup">
          <span className="tea-ripple" />
          <span className="tea-ripple" />
          <span className="tea-surface" />
        </div>
        <div className="cup-shadow" />
      </div>
    </section>
  );
}

function TeaCultureStrip({ tea }) {
  return (
    <section className="culture-strip" data-animate aria-label="今日茶事">
      <CultureItem icon={Sparkles} label="香气" value={tea.flavor.join(" · ")} />
      <CultureItem icon={Droplets} label="茶器" value={tea.wareNote} />
      <CultureItem icon={BookOpenText} label="茶事" value={tea.cultureNote} />
    </section>
  );
}

function CultureItem({ icon: Icon, label, value }) {
  return (
    <article className="culture-item">
      <Icon size={17} aria-hidden="true" />
      <span>{label}</span>
      <p>{value}</p>
    </article>
  );
}

function InfoTile({ icon: Icon, label, value, featured = false }) {
  return (
    <div className={`info-tile ${featured ? "info-tile--featured" : ""}`}>
      <Icon size={18} aria-hidden="true" />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function TeaDetail({ tea, onBack }) {
  const rootRef = useRef(null);

  useViewEntrance(rootRef, [tea.id]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".step-list li", {
          autoAlpha: 0,
          x: -12,
          duration: 0.52,
          ease: "power2.out",
          stagger: 0.08,
          clearProps: "transform,opacity,visibility",
        });
        gsap.fromTo(
          ".info-tile--featured",
          { boxShadow: "0 0 0 rgba(0,0,0,0)" },
          {
            boxShadow: "0 16px 34px rgba(124, 87, 48, 0.18)",
            duration: 1.4,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          },
        );
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [tea.id] },
  );

  return (
    <main className="detail-view animated-view" ref={rootRef}>
      <header className="detail-header" data-animate>
        <button className="icon-button" type="button" onClick={onBack} aria-label="返回今日茶">
          <ArrowLeft size={22} aria-hidden="true" />
        </button>
        <div>
          <p className="eyebrow">冲泡教学</p>
          <h1>{tea.name}</h1>
        </div>
      </header>

      <section className="detail-hero" style={{ "--tea": tea.color, "--accent": tea.accent }} data-animate>
        <div className="detail-hero__leaf">
          <Leaf size={64} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div>
          <p>{tea.category} · {tea.origin}</p>
          <h2>{tea.headline}</h2>
        </div>
      </section>

      <TeaScene tea={tea} compact />

      <section className="brew-grid brew-grid--detail" aria-label="冲泡参数" data-animate>
        <InfoTile icon={Thermometer} label="水温" value={tea.brew.water} featured />
        <InfoTile icon={Scale} label="投茶" value={tea.brew.leaf} />
        <InfoTile icon={Timer} label="时间" value={tea.brew.steep} featured />
        <InfoTile icon={Droplets} label="茶具" value={tea.brew.ware} />
      </section>

      <section className="steps-section ritual-section" data-animate>
        <div className="section-title">
          <div>
            <p className="eyebrow">冲泡节奏</p>
            <h2>步骤</h2>
          </div>
          <Waves size={21} aria-hidden="true" />
        </div>
        <ol className="step-list">
          {tea.brew.steps.map((step, index) => (
            <li key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="note-panel note-panel--detail" data-animate>
        <h2>茶席小记</h2>
        <p>{tea.cultureNote}</p>
      </section>
    </main>
  );
}

function TeaMap({ activeRegion, activeRegionId, onSelectRegion }) {
  const rootRef = useRef(null);
  const regionPanelRef = useRef(null);
  const shouldAlignPanelRef = useRef(false);

  const selectRegion = (regionId) => {
    shouldAlignPanelRef.current = true;
    onSelectRegion(regionId);
  };

  useEffect(() => {
    if (!shouldAlignPanelRef.current) return undefined;

    shouldAlignPanelRef.current = false;
    const timer = window.setTimeout(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const panel = regionPanelRef.current;
      const nav = document.querySelector(".bottom-nav");

      if (!panel || !nav) return;

      const panelRect = panel.getBoundingClientRect();
      const navRect = nav.getBoundingClientRect();
      const overlap = panelRect.bottom - navRect.top;

      if (overlap > 0) {
        window.scrollBy({
          top: overlap + 18,
          behavior: reduceMotion ? "auto" : "smooth",
        });
      }
    }, 120);

    return () => window.clearTimeout(timer);
  }, [activeRegionId]);

  useViewEntrance(rootRef, [activeRegionId]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".map-marker", {
          autoAlpha: 0,
          scale: 0.86,
          duration: 0.52,
          ease: "back.out(1.5)",
          stagger: 0.05,
          clearProps: "opacity,visibility",
        });
        gsap.fromTo(
          ".tea-route",
          { strokeDashoffset: 140 },
          {
            strokeDashoffset: 0,
            duration: 4.6,
            ease: "none",
            repeat: -1,
          },
        );
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [] },
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".region-panel", {
          autoAlpha: 0,
          y: 16,
          duration: 0.45,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
        });
        gsap.fromTo(
          ".map-marker.is-active",
          { scale: 0.95 },
          { scale: 1, duration: 0.32, ease: "back.out(1.8)", clearProps: "scale" },
        );
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [activeRegionId] },
  );

  return (
    <main className="map-view animated-view" ref={rootRef}>
      <header className="page-header" data-animate>
        <div>
          <p className="eyebrow">茶叶地图</p>
          <h1>从世界产区看一杯茶</h1>
        </div>
      </header>

      <section className="map-panel" aria-label="世界茶叶产区" data-animate>
        <WorldMap />
        {mapRegions.map((region) => (
          <button
            className={`map-marker ${region.id === activeRegionId ? "is-active" : ""}`}
            key={region.id}
            type="button"
            style={{ left: `${region.x}%`, top: `${region.y}%` }}
            onClick={() => selectRegion(region.id)}
            aria-label={`查看${region.name}茶叶产区`}
          >
            <span className="marker-dot" />
            <span className="marker-label">{region.name}</span>
          </button>
        ))}
      </section>

      <section className="map-legend" aria-label="茶路图例" data-animate>
        <CultureItem icon={Route} label="茶路" value={activeRegion.routeHint} />
        <CultureItem icon={Compass} label="茶类" value={activeRegion.teaType} />
      </section>

      <section className="region-panel" ref={regionPanelRef} aria-live="polite">
        <div className="region-panel__header">
          <div>
            <p>{activeRegion.area}</p>
            <h2>{activeRegion.name}</h2>
          </div>
          <button
            className="icon-button icon-button--small"
            type="button"
            onClick={() => selectRegion(mapRegions[0].id)}
            aria-label="回到中国茶区"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <p className="region-tea">{activeRegion.representativeTea}</p>
        <p>{activeRegion.description}</p>
        <p className="region-culture">{activeRegion.cultureNote}</p>
        <div className="tag-row">
          {activeRegion.flavorTags.map((tag) => (
            <span className="tag tag--map" key={tag}>{tag}</span>
          ))}
        </div>
      </section>
    </main>
  );
}

function WorldMap() {
  return (
    <svg className="world-map" viewBox="0 0 100 64" role="img" aria-label="插画式世界地图">
      <rect width="100" height="64" rx="6" fill="#edf5f2" />
      <path
        d="M14 21c3-5 10-7 16-5 4 1 7 4 11 4 2 0 4-1 6 1 2 2 0 5-3 6-4 1-7-1-10 2-3 2-2 6-5 8-5 3-12-1-13-6-3-2-5-6-2-10Z"
        fill="#86b693"
      />
      <path
        d="M29 39c4-1 9 2 10 6 1 5-4 11-9 13-3-4-6-8-5-12 1-3 2-5 4-7Z"
        fill="#c99a5b"
      />
      <path
        d="M45 18c7-5 19-5 29-1 5 2 9 5 12 9 3 3 5 7 4 10-2 4-8 3-12 1-5-2-7-1-12 2-5 3-11 2-13-3-2-4-6-5-10-5-4-1-5-5-2-8 1-2 2-3 4-5Z"
        fill="#78aa80"
      />
      <path
        d="M51 36c4 0 8 3 9 8 1 6-3 12-8 13-4-2-6-6-6-11 0-5 2-8 5-10Z"
        fill="#b57955"
      />
      <path
        d="M78 42c5-1 10 1 13 5 2 3 1 7-3 8-5 1-11-2-13-6-2-3 0-6 3-7Z"
        fill="#7ea9bf"
      />
      <AnimatedMapRoutes />
      <path
        d="M8 14c20-8 45-10 76-2"
        fill="none"
        stroke="#d3e2de"
        strokeDasharray="2 3"
        strokeLinecap="round"
      />
      <path
        d="M10 52c24-7 51-7 80 0"
        fill="none"
        stroke="#d3e2de"
        strokeDasharray="2 3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AnimatedMapRoutes() {
  return (
    <g className="tea-routes" aria-hidden="true">
      <path
        className="tea-route"
        d="M42 29 C51 21 62 24 73 38 C78 44 84 45 91 47"
        fill="none"
        stroke="#cf7549"
        strokeWidth="0.9"
        strokeDasharray="4 3"
        strokeLinecap="round"
      />
      <path
        className="tea-route tea-route--secondary"
        d="M74 38 C68 43 63 49 54 57 C49 54 47 46 43 39"
        fill="none"
        stroke="#274f42"
        strokeWidth="0.7"
        strokeDasharray="3 3"
        strokeLinecap="round"
      />
      <circle cx="73" cy="38" r="1.2" fill="#f2cb6f" />
      <circle cx="53" cy="57" r="1" fill="#f2cb6f" />
      <circle cx="87" cy="34" r="1" fill="#f2cb6f" />
    </g>
  );
}

function BottomNav({ active, onHome, onMap }) {
  return (
    <nav className="bottom-nav" aria-label="主要导航">
      {navItems.map((item) => {
        const Icon = item.icon;
        const handleClick = item.id === "home" ? onHome : onMap;

        return (
          <button
            className={active === item.id ? "is-active" : ""}
            key={item.id}
            type="button"
            onClick={handleClick}
            aria-current={active === item.id ? "page" : undefined}
          >
            <Icon size={21} aria-hidden="true" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export default App;
