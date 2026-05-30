import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  BookOpenText,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  CupSoda,
  Droplets,
  GlassWater,
  Heart,
  Home,
  Leaf,
  ListChecks,
  Milk,
  PackageCheck,
  Scale,
  Sparkles,
  Star,
  Thermometer,
  Timer,
  Utensils,
  Waves,
  Wrench,
} from "lucide-react";
import catImage from "./assets/jasmine-cat.jpg";
import {
  articleRecommendations,
  courseIntro,
  courseMetrics,
  flavorNotes,
  ingredients,
  recipeSteps,
  reviews,
  tools,
} from "./data/tea.js";

gsap.registerPlugin(useGSAP);

const navItems = [
  { id: "overview", label: "总览", icon: Home },
  { id: "tools", label: "工具", icon: Wrench },
  { id: "ingredients", label: "材料", icon: PackageCheck },
  { id: "steps", label: "步骤", icon: ListChecks },
  { id: "articles", label: "阅读", icon: BookOpenText },
];

const toolIconMap = {
  scale: Scale,
  cup: GlassWater,
  filter: Droplets,
  shaker: CupSoda,
  spoon: Utensils,
  glass: GlassWater,
};

const ingredientIconMap = {
  leaf: Leaf,
  water: Thermometer,
  milk: Milk,
  sparkles: Sparkles,
  ice: Droplets,
};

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
          duration: 0.62,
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
  const [activeScreen, setActiveScreen] = useState("overview");

  return (
    <div className="app-shell">
      <main className="app-main">
        {activeScreen === "overview" ? (
          <OverviewView onStart={() => setActiveScreen("steps")} />
        ) : activeScreen === "tools" ? (
          <ToolsView />
        ) : activeScreen === "ingredients" ? (
          <IngredientsView />
        ) : activeScreen === "steps" ? (
          <StepsView />
        ) : (
          <ArticlesView />
        )}
      </main>
      <BottomNav activeScreen={activeScreen} onChange={setActiveScreen} />
    </div>
  );
}

function OverviewView({ onStart }) {
  const rootRef = useRef(null);
  useViewEntrance(rootRef, []);

  return (
    <section className="view-stack overview-view animated-view" ref={rootRef}>
      <header className="hero-card" data-animate>
        <div className="hero-card__copy">
          <p className="eyebrow">茉莉奶绿课</p>
          <h1>{courseIntro.title}</h1>
          <p>{courseIntro.subtitle}</p>
          <div className="hero-actions">
            <button className="primary-action" type="button" onClick={onStart}>
              <ListChecks size={18} aria-hidden="true" />
              开始教学
            </button>
            <span className="rating-pill" aria-label={`评分 ${courseIntro.rating}`}>
              <Star size={16} fill="currentColor" aria-hidden="true" />
              {courseIntro.rating}
            </span>
          </div>
        </div>
        <CatHero />
      </header>

      <section className="metric-grid" aria-label="课程摘要" data-animate>
        {courseMetrics.map((metric) => (
          <article className="metric-card" key={metric.label}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </article>
        ))}
      </section>

      <section className="teacher-note" data-animate>
        <CatBadge />
        <div>
          <p className="eyebrow">小猫评价</p>
          <h2>花香清楚，奶感顺滑，新手也能稳定复刻。</h2>
          <p>{courseIntro.quote}</p>
        </div>
      </section>

      <section className="review-panel" data-animate>
        <div className="section-title">
          <div>
            <p className="eyebrow">大家怎么说</p>
            <h2>{courseIntro.reviewCount} 条学习评价</h2>
          </div>
          <Heart size={22} aria-hidden="true" />
        </div>
        <div className="review-list">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <div>
                <strong>{review.name}</strong>
                <span>{review.score}</span>
              </div>
              <p>{review.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="flavor-panel" data-animate>
        <div className="section-title">
          <div>
            <p className="eyebrow">风味目标</p>
            <h2>做出一杯不苦不腻的奶绿</h2>
          </div>
          <Sparkles size={22} aria-hidden="true" />
        </div>
        <div className="flavor-list">
          {flavorNotes.map((note) => (
            <p key={note}>
              <CheckCircle2 size={17} aria-hidden="true" />
              <span>{note}</span>
            </p>
          ))}
        </div>
      </section>
    </section>
  );
}

function ToolsView() {
  const rootRef = useRef(null);
  useViewEntrance(rootRef, []);

  return (
    <section className="view-stack animated-view" ref={rootRef}>
      <CourseHeader eyebrow="准备相关工具" title="先把小猫的茶台摆整齐">
        <p>这些工具都可以家用替代，关键是量准、滤干净、混合均匀。</p>
      </CourseHeader>

      <section className="tool-grid" aria-label="制作茉莉奶绿需要的工具">
        {tools.map((tool) => {
          const Icon = toolIconMap[tool.icon] || Wrench;

          return (
            <article className="tool-card" key={tool.id} data-animate>
              <span className="icon-tile">
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h2>{tool.name}</h2>
                <strong>{tool.role}</strong>
                <p>{tool.detail}</p>
              </div>
            </article>
          );
        })}
      </section>
    </section>
  );
}

function IngredientsView() {
  const rootRef = useRef(null);
  useViewEntrance(rootRef, []);

  return (
    <section className="view-stack animated-view" ref={rootRef}>
      <CourseHeader eyebrow="准备材料" title="一杯茉莉奶绿的清爽比例">
        <p>按这个比例会偏清爽，喜欢浓一点可以只增加茶叶，不延长闷泡时间。</p>
      </CourseHeader>

      <section className="ratio-board" data-animate aria-label="推荐比例">
        <div>
          <p className="eyebrow">基础比例</p>
          <h2>茶汤 220ml + 牛奶 180ml + 甜味 18-25g</h2>
        </div>
        <div className="ratio-line" aria-hidden="true">
          <span className="ratio-line__tea" />
          <span className="ratio-line__milk" />
          <span className="ratio-line__sweet" />
        </div>
      </section>

      <section className="ingredient-list" aria-label="茉莉奶绿材料清单">
        {ingredients.map((ingredient) => {
          const Icon = ingredientIconMap[ingredient.icon] || Leaf;

          return (
            <article className="ingredient-card" key={ingredient.id} data-animate>
              <div className="ingredient-card__top">
                <span className="icon-tile icon-tile--soft">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <span>{ingredient.stage}</span>
              </div>
              <h2>{ingredient.name}</h2>
              <strong>{ingredient.amount}</strong>
              <p>{ingredient.note}</p>
            </article>
          );
        })}
      </section>
    </section>
  );
}

function StepsView() {
  const rootRef = useRef(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = recipeSteps[activeStepIndex];
  const isFirstStep = activeStepIndex === 0;
  const isLastStep = activeStepIndex === recipeSteps.length - 1;
  const progress = `${((activeStepIndex + 1) / recipeSteps.length) * 100}%`;

  useViewEntrance(rootRef, []);

  return (
    <section className="view-stack steps-view animated-view" ref={rootRef}>
      <CourseHeader eyebrow="具体步骤教学" title="跟着小猫一步步摇出奶绿">
        <p>每一步都配有动画提示，先看当前目标，再按进度切换。</p>
      </CourseHeader>

      <section className="lesson-panel" data-animate>
        <div className="lesson-status">
          <span>{`${activeStep.kicker} / 共 ${recipeSteps.length} 步`}</span>
          <strong>{activeStep.duration}</strong>
        </div>
        <div className="progress-track" aria-hidden="true">
          <span style={{ width: progress }} />
        </div>

        <div className="step-tabs" aria-label="步骤进度">
          {recipeSteps.map((step, index) => (
            <button
              className={index === activeStepIndex ? "is-active" : ""}
              key={step.id}
              type="button"
              onClick={() => setActiveStepIndex(index)}
              aria-current={index === activeStepIndex ? "step" : undefined}
              aria-label={`查看${step.title}`}
            >
              {String(index + 1).padStart(2, "0")}
            </button>
          ))}
        </div>

        <article className="step-copy" aria-live="polite">
          <div>
            <p className="eyebrow">{activeStep.kicker}</p>
            <h2>{activeStep.title}</h2>
          </div>
          <p>{activeStep.detail}</p>
          <div className="check-list" aria-label={`${activeStep.title}检查点`}>
            {activeStep.checklist.map((item) => (
              <span key={item}>
                <CheckCircle2 size={16} aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </article>

        <div className="lesson-controls">
          <button
            className="secondary-action"
            type="button"
            onClick={() => setActiveStepIndex((index) => Math.max(index - 1, 0))}
            disabled={isFirstStep}
          >
            <ChevronLeft size={18} aria-hidden="true" />
            上一步
          </button>
          <button
            className="primary-action"
            type="button"
            onClick={() => setActiveStepIndex((index) => Math.min(index + 1, recipeSteps.length - 1))}
            disabled={isLastStep}
          >
            {isLastStep ? "已完成" : "下一步"}
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </section>

      <MilkGreenAnimation step={activeStep} />
    </section>
  );
}

function ArticlesView() {
  const rootRef = useRef(null);
  useViewEntrance(rootRef, []);

  return (
    <section className="view-stack animated-view" ref={rootRef}>
      <CourseHeader eyebrow="相关文章推荐" title="课后继续把奶绿调好喝">
        <p>小猫挑了几篇最适合接着看的主题，先从茶底和比例开始。</p>
      </CourseHeader>

      <section className="article-list" aria-label="茉莉奶绿相关文章推荐">
        {articleRecommendations.map((article, index) => (
          <article className="article-card" key={article.id} data-animate>
            <span className="article-card__index">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p className="eyebrow">{article.kicker} · {article.readTime}</p>
              <h2>{article.title}</h2>
              <p>{article.summary}</p>
              <div className="tag-row">
                {article.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
    </section>
  );
}

function CourseHeader({ eyebrow, title, children }) {
  return (
    <header className="page-header" data-animate>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {children}
      </div>
      <CatBadge />
    </header>
  );
}

function CatHero() {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".cat-photo, .jasmine-petal, .steam-thread", { clearProps: "all" });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".cat-photo", {
          autoAlpha: 0,
          scale: 0.96,
          y: 14,
          duration: 0.72,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
        });
        gsap.to(".jasmine-petal", {
          y: (index) => (index % 2 === 0 ? -10 : 8),
          x: (index) => (index % 2 === 0 ? 7 : -5),
          rotation: (index) => (index % 2 === 0 ? 8 : -9),
          duration: 3.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          stagger: 0.22,
        });
        gsap.fromTo(
          ".steam-thread",
          { autoAlpha: 0.24, y: 10, scaleY: 0.82 },
          {
            autoAlpha: 0.72,
            y: -16,
            scaleY: 1.12,
            duration: 2.5,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            stagger: 0.28,
          },
        );
      });

      return () => mm.revert();
    },
    { scope: heroRef, dependencies: [] },
  );

  return (
    <div className="cat-hero" ref={heroRef} aria-label={`${courseIntro.teacher}主角图`}>
      <img className="cat-photo" src={catImage} alt="手捧茶碗的黑白小猫" />
      <span className="jasmine-petal jasmine-petal--one" />
      <span className="jasmine-petal jasmine-petal--two" />
      <span className="jasmine-petal jasmine-petal--three" />
      <span className="steam-thread steam-thread--one" />
      <span className="steam-thread steam-thread--two" />
      <span className="steam-thread steam-thread--three" />
    </div>
  );
}

function CatBadge() {
  return (
    <span className="cat-badge" aria-label={courseIntro.teacher}>
      <img src={catImage} alt="" aria-hidden="true" />
    </span>
  );
}

function MilkGreenAnimation({ step }) {
  const demoRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".demo-cup, .tea-stream, .milk-stream, .demo-ripple, .demo-steam span, .demo-leaf", {
          clearProps: "all",
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".demo-caption", {
          autoAlpha: 0,
          y: 10,
          duration: 0.36,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
        });

        if (step.animation === "steam") {
          gsap.fromTo(
            ".demo-steam span",
            { autoAlpha: 0, y: 10, scaleY: 0.8 },
            { autoAlpha: 0.72, y: -10, scaleY: 1.1, duration: 0.7, ease: "sine.out", stagger: 0.1 },
          );
        }

        if (step.animation === "pour" || step.animation === "filter") {
          gsap.fromTo(
            ".tea-stream",
            { autoAlpha: 0, scaleY: 0, transformOrigin: "top center" },
            { autoAlpha: 0.82, scaleY: 1, duration: 0.56, ease: "power2.out" },
          );
          gsap.from(".demo-leaf", {
            autoAlpha: 0,
            y: -12,
            rotation: -12,
            duration: 0.45,
            ease: "power2.out",
            stagger: 0.07,
            clearProps: "transform,opacity,visibility",
          });
        }

        if (step.animation === "milk") {
          gsap.fromTo(
            ".milk-stream",
            { autoAlpha: 0, scaleY: 0, transformOrigin: "top center" },
            { autoAlpha: 0.88, scaleY: 1, duration: 0.58, ease: "power2.out" },
          );
        }

        if (step.animation === "shake") {
          gsap.to(".demo-cup", {
            x: 8,
            rotation: 2,
            duration: 0.08,
            ease: "power1.inOut",
            repeat: 9,
            yoyo: true,
          });
        }

        if (step.animation === "serve") {
          gsap.fromTo(
            ".demo-ripple",
            { autoAlpha: 0.56, scale: 0.82 },
            { autoAlpha: 0, scale: 1.28, duration: 0.86, ease: "sine.out", repeat: 1, stagger: 0.16 },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: demoRef, dependencies: [step.id] },
  );

  return (
    <section className={`demo-panel is-${step.animation}`} ref={demoRef} data-animate aria-label="步骤动画演示">
      <div className="section-title">
        <div>
          <p className="eyebrow">动画提示</p>
          <h2>{step.title}</h2>
        </div>
        <Waves size={22} aria-hidden="true" />
      </div>

      <div className="demo-body">
        <div className="demo-stage" aria-hidden="true">
          <CatBadge />
          <Leaf className="demo-leaf demo-leaf--one" size={24} />
          <Leaf className="demo-leaf demo-leaf--two" size={19} />
          <span className="tea-stream" />
          <span className="milk-stream" />
          <div className="demo-steam">
            <span />
            <span />
            <span />
          </div>
          <div className="demo-cup">
            <span className="demo-ripple" />
            <span className="demo-ripple" />
            <span className="demo-liquid" />
          </div>
          <span className="demo-saucer" />
        </div>
        <div className="demo-caption">
          <span>{step.kicker}</span>
          <p>{step.detail}</p>
        </div>
      </div>
    </section>
  );
}

function BottomNav({ activeScreen, onChange }) {
  return (
    <nav className="bottom-nav" aria-label="茉莉奶绿教学导航">
      {navItems.map(({ id, label, icon: Icon }) => {
        const isActive = id === activeScreen;

        return (
          <button
            className={isActive ? "is-active" : ""}
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-current={isActive ? "page" : undefined}
          >
            <Icon size={20} aria-hidden="true" />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export default App;
