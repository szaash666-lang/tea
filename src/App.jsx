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
  Gift,
  Home,
  Leaf,
  MapPinned,
  Scale,
  Sparkles,
  Thermometer,
  Timer,
  Waves,
  X,
} from "lucide-react";
import { getTeaRecommendation, mapRegions, teaProfiles } from "./data/tea.js";

gsap.registerPlugin(useGSAP);

const navItems = [
  { id: "home", label: "今日茶", icon: Home },
  { id: "map", label: "茶地图", icon: MapPinned },
  { id: "cards", label: "茶卡", icon: BookOpenText },
  { id: "quiz", label: "茶测", icon: Sparkles },
  { id: "gift", label: "送茶", icon: Gift },
];

const teaQuizQuestions = [
  {
    id: "mood",
    title: "今天你想要什么感觉？",
    options: [
      { label: "清爽醒神", scores: { longjing: 3, biluochun: 2, jasmine: 1 } },
      { label: "花香轻盈", scores: { jasmine: 3, "white-peony-cold": 2, dancong: 1 } },
      { label: "温暖安定", scores: { dianhong: 3, "aged-white": 2, "ripe-puer": 1 } },
      { label: "层次浓郁", scores: { yancha: 3, dancong: 2, "ripe-puer": 1 } },
    ],
  },
  {
    id: "taste",
    title: "你更偏好的口感是？",
    options: [
      { label: "清甜轻盈", scores: { biluochun: 3, longjing: 2, jasmine: 1 } },
      { label: "香高回甘", scores: { dancong: 3, yancha: 2, jasmine: 1 } },
      { label: "厚实醇和", scores: { "ripe-puer": 3, yancha: 2, "aged-white": 1 } },
      { label: "柔软低刺激", scores: { "white-peony-cold": 3, "aged-white": 2, dianhong: 1 } },
    ],
  },
  {
    id: "scene",
    title: "你准备在什么场景喝？",
    options: [
      { label: "早晨开工", scores: { longjing: 3, biluochun: 2, dianhong: 1 } },
      { label: "午后放松", scores: { "white-peony-cold": 3, yancha: 2, longjing: 1 } },
      { label: "傍晚聊天", scores: { dancong: 3, yancha: 2, jasmine: 1 } },
      { label: "夜里慢下来", scores: { "aged-white": 3, "ripe-puer": 2, dianhong: 1 } },
    ],
  },
  {
    id: "brew",
    title: "你想用哪种方式冲泡？",
    options: [
      { label: "玻璃杯简单泡", scores: { longjing: 3, biluochun: 2, jasmine: 1 } },
      { label: "盖碗认真泡", scores: { yancha: 3, dancong: 2, dianhong: 1 } },
      { label: "冷泡随身喝", scores: { "white-peony-cold": 3, jasmine: 2, biluochun: 1 } },
      { label: "慢煮热热喝", scores: { "aged-white": 3, "ripe-puer": 2, dianhong: 1 } },
    ],
  },
  {
    id: "aroma",
    title: "你最想闻到哪种香气？",
    options: [
      { label: "豆香、嫩栗香", scores: { longjing: 3, biluochun: 2, jasmine: 1 } },
      { label: "茉莉、花果香", scores: { jasmine: 3, dancong: 2, "white-peony-cold": 1 } },
      { label: "焙火、果木香", scores: { yancha: 3, "ripe-puer": 2, dancong: 1 } },
      { label: "枣香、木质香", scores: { "aged-white": 3, "ripe-puer": 2, dianhong: 1 } },
    ],
  },
];

const giftScenes = [
  {
    id: "parents",
    label: "父母",
    headline: "送一份温润踏实的日常照顾",
    primaryTeaId: "aged-white",
    primaryReason: "陈皮老白茶温和甜润，适合饭后或夜里慢慢煮，送给父母更像一份可以每天使用的陪伴。",
    giftLine: "这款茶适合慢煮，饭后一起喝会很舒服，也不用泡得太浓。",
    alternatives: [
      { teaId: "dianhong", reason: "甜香明显，早晨或早餐旁很友好。" },
      { teaId: "ripe-puer", reason: "汤感厚实，适合喜欢醇和口感的人。" },
    ],
  },
  {
    id: "teacher",
    label: "老师",
    headline: "送一杯清雅克制的感谢",
    primaryTeaId: "longjing",
    primaryReason: "明前龙井清爽干净，豆香和鲜爽感辨识度高，适合表达感谢又不过分张扬。",
    giftLine: "这款龙井香气清雅，备课或阅读时泡一杯很合适。",
    alternatives: [
      { teaId: "biluochun", reason: "春茶感更轻快，适合偏爱清甜的人。" },
      { teaId: "jasmine", reason: "花香亲切，接受度高，送礼不挑人。" },
    ],
  },
  {
    id: "client",
    label: "客户",
    headline: "送一份稳重有层次的体面",
    primaryTeaId: "yancha",
    primaryReason: "武夷岩茶有焙火香、岩韵和厚度，作为商务赠礼显得稳重，也有足够风味记忆点。",
    giftLine: "这款岩茶适合盖碗短泡，香气和汤感会一层层打开。",
    alternatives: [
      { teaId: "dancong", reason: "香气高扬，适合重视风味表现的客户。" },
      { teaId: "ripe-puer", reason: "醇厚耐泡，适合偏成熟稳重的场合。" },
    ],
  },
  {
    id: "partner",
    label: "伴侣",
    headline: "送一份轻盈柔软的小仪式",
    primaryTeaId: "jasmine",
    primaryReason: "茉莉花茶香气轻扬、入口清甜，适合做成日常的小惊喜，氛围感温柔但不厚重。",
    giftLine: "想你的时候可以泡一杯，花香会让房间安静下来。",
    alternatives: [
      { teaId: "white-peony-cold", reason: "冷泡清凉柔软，适合夏天或随身杯。" },
      { teaId: "dancong", reason: "花蜜香和果香更有层次，适合一起慢慢品。" },
    ],
  },
  {
    id: "friend",
    label: "朋友",
    headline: "送一款轻松好喝的分享茶",
    primaryTeaId: "white-peony-cold",
    primaryReason: "冷泡白牡丹清凉、柔软、低负担，适合朋友聚会或随手分享，不需要复杂茶具也能好喝。",
    giftLine: "这款可以冷泡，放冰箱几个小时就很好喝，聚会带一瓶刚好。",
    alternatives: [
      { teaId: "dancong", reason: "香气更活泼，适合边聊边泡。" },
      { teaId: "longjing", reason: "清爽耐喝，适合工作日分享。" },
    ],
  },
];

function formatClock(date) {
  return new Intl.DateTimeFormat("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

function getTeaById(teaId) {
  return teaProfiles.find((tea) => tea.id === teaId) || teaProfiles[0];
}

function getQuizResult(selectedAnswers) {
  const scoreByTeaId = new Map();

  selectedAnswers.forEach((optionIndex, questionIndex) => {
    const option = teaQuizQuestions[questionIndex]?.options[optionIndex];

    if (!option) return;

    Object.entries(option.scores).forEach(([teaId, score]) => {
      scoreByTeaId.set(teaId, (scoreByTeaId.get(teaId) || 0) + score);
    });
  });

  const [bestMatch] = teaProfiles
    .map((tea, index) => ({
      index,
      score: scoreByTeaId.get(tea.id) || 0,
      tea,
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index);

  return bestMatch?.tea || teaProfiles[0];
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
  const goCards = () => setScreen("cards");
  const goQuiz = () => setScreen("quiz");
  const goGift = () => setScreen("gift");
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
            ) : screen === "map" ? (
              <TeaMap
                activeRegion={activeRegion}
                activeRegionId={activeRegionId}
                onSelectRegion={setActiveRegionId}
              />
            ) : screen === "cards" ? (
              <TeaCardsView />
            ) : screen === "quiz" ? (
              <TeaQuizView />
            ) : (
              <TeaGiftView />
            )}
          </main>
          <BottomNav
            active={screen}
            onCards={goCards}
            onGift={goGift}
            onHome={goHome}
            onMap={goMap}
            onQuiz={goQuiz}
          />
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
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const steps = tea.brew.steps.length > 0 ? tea.brew.steps : [tea.brew.tips];
  const lastStepIndex = steps.length - 1;
  const currentStepIndex = Math.min(activeStepIndex, lastStepIndex);

  useViewEntrance(rootRef, [tea.id]);

  useEffect(() => {
    setActiveStepIndex(0);
  }, [tea.id]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".brew-summary__item.is-featured",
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

  const goPreviousStep = () => {
    setActiveStepIndex((index) => Math.max(index - 1, 0));
  };

  const goNextStep = () => {
    setActiveStepIndex((index) => Math.min(index + 1, lastStepIndex));
  };

  const selectStep = (stepIndex) => {
    setActiveStepIndex(Math.min(Math.max(stepIndex, 0), lastStepIndex));
  };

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

      <BrewSummary tea={tea} />

      <BrewingLesson
        activeStepIndex={currentStepIndex}
        onNext={goNextStep}
        onPrevious={goPreviousStep}
        onStepSelect={selectStep}
        steps={steps}
      />

      <BrewingStepDemo activeStepIndex={currentStepIndex} tea={tea} totalSteps={steps.length} />
    </main>
  );
}

function BrewSummary({ tea }) {
  const summaryItems = [
    { icon: Thermometer, label: "水温", value: tea.brew.water, featured: true },
    { icon: Scale, label: "投茶", value: tea.brew.leaf },
    { icon: Timer, label: "时间", value: tea.brew.steep, featured: true },
    { icon: Droplets, label: "茶具", value: tea.brew.ware },
  ];

  return (
    <section className="brew-summary" aria-label="冲泡参数摘要" data-animate>
      {summaryItems.map(({ icon: Icon, label, value, featured }) => (
        <article className={`brew-summary__item ${featured ? "is-featured" : ""}`} key={label}>
          <Icon size={16} aria-hidden="true" />
          <span>{label}</span>
          <strong>{value}</strong>
        </article>
      ))}
    </section>
  );
}

function BrewingLesson({ steps, activeStepIndex, onPrevious, onNext, onStepSelect }) {
  const lessonRef = useRef(null);
  const totalSteps = steps.length;
  const isFirstStep = activeStepIndex === 0;
  const isLastStep = activeStepIndex === totalSteps - 1;
  const progress = `${((activeStepIndex + 1) / totalSteps) * 100}%`;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".lesson-step-card", { autoAlpha: 1, y: 0, scale: 1, clearProps: "all" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".lesson-step-card", {
          autoAlpha: 0,
          y: 12,
          duration: 0.34,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
        });
        gsap.from(".lesson-step-number", {
          scale: 0.92,
          duration: 0.34,
          ease: "back.out(1.6)",
          clearProps: "transform",
        });
      });

      return () => mm.revert();
    },
    { scope: lessonRef, dependencies: [activeStepIndex] },
  );

  return (
    <section className="steps-section ritual-section brewing-lesson" ref={lessonRef} data-animate>
      <div className="section-title">
        <div>
          <p className="eyebrow">分步骤教学</p>
          <h2>跟着节奏冲泡</h2>
        </div>
        <Waves size={21} aria-hidden="true" />
      </div>

      <div className="lesson-status">
        <span>{`步骤 ${String(activeStepIndex + 1).padStart(2, "0")} / ${String(totalSteps).padStart(2, "0")}`}</span>
        <div className="lesson-progress" aria-hidden="true">
          <span style={{ width: progress }} />
        </div>
      </div>

      <div className="lesson-dots" aria-label="步骤进度">
        {steps.map((step, index) => (
          <button
            className={index === activeStepIndex ? "is-active" : ""}
            key={`${index}-${step}`}
            type="button"
            onClick={() => onStepSelect(index)}
            aria-current={index === activeStepIndex ? "step" : undefined}
            aria-label={`跳到第 ${index + 1} 步`}
          >
            {String(index + 1).padStart(2, "0")}
          </button>
        ))}
      </div>

      <article className="lesson-step-card" aria-live="polite">
        <span className="lesson-step-number">{String(activeStepIndex + 1).padStart(2, "0")}</span>
        <p>{steps[activeStepIndex]}</p>
      </article>

      <div className="lesson-controls">
        <button
          className="lesson-button lesson-button--secondary"
          type="button"
          onClick={onPrevious}
          disabled={isFirstStep}
          aria-label="查看上一步冲泡教学"
        >
          上一步
        </button>
        <button
          className="lesson-button lesson-button--primary"
          type="button"
          onClick={onNext}
          disabled={isLastStep}
          aria-label={isLastStep ? "已完成全部冲泡步骤" : "查看下一步冲泡教学"}
        >
          {isLastStep ? "完成" : "下一步"}
        </button>
      </div>
    </section>
  );
}

const demoStages = [
  {
    id: "warm",
    label: "温具醒杯",
    hint: "先让茶器暖起来，后续香气会更稳。",
  },
  {
    id: "pour",
    label: "投茶注水",
    hint: "茶叶入器后，用柔和水线把香气带出来。",
  },
  {
    id: "steep",
    label: "等待出汤",
    hint: "留意茶汤颜色和时间，让滋味慢慢展开。",
  },
  {
    id: "taste",
    label: "品饮续水",
    hint: "小口品饮，按这一泡的浓淡决定下一泡节奏。",
  },
];

function getDemoStage(activeStepIndex, totalSteps) {
  const ratio = totalSteps <= 1 ? 0 : activeStepIndex / (totalSteps - 1);

  if (ratio <= 0.2) return demoStages[0];
  if (ratio <= 0.5) return demoStages[1];
  if (ratio <= 0.78) return demoStages[2];
  return demoStages[3];
}

function BrewingStepDemo({ tea, activeStepIndex, totalSteps }) {
  const demoRef = useRef(null);
  const stage = getDemoStage(activeStepIndex, totalSteps);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          ".step-demo__caption, .step-demo__leaf, .step-demo__pour, .step-demo__ripple, .step-demo__steam-line",
          {
            clearProps: "all",
          },
        );
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".step-demo__caption", {
          autoAlpha: 0,
          y: 10,
          duration: 0.34,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
        });

        if (stage.id === "warm") {
          gsap.fromTo(
            ".step-demo__steam-line",
            { autoAlpha: 0, y: 8, scaleY: 0.8 },
            { autoAlpha: 0.7, y: -8, scaleY: 1.08, duration: 0.7, ease: "sine.out", stagger: 0.08 },
          );
        }

        if (stage.id === "pour") {
          gsap.fromTo(
            ".step-demo__pour",
            { autoAlpha: 0, scaleY: 0, transformOrigin: "top center" },
            { autoAlpha: 0.86, scaleY: 1, duration: 0.5, ease: "power2.out" },
          );
          gsap.from(".step-demo__leaf", {
            autoAlpha: 0,
            y: -10,
            rotation: -10,
            duration: 0.46,
            ease: "power2.out",
            stagger: 0.06,
            clearProps: "transform,opacity,visibility",
          });
        }

        if (stage.id === "steep") {
          gsap.fromTo(
            ".step-demo__ripple",
            { autoAlpha: 0.52, scale: 0.84 },
            { autoAlpha: 0, scale: 1.28, duration: 0.8, ease: "sine.out", repeat: 1, stagger: 0.14 },
          );
        }

        if (stage.id === "taste") {
          gsap.from(".step-demo__leaf", {
            autoAlpha: 0,
            y: 12,
            rotation: -8,
            duration: 0.42,
            ease: "back.out(1.5)",
            stagger: 0.08,
            clearProps: "transform,opacity,visibility",
          });
        }
      });

      return () => mm.revert();
    },
    { scope: demoRef, dependencies: [tea.id, activeStepIndex] },
  );

  return (
    <section
      className={`step-demo is-${stage.id}`}
      ref={demoRef}
      style={{ "--tea": tea.color, "--accent": tea.accent }}
      data-animate
      aria-label="步骤动画演示"
    >
      <div className="section-title">
        <div>
          <p className="eyebrow">动画演示</p>
          <h2>{stage.label}</h2>
        </div>
        <Leaf size={21} aria-hidden="true" />
      </div>

      <div className="step-demo__body">
        <div className="step-demo__stage" aria-hidden="true">
          <Leaf className="step-demo__leaf step-demo__leaf--one" size={24} />
          <Leaf className="step-demo__leaf step-demo__leaf--two" size={18} />
          <span className="step-demo__pour" />
          <div className="step-demo__steam">
            <span className="step-demo__steam-line" />
            <span className="step-demo__steam-line" />
            <span className="step-demo__steam-line" />
          </div>
          <div className="step-demo__cup">
            <span className="step-demo__ripple" />
            <span className="step-demo__ripple" />
            <span className="step-demo__surface" />
          </div>
          <span className="step-demo__saucer" />
        </div>
        <div className="step-demo__caption">
          <span>{`第 ${activeStepIndex + 1} 步演示`}</span>
          <p>{stage.hint}</p>
        </div>
      </div>
    </section>
  );
}

function TeaCardsView() {
  const rootRef = useRef(null);
  const [flippedCards, setFlippedCards] = useState(() => new Set());

  useViewEntrance(rootRef, []);

  const toggleCard = (teaId) => {
    setFlippedCards((current) => {
      const next = new Set(current);

      if (next.has(teaId)) {
        next.delete(teaId);
      } else {
        next.add(teaId);
      }

      return next;
    });
  };

  return (
    <main className="cards-view animated-view" ref={rootRef}>
      <header className="page-header" data-animate>
        <div>
          <p className="eyebrow">茶叶卡片</p>
          <h1>翻开每一种茶的风味</h1>
        </div>
      </header>

      <section className="tea-flip-grid" aria-label="茶叶翻转卡片">
        {teaProfiles.map((tea) => {
          const isFlipped = flippedCards.has(tea.id);

          return (
            <TeaFlipCard
              isFlipped={isFlipped}
              key={tea.id}
              onToggle={() => toggleCard(tea.id)}
              tea={tea}
            />
          );
        })}
      </section>
    </main>
  );
}

function TeaFlipCard({ tea, isFlipped, onToggle }) {
  return (
    <button
      className={`tea-flip-card ${isFlipped ? "is-flipped" : ""}`}
      type="button"
      onClick={onToggle}
      aria-label={`${isFlipped ? "收起" : "查看"}${tea.name}卡片信息`}
      aria-pressed={isFlipped}
      style={{ "--tea": tea.color, "--accent": tea.accent }}
      data-animate
    >
      <span className="tea-flip-card__inner">
        <span className="tea-flip-card__face tea-flip-card__front" aria-hidden={isFlipped}>
          <span className="tea-flip-card__topline">
            <span>{tea.category}</span>
            <span>{tea.origin}</span>
          </span>
          <span className="tea-flip-card__hero">
            <span className="tea-flip-card__leaf">
              <Leaf size={42} strokeWidth={1.55} aria-hidden="true" />
            </span>
            <span>
              <strong>{tea.name}</strong>
              <span>{tea.headline}</span>
            </span>
          </span>
          <span className="tag-row" aria-label={`${tea.name}风味标签`}>
            {tea.flavor.map((item) => (
              <span className="tag" key={item}>{item}</span>
            ))}
          </span>
        </span>

        <span className="tea-flip-card__face tea-flip-card__back" aria-hidden={!isFlipped}>
          <span className="tea-flip-card__topline">
            <span>冲泡摘要</span>
            <span>{tea.name}</span>
          </span>
          <span className="tea-flip-card__facts" aria-label={`${tea.name}冲泡参数`}>
            <span>
              <Thermometer size={15} aria-hidden="true" />
              {tea.brew.water}
            </span>
            <span>
              <Scale size={15} aria-hidden="true" />
              {tea.brew.leaf}
            </span>
            <span>
              <Timer size={15} aria-hidden="true" />
              {tea.brew.steep}
            </span>
            <span>
              <Droplets size={15} aria-hidden="true" />
              {tea.brew.ware}
            </span>
          </span>
          <span className="tea-flip-card__note">{tea.brew.tips}</span>
          <span className="tea-flip-card__culture">{tea.cultureNote}</span>
        </span>
      </span>
    </button>
  );
}

function TeaQuizView() {
  const rootRef = useRef(null);
  const [selectedAnswers, setSelectedAnswers] = useState(() => teaQuizQuestions.map(() => null));
  const answeredCount = selectedAnswers.filter((answer) => answer !== null).length;
  const isComplete = answeredCount === teaQuizQuestions.length;
  const resultTea = useMemo(
    () => (isComplete ? getQuizResult(selectedAnswers) : null),
    [isComplete, selectedAnswers],
  );

  useViewEntrance(rootRef, [isComplete ? "result" : "questions"]);

  const selectAnswer = (questionIndex, optionIndex) => {
    setSelectedAnswers((answers) =>
      answers.map((answer, index) => (index === questionIndex ? optionIndex : answer)),
    );
  };

  const resetQuiz = () => {
    setSelectedAnswers(teaQuizQuestions.map(() => null));
  };

  return (
    <main className="quiz-view animated-view" ref={rootRef}>
      <header className="page-header" data-animate>
        <div>
          <p className="eyebrow">五题茶测</p>
          <h1>测测你适合喝什么茶</h1>
        </div>
        <div className="quiz-count" aria-label={`已完成 ${answeredCount} 题，共 ${teaQuizQuestions.length} 题`}>
          <Sparkles size={16} aria-hidden="true" />
          <span>{answeredCount}/{teaQuizQuestions.length}</span>
        </div>
      </header>

      <section className="quiz-panel" data-animate>
        <div className="quiz-progress" aria-hidden="true">
          <span style={{ width: `${(answeredCount / teaQuizQuestions.length) * 100}%` }} />
        </div>
        <p>{isComplete ? "已经找到你的茶席气质。" : `还差 ${teaQuizQuestions.length - answeredCount} 题出结果`}</p>
      </section>

      <section className="quiz-question-list" aria-label="茶叶适配测试题目">
        {teaQuizQuestions.map((question, questionIndex) => (
          <article className="quiz-question" key={question.id} data-animate>
            <div className="quiz-question__header">
              <span>{String(questionIndex + 1).padStart(2, "0")}</span>
              <h2>{question.title}</h2>
            </div>
            <div className="quiz-options">
              {question.options.map((option, optionIndex) => {
                const isSelected = selectedAnswers[questionIndex] === optionIndex;

                return (
                  <button
                    className={`quiz-option ${isSelected ? "is-selected" : ""}`}
                    key={option.label}
                    type="button"
                    onClick={() => selectAnswer(questionIndex, optionIndex)}
                    aria-pressed={isSelected}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </article>
        ))}
      </section>

      {resultTea ? (
        <QuizResultCard
          answers={selectedAnswers}
          onReset={resetQuiz}
          tea={resultTea}
        />
      ) : null}
    </main>
  );
}

function QuizResultCard({ answers, onReset, tea }) {
  const selectedLabels = answers
    .map((optionIndex, questionIndex) => teaQuizQuestions[questionIndex].options[optionIndex]?.label)
    .filter(Boolean);

  return (
    <section
      className="quiz-result"
      style={{ "--tea": tea.color, "--accent": tea.accent }}
      data-animate
      aria-live="polite"
    >
      <div className="quiz-result__hero">
        <div className="quiz-result__leaf">
          <Leaf size={46} strokeWidth={1.55} aria-hidden="true" />
        </div>
        <div>
          <p className="eyebrow">你的适配茶</p>
          <h2>{tea.name}</h2>
          <span>{tea.category} · {tea.origin}</span>
        </div>
      </div>

      <p className="quiz-result__reason">{tea.reason}</p>

      <div className="tag-row" aria-label="你的测试关键词">
        {selectedLabels.map((label) => (
          <span className="tag" key={label}>{label}</span>
        ))}
      </div>

      <div className="quiz-result__brew" aria-label={`${tea.name}冲泡参数`}>
        <span>水温 <strong>{tea.brew.water}</strong></span>
        <span>时间 <strong>{tea.brew.steep}</strong></span>
        <span>茶具 <strong>{tea.brew.ware}</strong></span>
      </div>

      <button className="quiz-reset" type="button" onClick={onReset}>
        重新测试
      </button>
    </section>
  );
}

function TeaGiftView() {
  const rootRef = useRef(null);
  const [activeSceneId, setActiveSceneId] = useState(giftScenes[0].id);
  const activeScene = giftScenes.find((scene) => scene.id === activeSceneId) || giftScenes[0];
  const primaryTea = getTeaById(activeScene.primaryTeaId);

  useViewEntrance(rootRef, [activeSceneId]);

  return (
    <main className="gift-view animated-view" ref={rootRef}>
      <header className="page-header" data-animate>
        <div>
          <p className="eyebrow">送茶场景</p>
          <h1>按关系挑一份合适的茶</h1>
        </div>
      </header>

      <section className="gift-scene-tabs" aria-label="送茶关系对象" data-animate>
        {giftScenes.map((scene) => {
          const isActive = scene.id === activeSceneId;

          return (
            <button
              className={isActive ? "is-active" : ""}
              key={scene.id}
              type="button"
              onClick={() => setActiveSceneId(scene.id)}
              aria-pressed={isActive}
            >
              {scene.label}
            </button>
          );
        })}
      </section>

      <section
        className="gift-main-card"
        style={{ "--tea": primaryTea.color, "--accent": primaryTea.accent }}
        data-animate
        aria-live="polite"
      >
        <div className="gift-main-card__hero">
          <div className="gift-main-card__leaf">
            <Leaf size={50} strokeWidth={1.55} aria-hidden="true" />
          </div>
          <div>
            <p className="eyebrow">{activeScene.label}首选</p>
            <h2>{primaryTea.name}</h2>
            <span>{primaryTea.category} · {primaryTea.origin}</span>
          </div>
        </div>

        <div className="gift-copy">
          <strong>{activeScene.headline}</strong>
          <p>{activeScene.primaryReason}</p>
        </div>

        <div className="tag-row" aria-label={`${primaryTea.name}风味标签`}>
          {primaryTea.flavor.map((item) => (
            <span className="tag" key={item}>{item}</span>
          ))}
        </div>

        <blockquote className="gift-line">
          <span>送礼话术</span>
          <p>{activeScene.giftLine}</p>
        </blockquote>
      </section>

      <section className="gift-alt-section" data-animate>
        <div className="section-title">
          <div>
            <p className="eyebrow">备选茶</p>
            <h2>也适合送给{activeScene.label}</h2>
          </div>
          <Gift size={21} aria-hidden="true" />
        </div>

        <div className="gift-alt-list">
          {activeScene.alternatives.map((item) => {
            const tea = getTeaById(item.teaId);

            return (
              <article
                className="gift-alt-card"
                key={item.teaId}
                style={{ "--tea": tea.color, "--accent": tea.accent }}
              >
                <span className="gift-alt-card__mark">
                  <Leaf size={20} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <h3>{tea.name}</h3>
                  <p>{item.reason}</p>
                  <span>{tea.flavor.join(" · ")}</span>
                </div>
              </article>
            );
          })}
        </div>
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
          <p className="eyebrow">新茶上市</p>
          <h1>中国新茶上市地图</h1>
        </div>
      </header>

      <section className="map-panel" aria-label="中国新茶上市区域" data-animate>
        <ChinaNewTeaMap />
        {mapRegions.map((region) => (
          <button
            className={`map-marker ${region.id === activeRegionId ? "is-active" : ""}`}
            key={region.id}
            type="button"
            style={{ left: `${region.x}%`, top: `${region.y}%` }}
            onClick={() => selectRegion(region.id)}
            aria-label={`查看${region.name}新茶上市信息`}
          >
            <span className="marker-dot" />
            <span className="marker-label">{region.name}</span>
          </button>
        ))}
      </section>

      <section className="map-legend" aria-label="新茶上市摘要" data-animate>
        <CultureItem icon={Clock3} label="上市期" value={activeRegion.seasonWindow} />
        <CultureItem icon={Compass} label="尝鲜" value={activeRegion.routeHint} />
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
            aria-label="回到江浙春茶区"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <dl className="region-facts">
          <div>
            <dt>上市窗口</dt>
            <dd>{activeRegion.seasonWindow}</dd>
          </div>
          <div>
            <dt>茶类</dt>
            <dd>{activeRegion.teaType}</dd>
          </div>
        </dl>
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

function ChinaNewTeaMap() {
  return (
    <svg className="china-new-tea-map" viewBox="0 0 100 64" role="img" aria-label="插画式中国新茶地图">
      <rect width="100" height="64" rx="6" fill="#edf5f2" />
      <path
        d="M21 34c2-7 8-11 15-13 5-6 15-9 24-7 5 1 8 5 13 6 8 1 14 5 16 12 2 6-2 10-8 11-4 1-7 3-9 7-3 5-11 6-17 3-4-2-8-2-12 1-7 4-16 1-20-5-5-2-7-9-2-15Z"
        fill="#8bb98c"
      />
      <path
        d="M31 46c4 1 8 4 9 9 1 4-3 8-8 9-5-3-8-8-7-13 1-3 3-5 6-5Z"
        fill="#c79a5f"
      />
      <path
        d="M54 21c8-4 18-2 23 5 3 5 1 11-5 13-5 2-10 0-14 4-4 3-11 2-13-3-3-6 2-15 9-19Z"
        fill="#6da982"
      />
      <path
        d="M69 40c5 2 9 6 10 11 0 5-5 9-10 7-4-1-8-6-7-11 0-4 3-7 7-7Z"
        fill="#b57955"
      />
      <path
        d="M79 29c3 1 6 3 8 6 2 4-2 8-6 8-4-1-8-4-8-8 0-3 3-6 6-6Z"
        fill="#7ea9bf"
      />
      <AnimatedMapRoutes />
      <path
        d="M18 17c17-6 43-8 68 1"
        fill="none"
        stroke="#d3e2de"
        strokeDasharray="2 3"
        strokeLinecap="round"
      />
      <path
        d="M15 54c22-7 47-6 72 0"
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
        d="M36 49 C45 41 55 36 69 31 C74 30 80 31 85 35"
        fill="none"
        stroke="#cf7549"
        strokeWidth="0.9"
        strokeDasharray="4 3"
        strokeLinecap="round"
      />
      <path
        className="tea-route tea-route--secondary"
        d="M66 35 C69 41 72 46 73 56 C67 55 61 53 55 51"
        fill="none"
        stroke="#274f42"
        strokeWidth="0.7"
        strokeDasharray="3 3"
        strokeLinecap="round"
      />
      <circle cx="69" cy="31" r="1.2" fill="#f2cb6f" />
      <circle cx="73" cy="56" r="1" fill="#f2cb6f" />
      <circle cx="36" cy="49" r="1" fill="#f2cb6f" />
    </g>
  );
}

function BottomNav({ active, onHome, onMap, onCards, onQuiz, onGift }) {
  const handlers = {
    home: onHome,
    map: onMap,
    cards: onCards,
    quiz: onQuiz,
    gift: onGift,
  };

  return (
    <nav className="bottom-nav" aria-label="主要导航">
      {navItems.map((item) => {
        const Icon = item.icon;
        const handleClick = handlers[item.id];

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
