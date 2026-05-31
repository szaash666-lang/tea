import { useEffect, useMemo, useRef, useState } from "react";
import AMapLoader from "@amap/amap-jsapi-loader";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  AlertCircle,
  BadgeDollarSign,
  ChevronRight,
  Clock3,
  CookingPot,
  CupSoda,
  ExternalLink,
  Flame,
  Heart,
  Home,
  LoaderCircle,
  LocateFixed,
  MapPin,
  Navigation,
  Play,
  Sparkles,
  Star,
  Store,
  Trophy,
  Video,
} from "lucide-react";
import {
  featuredDrink,
  homemadeRecipes,
  hotVideos,
  nearbySearchHints,
  rankingTabs,
} from "./data/tea.js";

gsap.registerPlugin(useGSAP);

const AMAP_KEY = import.meta.env.VITE_AMAP_KEY || "";
const AMAP_SECURITY_JS_CODE = import.meta.env.VITE_AMAP_SECURITY_JS_CODE || "";

const navItems = [
  { id: "home", label: "新品", icon: Home },
  { id: "rankings", label: "排行", icon: Trophy },
  { id: "nearby", label: "附近", icon: Store },
  { id: "recipes", label: "在家做", icon: CookingPot },
  { id: "videos", label: "视频", icon: Video },
];

const rankingIcons = {
  heat: Flame,
  reputation: Star,
  price: BadgeDollarSign,
};

function useViewEntrance(scope, dependencies = []) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-reveal]", { autoAlpha: 1, y: 0, scale: 1, clearProps: "all" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-reveal]", {
          autoAlpha: 0,
          y: 18,
          duration: 0.56,
          ease: "power3.out",
          stagger: 0.07,
          clearProps: "transform,opacity,visibility",
        });
      });

      return () => mm.revert();
    },
    { scope, dependencies },
  );
}

function App() {
  const [screen, setScreen] = useState("home");
  const [activeRankingTabId, setActiveRankingTabId] = useState(rankingTabs[0].id);

  const openRankings = (tabId = activeRankingTabId) => {
    setActiveRankingTabId(tabId);
    setScreen("rankings");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeView = useMemo(() => {
    if (screen === "rankings") {
      return <RankingsView activeTabId={activeRankingTabId} onTabChange={setActiveRankingTabId} />;
    }
    if (screen === "nearby") return <NearbyView />;
    if (screen === "recipes") return <RecipesView />;
    if (screen === "videos") return <VideosView />;
    return <NewProductView onOpenRankings={openRankings} />;
  }, [activeRankingTabId, screen]);

  return (
    <div className="app-shell">
      <main className="app-main">{activeView}</main>
      <BottomNav active={screen} onChange={setScreen} />
    </div>
  );
}

function PageHeader({ eyebrow, title, icon: Icon, meta }) {
  return (
    <header className="page-header" data-reveal>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
      </div>
      {Icon ? (
        <span className="header-mark" aria-label={meta}>
          <Icon size={22} aria-hidden="true" />
        </span>
      ) : null}
    </header>
  );
}

function NewProductView({ onOpenRankings }) {
  const rootRef = useRef(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  useViewEntrance(rootRef, [isDetailOpen]);

  return (
    <section className="view new-view" ref={rootRef}>
      <PageHeader eyebrow="奶茶新品" title="今天先喝这一杯" icon={CupSoda} meta="新品推荐" />

      <section className="hero-panel" data-reveal>
        <div className="hero-copy">
          <span className="launch-pill">{featuredDrink.launchTag}</span>
          <h2>{featuredDrink.name}</h2>
          <p>{featuredDrink.headline}</p>
          <div className="hero-actions">
            <button
              className="primary-button"
              type="button"
              onClick={() => setIsDetailOpen((current) => !current)}
              aria-expanded={isDetailOpen}
            >
              <Sparkles size={17} aria-hidden="true" />
              {isDetailOpen ? "收起详情" : "查看新品详情"}
            </button>
            <span className="price-chip">{featuredDrink.price}</span>
          </div>
        </div>
        <MilkTeaCup />

        {isDetailOpen ? (
          <article className="product-detail" data-reveal>
            <div className="section-title">
              <div>
                <p className="eyebrow">{featuredDrink.brand}</p>
                <h2>新品详情</h2>
              </div>
              <Sparkles size={20} aria-hidden="true" />
            </div>
            <p>{featuredDrink.description}</p>
            <TagRow tags={featuredDrink.tags} />
            <div className="detail-highlight-grid" aria-label="新品亮点">
              {featuredDrink.highlights.map((item) => (
                <article className="detail-highlight" key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                  <p>{item.note}</p>
                </article>
              ))}
            </div>
          </article>
        ) : null}
      </section>

      <section className="stat-grid" aria-label="新品数据" data-reveal>
        <MetricTile icon={Flame} label="热度" value={featuredDrink.heat} />
        <MetricTile icon={Star} label="口碑" value={featuredDrink.rating} />
        <MetricTile icon={CupSoda} label="杯型" value={featuredDrink.cupSize} />
      </section>

      <RankingPreview onOpenRankings={onOpenRankings} />
    </section>
  );
}

function RankingPreview({ onOpenRankings }) {
  return (
    <section className="ranking-preview" aria-label="排行榜简化版" data-reveal>
      <div className="section-title">
        <div>
          <p className="eyebrow">排行榜简化版</p>
          <h2>先看榜单前两名</h2>
        </div>
        <Trophy size={20} aria-hidden="true" />
      </div>
      <div className="ranking-preview__grid">
        {rankingTabs.map((tab) => {
          const Icon = rankingIcons[tab.id] || Trophy;
          const topEntries = tab.entries.slice(0, 2);

          return (
            <button
              className="ranking-preview-card"
              key={tab.id}
              type="button"
              onClick={() => onOpenRankings(tab.id)}
              aria-label={`查看${tab.label}完整排行榜`}
            >
              <span className="ranking-preview-card__head">
                <span>
                  <Icon size={17} aria-hidden="true" />
                  {tab.label}
                </span>
                <ChevronRight size={17} aria-hidden="true" />
              </span>
              <span className="ranking-preview-card__list">
                {topEntries.map((entry, index) => (
                  <span className="ranking-preview-row" key={entry.name}>
                    <em>{index + 1}</em>
                    <span>{entry.name}</span>
                    <strong>{entry.metric}</strong>
                  </span>
                ))}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function MilkTeaCup() {
  const cupRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".bubble", {
          y: (index) => (index % 2 === 0 ? -10 : -16),
          duration: 2.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          stagger: 0.18,
        });
        gsap.fromTo(
          ".cup-shine",
          { xPercent: -55, autoAlpha: 0.35 },
          { xPercent: 55, autoAlpha: 0.75, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut" },
        );
      });

      return () => mm.revert();
    },
    { scope: cupRef },
  );

  return (
    <div className="milk-tea-art" ref={cupRef} aria-hidden="true">
      <span className="straw" />
      <span className="cup-lid" />
      <span className="cup-body">
        <span className="tea-fill" />
        <span className="cup-shine" />
        <span className="bubble bubble-one" />
        <span className="bubble bubble-two" />
        <span className="bubble bubble-three" />
        <span className="bubble bubble-four" />
      </span>
      <span className="cup-base" />
    </div>
  );
}

function MetricTile({ icon: Icon, label, value }) {
  return (
    <article className="metric-tile">
      <Icon size={18} aria-hidden="true" />
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

function RankingsView({ activeTabId, onTabChange }) {
  const rootRef = useRef(null);
  const activeTab = rankingTabs.find((tab) => tab.id === activeTabId) || rankingTabs[0];
  const ActiveIcon = rankingIcons[activeTab.id] || Trophy;

  useViewEntrance(rootRef, [activeTabId]);

  return (
    <section className="view rankings-view" ref={rootRef}>
      <PageHeader eyebrow="新品排行榜" title="按你关心的方式排序" icon={Trophy} meta="排行榜" />

      <section className="rank-tabbar" aria-label="排行榜分类" data-reveal>
        {rankingTabs.map((tab) => {
          const Icon = rankingIcons[tab.id] || Trophy;
          const isActive = activeTab.id === tab.id;

          return (
            <button
              className={isActive ? "is-active" : ""}
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              aria-pressed={isActive}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </section>

      <section className="rank-summary" data-reveal>
        <ActiveIcon size={20} aria-hidden="true" />
        <div>
          <h2>{activeTab.label}</h2>
          <p>{activeTab.summary}</p>
        </div>
      </section>

      <section className="ranking-list" aria-label={activeTab.label}>
        {activeTab.entries.map((entry, index) => (
          <article className="ranking-card" key={`${activeTab.id}-${entry.name}`} data-reveal>
            <span className="rank-number">{String(index + 1).padStart(2, "0")}</span>
            <div className="ranking-card__main">
              <div className="ranking-card__title">
                <div>
                  <h2>{entry.name}</h2>
                  <p>{entry.brand}</p>
                </div>
                <span>{entry.price}</span>
              </div>
              <p>{entry.reason}</p>
              <TagRow tags={entry.tags} />
            </div>
            <div className="rank-metric">
              <span>{activeTab.metricLabel}</span>
              <strong>{entry.metric}</strong>
              <em>{entry.trend}</em>
            </div>
          </article>
        ))}
      </section>
    </section>
  );
}

function NearbyView() {
  const rootRef = useRef(null);
  const [status, setStatus] = useState(AMAP_KEY ? "idle" : "needs-key");
  const [stores, setStores] = useState([]);
  const [message, setMessage] = useState(AMAP_KEY ? "正在准备附近奶茶店搜索" : "缺少高德地图 Key");
  const [originLabel, setOriginLabel] = useState("");
  const hasAutoSearchedRef = useRef(false);

  useViewEntrance(rootRef, [status, stores.length]);

  const externalSearchUrl = "https://uri.amap.com/search?keyword=%E5%A5%B6%E8%8C%B6";

  const searchNearby = async () => {
    if (!AMAP_KEY) {
      setStatus("needs-key");
      setMessage("请在 .env.local 配置 VITE_AMAP_KEY 后重启开发服务。");
      return;
    }

    if (!navigator.geolocation) {
      setStatus("error");
      setMessage("当前浏览器不支持定位，先用高德地图搜索附近奶茶店。");
      return;
    }

    setStatus("loading");
    setMessage("正在定位并搜索 3 公里内的奶茶店");

    try {
      if (AMAP_SECURITY_JS_CODE) {
        window._AMapSecurityConfig = { securityJsCode: AMAP_SECURITY_JS_CODE };
      }

      const position = await getBrowserPosition();
      const { longitude, latitude } = position.coords;
      const AMap = await AMapLoader.load({
        key: AMAP_KEY,
        version: "2.0",
        plugins: ["AMap.PlaceSearch"],
      });

      const pois = await searchMilkTeaPois(AMap, [longitude, latitude]);
      setStores(pois);
      setOriginLabel(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
      setStatus(pois.length > 0 ? "ready" : "empty");
      setMessage(pois.length > 0 ? `找到 ${pois.length} 家附近奶茶店` : "附近 3 公里暂时没有搜索结果");
    } catch (error) {
      setStores([]);
      setStatus("error");
      setMessage(getLocationErrorMessage(error));
    }
  };

  useEffect(() => {
    if (!AMAP_KEY || hasAutoSearchedRef.current) return;
    hasAutoSearchedRef.current = true;
    searchNearby();
  }, []);

  return (
    <section className="view nearby-view" ref={rootRef}>
      <PageHeader eyebrow="附近奶茶店" title="找离你最近的一杯" icon={MapPin} meta="附近门店" />

      <section className={`nearby-status is-${status}`} data-reveal>
        <StatusIcon status={status} />
        <div>
          <h2>{status === "ready" ? "附近搜索完成" : "附近搜索"}</h2>
          <p>{message}</p>
          {originLabel ? <span>定位点 {originLabel}</span> : null}
        </div>
      </section>

      <div className="nearby-actions" data-reveal>
        <button className="primary-button" type="button" onClick={searchNearby} disabled={status === "loading"}>
          {status === "loading" ? <LoaderCircle size={17} aria-hidden="true" /> : <LocateFixed size={17} aria-hidden="true" />}
          <span>{status === "loading" ? "搜索中" : "重新定位"}</span>
        </button>
        <a className="secondary-link" href={externalSearchUrl} rel="noreferrer" target="_blank">
          <ExternalLink size={17} aria-hidden="true" />
          高德搜索
        </a>
      </div>

      {stores.length > 0 ? (
        <section className="store-list" aria-label="附近奶茶店">
          {stores.map((store, index) => (
            <article className="store-card" key={store.id || `${store.name}-${index}`} data-reveal>
              <span className="store-index">{index + 1}</span>
              <div>
                <h2>{store.name}</h2>
                <p>{store.address || "暂无详细地址"}</p>
                <span>{formatDistance(store.distance)} · {store.tel || "电话以地图为准"}</span>
              </div>
              <a href={store.link} rel="noreferrer" target="_blank" aria-label={`在高德地图查看${store.name}`}>
                <Navigation size={18} aria-hidden="true" />
              </a>
            </article>
          ))}
        </section>
      ) : (
        <section className="hint-list" aria-label="附近门店建议">
          {nearbySearchHints.map((hint) => (
            <article className="hint-card" key={hint} data-reveal>
              <MapPin size={17} aria-hidden="true" />
              <p>{hint}</p>
            </article>
          ))}
        </section>
      )}
    </section>
  );
}

function getBrowserPosition() {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      maximumAge: 60 * 1000,
      timeout: 12000,
    });
  });
}

function searchMilkTeaPois(AMap, center) {
  return new Promise((resolve, reject) => {
    const placeSearch = new AMap.PlaceSearch({
      city: "全国",
      pageSize: 10,
      pageIndex: 1,
      type: "餐饮服务",
      extensions: "all",
    });

    placeSearch.searchNearBy("奶茶", center, 3000, (status, result) => {
      if (status !== "complete") {
        reject(new Error(result?.info || "高德地图搜索失败"));
        return;
      }

      const pois = result?.poiList?.pois || [];
      resolve(
        pois.map((poi) => ({
          id: poi.id,
          name: poi.name,
          address: poi.address,
          tel: poi.tel,
          distance: poi.distance,
          link: `https://uri.amap.com/marker?position=${poi.location?.lng},${poi.location?.lat}&name=${encodeURIComponent(poi.name)}`,
        })),
      );
    });
  });
}

function getLocationErrorMessage(error) {
  if (error?.code === 1) return "定位权限被拒绝，可以改用高德地图搜索附近奶茶店。";
  if (error?.code === 2) return "暂时无法获取当前位置，可以稍后重试。";
  if (error?.code === 3) return "定位超时，可以稍后重试或打开高德地图搜索。";
  return error?.message || "附近搜索暂时不可用。";
}

function StatusIcon({ status }) {
  if (status === "loading") return <LoaderCircle className="spin" size={22} aria-hidden="true" />;
  if (status === "ready") return <Store size={22} aria-hidden="true" />;
  if (status === "needs-key" || status === "error") return <AlertCircle size={22} aria-hidden="true" />;
  return <MapPin size={22} aria-hidden="true" />;
}

function formatDistance(distance) {
  const meters = Number(distance);
  if (!Number.isFinite(meters)) return "距离以地图为准";
  if (meters >= 1000) return `${(meters / 1000).toFixed(1)}km`;
  return `${Math.round(meters)}m`;
}

function RecipesView() {
  const rootRef = useRef(null);
  useViewEntrance(rootRef, []);

  return (
    <section className="view recipes-view" ref={rootRef}>
      <PageHeader eyebrow="在家做奶茶" title="把门店口味搬回家" icon={CookingPot} meta="家庭奶茶" />

      <section className="recipe-list" aria-label="奶茶配方">
        {homemadeRecipes.map((recipe, index) => (
          <article className="recipe-card" key={recipe.name} data-reveal>
            <div className="recipe-card__top">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2>{recipe.name}</h2>
                <p>{recipe.taste}</p>
              </div>
            </div>
            <div className="recipe-meta">
              <span><Clock3 size={15} aria-hidden="true" />{recipe.time}</span>
              <span><Sparkles size={15} aria-hidden="true" />{recipe.difficulty}</span>
            </div>
            <div className="ingredient-grid">
              {recipe.ingredients.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <ol className="step-list">
              {recipe.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <TagRow tags={recipe.tags} />
          </article>
        ))}
      </section>
    </section>
  );
}

function VideosView() {
  const rootRef = useRef(null);
  useViewEntrance(rootRef, []);

  return (
    <section className="view videos-view" ref={rootRef}>
      <PageHeader eyebrow="奶茶热门视频" title="看完再决定喝哪杯" icon={Video} meta="热门视频" />

      <section className="video-list" aria-label="热门视频">
        {hotVideos.map((video) => (
          <article className="video-card" key={video.title} data-reveal>
            <a className="video-thumb" href={video.link} rel="noreferrer" target="_blank" aria-label={`打开${video.title}`}>
              <Play size={28} aria-hidden="true" />
              <span>{video.duration}</span>
            </a>
            <div className="video-card__body">
              <div className="video-card__meta">
                <span>{video.platform}</span>
                <span>{video.views}</span>
              </div>
              <h2>{video.title}</h2>
              <p>{video.summary}</p>
              <div className="video-footer">
                <span><Heart size={15} aria-hidden="true" />{video.creator}</span>
                <a href={video.link} rel="noreferrer" target="_blank">
                  查看
                  <ChevronRight size={16} aria-hidden="true" />
                </a>
              </div>
              <TagRow tags={video.tags} />
            </div>
          </article>
        ))}
      </section>
    </section>
  );
}

function TagRow({ tags }) {
  return (
    <div className="tag-row">
      {tags.map((tag) => (
        <span className="tag" key={tag}>{tag}</span>
      ))}
    </div>
  );
}

function BottomNav({ active, onChange }) {
  return (
    <nav className="bottom-nav" aria-label="主要导航">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.id;

        return (
          <button
            className={isActive ? "is-active" : ""}
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            aria-current={isActive ? "page" : undefined}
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
