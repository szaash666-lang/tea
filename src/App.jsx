import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ChevronRight,
  Clock3,
  Droplets,
  Home,
  Leaf,
  MapPinned,
  Scale,
  Thermometer,
  Timer,
  X,
} from "lucide-react";
import { getTeaRecommendation, mapRegions } from "./data/tea.js";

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
  const { tea, season, timeSlot, exact } = recommendation;

  return (
    <main className="home-view">
      <header className="page-header">
        <div>
          <p className="eyebrow">今日茶</p>
          <h1>现在适合喝 {tea.name}</h1>
        </div>
        <div className="time-chip" aria-label={`当前时间 ${formatClock(now)}`}>
          <Clock3 size={16} aria-hidden="true" />
          <span>{formatClock(now)}</span>
        </div>
      </header>

      <section className="context-band" aria-label="推荐依据">
        <span>{season.label}</span>
        <span>{timeSlot.label}</span>
        <span>{exact ? "精准匹配" : "季节推荐"}</span>
      </section>

      <button className="tea-card" type="button" onClick={onOpenDetail}>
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

      <section className="brew-grid" aria-label="冲泡参数">
        <InfoTile icon={Thermometer} label="水温" value={tea.brew.water} />
        <InfoTile icon={Scale} label="投茶" value={tea.brew.leaf} />
        <InfoTile icon={Timer} label="时间" value={tea.brew.steep} />
        <InfoTile icon={Droplets} label="茶具" value={tea.brew.ware} />
      </section>

      <section className="note-panel">
        <h2>今天的小提示</h2>
        <p>{tea.brew.tips}</p>
      </section>
    </main>
  );
}

function InfoTile({ icon: Icon, label, value }) {
  return (
    <div className="info-tile">
      <Icon size={18} aria-hidden="true" />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function TeaDetail({ tea, onBack }) {
  return (
    <main className="detail-view">
      <header className="detail-header">
        <button className="icon-button" type="button" onClick={onBack} aria-label="返回今日茶">
          <ArrowLeft size={22} aria-hidden="true" />
        </button>
        <div>
          <p className="eyebrow">冲泡教学</p>
          <h1>{tea.name}</h1>
        </div>
      </header>

      <section className="detail-hero" style={{ "--tea": tea.color, "--accent": tea.accent }}>
        <div className="detail-hero__leaf">
          <Leaf size={64} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div>
          <p>{tea.category} · {tea.origin}</p>
          <h2>{tea.headline}</h2>
        </div>
      </section>

      <section className="brew-grid brew-grid--detail" aria-label="冲泡参数">
        <InfoTile icon={Thermometer} label="水温" value={tea.brew.water} />
        <InfoTile icon={Scale} label="投茶" value={tea.brew.leaf} />
        <InfoTile icon={Timer} label="时间" value={tea.brew.steep} />
        <InfoTile icon={Droplets} label="茶具" value={tea.brew.ware} />
      </section>

      <section className="steps-section">
        <h2>步骤</h2>
        <ol className="step-list">
          {tea.brew.steps.map((step, index) => (
            <li key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="note-panel note-panel--detail">
        <h2>小贴士</h2>
        <p>{tea.brew.tips}</p>
      </section>
    </main>
  );
}

function TeaMap({ activeRegion, activeRegionId, onSelectRegion }) {
  return (
    <main className="map-view">
      <header className="page-header">
        <div>
          <p className="eyebrow">茶叶地图</p>
          <h1>从世界产区看一杯茶</h1>
        </div>
      </header>

      <section className="map-panel" aria-label="世界茶叶产区">
        <WorldMap />
        {mapRegions.map((region) => (
          <button
            className={`map-marker ${region.id === activeRegionId ? "is-active" : ""}`}
            key={region.id}
            type="button"
            style={{ left: `${region.x}%`, top: `${region.y}%` }}
            onClick={() => onSelectRegion(region.id)}
            aria-label={`查看${region.name}茶叶产区`}
          >
            <span className="marker-dot" />
            <span className="marker-label">{region.name}</span>
          </button>
        ))}
      </section>

      <section className="region-panel" aria-live="polite">
        <div className="region-panel__header">
          <div>
            <p>{activeRegion.area}</p>
            <h2>{activeRegion.name}</h2>
          </div>
          <button
            className="icon-button icon-button--small"
            type="button"
            onClick={() => onSelectRegion(mapRegions[0].id)}
            aria-label="回到中国茶区"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <p className="region-tea">{activeRegion.representativeTea}</p>
        <p>{activeRegion.description}</p>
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
