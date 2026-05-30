export const courseIntro = {
  title: "小猫教你做茉莉奶绿",
  subtitle: "用清亮茉莉茶底、顺滑牛奶和一点甜感，做一杯花香干净、不苦不腻的家用奶绿。",
  teacher: "茉莉小猫",
  rating: "4.9",
  reviewCount: "128",
  difficulty: "新手友好",
  time: "12-15 分钟",
  yield: "约 450ml",
  audience: "适合第一次做奶绿、想减少苦涩味、喜欢花香茶饮的人。",
  quote: "重点不是把茶泡浓，而是把茉莉香留住，再让牛奶把口感接顺。",
};

export const courseMetrics = [
  { label: "难度", value: courseIntro.difficulty },
  { label: "耗时", value: courseIntro.time },
  { label: "成品", value: courseIntro.yield },
];

export const reviews = [
  {
    name: "阿青",
    score: "5.0",
    text: "照着小猫的时间泡，茶底真的不苦，牛奶加进去还有茉莉香。",
  },
  {
    name: "小南",
    score: "4.8",
    text: "材料都很普通，但比例清楚，第一次做就有店里的感觉。",
  },
];

export const flavorNotes = [
  "茉莉香先出现，入口是清甜奶感。",
  "茶汤浓度比纯茶略高，但不能长时间闷泡。",
  "冰块最后加入，能让香气更明亮，也让奶绿更爽口。",
];

export const tools = [
  {
    id: "scale",
    icon: "scale",
    name: "电子秤",
    role: "控制茶叶、糖浆和冰块比例",
    detail: "精准到 1g 就足够，第一次做建议按克数来，成功率会更稳。",
  },
  {
    id: "measuring-cup",
    icon: "cup",
    name: "量杯",
    role: "确认热水和牛奶容量",
    detail: "透明量杯最方便，茶汤过滤后也能直接看颜色深浅。",
  },
  {
    id: "filter",
    icon: "filter",
    name: "茶滤",
    role: "滤掉茶叶和细碎茶末",
    detail: "过滤干净会让口感更顺，不容易喝到涩感和颗粒感。",
  },
  {
    id: "shaker",
    icon: "shaker",
    name: "雪克杯或密封杯",
    role: "让茶、奶、甜味快速融合",
    detail: "没有雪克杯也可以用带盖密封杯，摇之前一定确认盖紧。",
  },
  {
    id: "spoon",
    icon: "spoon",
    name: "搅拌勺",
    role: "溶解糖浆、辅助调味",
    detail: "热茶阶段先搅匀甜味，冷却后更不容易出现分层。",
  },
  {
    id: "serving-cup",
    icon: "glass",
    name: "成品杯",
    role: "装冰块和成品奶绿",
    detail: "350-500ml 的杯子都合适，杯口宽一些更适合加冰和倒奶绿。",
  },
];

export const ingredients = [
  {
    id: "jasmine-tea",
    icon: "leaf",
    name: "茉莉绿茶",
    amount: "6g",
    note: "用香气干净的茉莉花茶，不建议用陈味重或碎末太多的茶。",
    stage: "茶底",
  },
  {
    id: "hot-water",
    icon: "water",
    name: "热水",
    amount: "220ml / 85-88°C",
    note: "水温太高会让茶底发苦，烧开后静置 2-3 分钟再冲。",
    stage: "茶底",
  },
  {
    id: "milk",
    icon: "milk",
    name: "牛奶",
    amount: "180ml",
    note: "全脂牛奶更顺滑，低脂牛奶会更清爽。",
    stage: "奶感",
  },
  {
    id: "syrup",
    icon: "sparkles",
    name: "糖浆或蜂蜜",
    amount: "18-25g",
    note: "先从 18g 开始，喜欢甜一点再补到 25g。",
    stage: "甜度",
  },
  {
    id: "ice",
    icon: "ice",
    name: "冰块",
    amount: "120g",
    note: "用于快速降温和稀释，热饮版本可以不加。",
    stage: "口感",
  },
];

export const recipeSteps = [
  {
    id: "warm",
    title: "温杯醒茶",
    kicker: "第 1 步",
    duration: "1 分钟",
    animation: "steam",
    detail: "用少量热水温一下量杯和茶滤，倒掉后放入 6g 茉莉绿茶。小猫提醒：温过的器具会让第一缕花香更稳定。",
    checklist: ["茶叶称到 6g", "器具微热即可", "先闻干茶香"],
  },
  {
    id: "brew",
    title: "冲泡茶底",
    kicker: "第 2 步",
    duration: "3 分钟",
    animation: "pour",
    detail: "加入 220ml、85-88°C 热水，浸泡 2 分 30 秒到 3 分钟。不要反复搅动，茶汤会更清澈。",
    checklist: ["水温不超过 88°C", "计时 2 分 30 秒起", "茶汤浅金绿色最佳"],
  },
  {
    id: "filter",
    title: "过滤茶汤",
    kicker: "第 3 步",
    duration: "1 分钟",
    animation: "filter",
    detail: "把茶汤通过茶滤倒入干净量杯，尽量滤掉茶末。过滤完成后立刻加入糖浆或蜂蜜搅匀。",
    checklist: ["滤掉茶末", "趁热调甜", "先少糖后补糖"],
  },
  {
    id: "milk",
    title: "加入牛奶",
    kicker: "第 4 步",
    duration: "1 分钟",
    animation: "milk",
    detail: "把 180ml 牛奶倒入茶底中，轻轻搅拌。此时颜色应变成柔和的奶绿色，闻起来仍有茉莉花香。",
    checklist: ["牛奶约 180ml", "轻搅不打发", "颜色柔和不发灰"],
  },
  {
    id: "shake",
    title: "摇匀降温",
    kicker: "第 5 步",
    duration: "30 秒",
    animation: "shake",
    detail: "雪克杯中加入冰块，再倒入奶绿，盖紧后摇 8-10 下。没有雪克杯就直接搅拌后倒入装冰杯。",
    checklist: ["先冰块后奶绿", "盖紧再摇", "摇到杯壁变凉"],
  },
  {
    id: "serve",
    title: "装杯品尝",
    kicker: "第 6 步",
    duration: "1 分钟",
    animation: "serve",
    detail: "倒入成品杯，先闻香再喝第一口。若茶味偏淡，下次茶叶加到 7g；若偏苦，下次缩短 20 秒。",
    checklist: ["先闻茉莉香", "记录甜度", "按口味微调茶叶或时间"],
  },
];

export const articleRecommendations = [
  {
    id: "tea-base",
    title: "茉莉茶底不苦的三个关键",
    kicker: "茶底技巧",
    readTime: "4 分钟",
    summary: "掌握水温、时间和过滤，做奶绿时茶香会更干净，苦涩也更容易控制。",
    tags: ["水温", "时间", "过滤"],
  },
  {
    id: "milk-ratio",
    title: "奶绿比例怎么调才顺口",
    kicker: "比例参考",
    readTime: "3 分钟",
    summary: "从茶汤、牛奶、糖浆的基础比例出发，按清爽、标准、浓郁三种风格调整。",
    tags: ["茶奶比", "甜度", "口感"],
  },
  {
    id: "hot-cold",
    title: "热饮和冰饮的做法差异",
    kicker: "冷热版本",
    readTime: "5 分钟",
    summary: "冰饮要考虑冰块稀释，热饮则更重视茶汤柔和度和牛奶温度。",
    tags: ["冰饮", "热饮", "稀释"],
  },
  {
    id: "sweetness",
    title: "糖浆、蜂蜜和代糖怎么选",
    kicker: "甜味选择",
    readTime: "4 分钟",
    summary: "不同甜味来源会改变香气和厚度，选对甜味能让茉莉香更突出。",
    tags: ["糖浆", "蜂蜜", "代糖"],
  },
];
