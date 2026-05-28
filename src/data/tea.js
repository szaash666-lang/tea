export const seasons = {
  spring: { id: "spring", label: "春季" },
  summer: { id: "summer", label: "夏季" },
  autumn: { id: "autumn", label: "秋季" },
  winter: { id: "winter", label: "冬季" },
};

export const timeSlots = {
  dawn: { id: "dawn", label: "清晨", range: "05:00-08:59" },
  morning: { id: "morning", label: "上午", range: "09:00-11:59" },
  afternoon: { id: "afternoon", label: "午后", range: "12:00-16:59" },
  evening: { id: "evening", label: "傍晚", range: "17:00-20:59" },
  night: { id: "night", label: "夜间", range: "21:00-04:59" },
};

export const teaProfiles = [
  {
    id: "biluochun",
    name: "碧螺春",
    category: "绿茶",
    origin: "中国江苏太湖",
    seasons: ["spring"],
    timeSlots: ["dawn", "morning"],
    headline: "一杯轻快的春日醒神茶",
    reason: "春季早晨适合清鲜、香气明亮的绿茶，碧螺春入口柔软，能把刚醒来的味觉慢慢打开。",
    flavor: ["嫩栗香", "花果香", "清甜"],
    color: "#79a85b",
    accent: "#f0b45d",
    brew: {
      ware: "玻璃杯或白瓷盖碗",
      water: "80-85°C",
      leaf: "3g 茶 / 150ml 水",
      steep: "50秒起，后续每泡加10秒",
      steps: [
        "用温水烫杯，让杯壁微热即可。",
        "先注入三分之一热水，再投入茶叶，轻轻摇杯闻香。",
        "沿杯壁补水到七分满，等待茶芽舒展。",
        "茶汤呈浅黄绿时小口品饮，留下三分之一茶汤再续水。",
      ],
      tips: "水温不要过高，茶汤才会鲜甜而不涩。",
    },
  },
  {
    id: "longjing",
    name: "明前龙井",
    category: "绿茶",
    origin: "中国浙江杭州",
    seasons: ["spring"],
    timeSlots: ["morning", "afternoon"],
    headline: "把上午拉得更清爽",
    reason: "春季上午适合豆香和鲜爽感更明显的茶，龙井的滋味干净，适合工作和阅读时慢慢喝。",
    flavor: ["豆香", "兰香", "鲜爽"],
    color: "#5f9568",
    accent: "#e7c35b",
    brew: {
      ware: "玻璃杯或瓷杯",
      water: "82-85°C",
      leaf: "3g 茶 / 180ml 水",
      steep: "1分钟起，后续按滋味续水",
      steps: [
        "温杯后投入茶叶，观察干茶扁平挺秀的形态。",
        "注入少量热水浸润茶叶，停留15秒。",
        "缓慢补水，水线贴近杯壁，减少冲击。",
        "茶汤明亮后饮用，味淡时再续水。",
      ],
      tips: "用透明杯能看到茶叶下沉，适合做首页推荐的视觉焦点。",
    },
  },
  {
    id: "jasmine",
    name: "茉莉花茶",
    category: "再加工茶",
    origin: "中国福建与广西",
    seasons: ["summer"],
    timeSlots: ["dawn", "morning"],
    headline: "用花香开启炎热的一天",
    reason: "夏天清晨适合香气轻盈、入口不厚重的茶。茉莉花茶有清甜花香，热饮也不会显得沉闷。",
    flavor: ["茉莉香", "清润", "微甜"],
    color: "#5f9f86",
    accent: "#f2cf6b",
    brew: {
      ware: "瓷杯或玻璃杯",
      water: "85-90°C",
      leaf: "3g 茶 / 180ml 水",
      steep: "45秒起，最多冲泡3-4次",
      steps: [
        "温杯后投入茶叶，先闻干茶花香。",
        "注入热水到七分满，前10秒不要搅动。",
        "茶香浮起后轻轻转杯，让茶汤均匀。",
        "入口先感受花香，再留意绿茶底的清甜。",
      ],
      tips: "不宜闷泡太久，花香会变钝，茶底也容易发苦。",
    },
  },
  {
    id: "white-peony-cold",
    name: "冷泡白牡丹",
    category: "白茶",
    origin: "中国福建福鼎",
    seasons: ["summer"],
    timeSlots: ["afternoon", "evening"],
    headline: "给午后降一点温",
    reason: "夏季午后更适合低刺激的清甜茶。白牡丹冷泡后有花香和蜜感，适合慢慢喝。",
    flavor: ["花香", "蜜甜", "清凉"],
    color: "#8cae76",
    accent: "#7fb7d4",
    brew: {
      ware: "随行杯或冷泡瓶",
      water: "常温水或冷藏水",
      leaf: "4g 茶 / 500ml 水",
      steep: "冷藏4-6小时",
      steps: [
        "将茶叶放入干净冷泡瓶，加入常温水。",
        "轻轻摇匀，放入冰箱冷藏。",
        "4小时后先试饮，喜欢更浓可延长到6小时。",
        "倒出茶汤后可再加水冷泡一次。",
      ],
      tips: "冷泡茶当天喝完，风味最干净。",
    },
  },
  {
    id: "dancong",
    name: "凤凰单丛",
    category: "乌龙茶",
    origin: "中国广东潮州",
    seasons: ["summer", "autumn"],
    timeSlots: ["evening"],
    headline: "傍晚需要一点高扬香气",
    reason: "傍晚适合香气立体的乌龙茶，凤凰单丛能从花香转到果香，让一天的节奏慢下来。",
    flavor: ["花蜜香", "熟果香", "回甘"],
    color: "#9b7a3d",
    accent: "#d98254",
    brew: {
      ware: "盖碗或小壶",
      water: "95-100°C",
      leaf: "6g 茶 / 110ml 水",
      steep: "快进快出，10秒起",
      steps: [
        "沸水温具后投茶，轻摇盖碗闻香。",
        "第一泡快速润茶，立刻出汤。",
        "正式冲泡时沿边注水，10秒左右出汤。",
        "从第三泡开始可按每泡5-8秒递增。",
      ],
      tips: "单丛香气高，出汤要干净，避免长时间闷泡。",
    },
  },
  {
    id: "yancha",
    name: "武夷岩茶",
    category: "乌龙茶",
    origin: "中国福建武夷山",
    seasons: ["autumn"],
    timeSlots: ["afternoon", "evening"],
    headline: "秋天午后的一点焙火香",
    reason: "秋季空气转干，岩茶的焙火香、矿物感和回甘更适合午后或饭后。",
    flavor: ["焙火香", "岩韵", "果木香"],
    color: "#7b5f42",
    accent: "#c46d43",
    brew: {
      ware: "白瓷盖碗",
      water: "95-100°C",
      leaf: "8g 茶 / 110ml 水",
      steep: "8秒起，逐泡递增",
      steps: [
        "用沸水充分温热盖碗和公道杯。",
        "投茶后合盖轻摇，闻干茶的火香。",
        "快速润茶后正式冲泡，前3泡控制在8-12秒。",
        "中段茶汤更厚，可稍微延长浸泡时间。",
      ],
      tips: "水温要足，岩茶的香气和汤感才会完整打开。",
    },
  },
  {
    id: "dianhong",
    name: "滇红金针",
    category: "红茶",
    origin: "中国云南凤庆",
    seasons: ["autumn", "winter"],
    timeSlots: ["dawn", "morning"],
    headline: "冷天早晨的温柔甜感",
    reason: "秋冬早晨适合甜香明显、入口温暖的红茶。滇红金针有蜜香和薯甜，适合搭配早餐。",
    flavor: ["蜜香", "薯甜", "柔滑"],
    color: "#b35f43",
    accent: "#e0a44f",
    brew: {
      ware: "瓷壶或盖碗",
      water: "90-95°C",
      leaf: "4g 茶 / 180ml 水",
      steep: "45秒起，后续每泡加15秒",
      steps: [
        "温具后投茶，先闻甜香。",
        "注水时让水流柔和，避免直接冲散茶芽。",
        "45秒左右出汤，茶汤呈橙红明亮即可。",
        "第二泡开始按口味延长时间。",
      ],
      tips: "想做奶茶底时可把投茶量加到5g，浸泡时间略延长。",
    },
  },
  {
    id: "aged-white",
    name: "陈皮老白茶",
    category: "白茶",
    origin: "中国福建与广东新会",
    seasons: ["winter"],
    timeSlots: ["afternoon", "evening", "night"],
    headline: "夜里适合更圆润的茶汤",
    reason: "冬季夜间更适合温和、甜润、刺激感低的茶。陈皮老白茶有枣甜和柑香，适合小火慢煮。",
    flavor: ["枣香", "陈皮香", "甜润"],
    color: "#8e6a4d",
    accent: "#d48b45",
    brew: {
      ware: "煮茶壶或盖碗",
      water: "95-100°C",
      leaf: "5g 茶 / 500ml 水",
      steep: "盖碗30秒起；煮茶3-5分钟",
      steps: [
        "先用盖碗冲泡两次，感受茶汤的清甜。",
        "把叶底和陈皮转入煮茶壶，加入热水。",
        "小火煮到茶汤呈琥珀色，关火静置1分钟。",
        "分杯饮用，后续可再次加水短煮。",
      ],
      tips: "夜间饮用建议茶汤淡一些，保留甜润感即可。",
    },
  },
  {
    id: "ripe-puer",
    name: "熟普洱",
    category: "黑茶",
    origin: "中国云南勐海",
    seasons: ["winter"],
    timeSlots: ["afternoon", "evening"],
    headline: "饭后一杯厚实的暖茶",
    reason: "冬季饭后适合汤感醇厚的熟普，木质香和糯甜能带来稳定的温暖感。",
    flavor: ["糯甜", "木质香", "醇厚"],
    color: "#6b4a3a",
    accent: "#b76545",
    brew: {
      ware: "紫砂壶或盖碗",
      water: "100°C",
      leaf: "7g 茶 / 120ml 水",
      steep: "快洗两次，正式冲泡10秒起",
      steps: [
        "用沸水温具，投茶后快速洗茶两次。",
        "正式第一泡注满后10秒出汤。",
        "前几泡保持快出，避免汤感过厚。",
        "五泡后逐步延长时间，释放甜感。",
      ],
      tips: "熟普适合热饮，杯子也预热会更顺口。",
    },
  },
];

export const mapRegions = [
  {
    id: "china",
    name: "中国",
    area: "东亚",
    x: 73,
    y: 39,
    representativeTea: "龙井、岩茶、普洱、白茶",
    flavorTags: ["茶类完整", "产区跨度大", "工艺丰富"],
    description: "中国是六大茶类的核心产地，从江南绿茶到福建乌龙、云南普洱，风味跨度极大。",
  },
  {
    id: "japan",
    name: "日本",
    area: "东亚",
    x: 87,
    y: 34,
    representativeTea: "煎茶、抹茶、玉露",
    flavorTags: ["海苔香", "鲜味", "蒸青"],
    description: "日本茶以蒸青绿茶为代表，强调鲜味、清爽感和细腻的青草气息。",
  },
  {
    id: "india",
    name: "印度",
    area: "南亚",
    x: 65,
    y: 47,
    representativeTea: "阿萨姆、大吉岭、尼尔吉里",
    flavorTags: ["浓强", "麝香葡萄", "适合奶茶"],
    description: "印度红茶产区海拔和气候差异明显，阿萨姆浓厚，大吉岭香气优雅。",
  },
  {
    id: "sri-lanka",
    name: "斯里兰卡",
    area: "南亚",
    x: 68,
    y: 59,
    representativeTea: "锡兰红茶",
    flavorTags: ["明亮", "柑橘感", "清爽"],
    description: "锡兰红茶以明亮茶汤和清晰香气著称，高地茶尤其适合清饮或冰茶。",
  },
  {
    id: "kenya",
    name: "肯尼亚",
    area: "东非",
    x: 53,
    y: 58,
    representativeTea: "肯尼亚红茶",
    flavorTags: ["高香", "浓艳", "拼配常用"],
    description: "肯尼亚是现代红茶重要产区，茶汤颜色浓艳，常用于早餐茶和拼配茶。",
  },
  {
    id: "turkey",
    name: "土耳其",
    area: "西亚",
    x: 53,
    y: 35,
    representativeTea: "里泽红茶",
    flavorTags: ["浓酽", "日常饮用", "双层壶"],
    description: "土耳其黑海沿岸盛产红茶，当地常用双层茶壶煮出浓郁茶汤。",
  },
  {
    id: "uk",
    name: "英国",
    area: "欧洲",
    x: 43,
    y: 29,
    representativeTea: "英式早餐茶、伯爵茶",
    flavorTags: ["拼配文化", "加奶", "下午茶"],
    description: "英国不是主要种植产地，却深刻塑造了世界茶饮方式，拼配茶和下午茶文化影响广泛。",
  },
];

export function getSeason(date = new Date()) {
  const month = date.getMonth() + 1;

  if (month >= 3 && month <= 5) return seasons.spring;
  if (month >= 6 && month <= 8) return seasons.summer;
  if (month >= 9 && month <= 11) return seasons.autumn;
  return seasons.winter;
}

export function getTimeSlot(date = new Date()) {
  const hour = date.getHours();

  if (hour >= 5 && hour < 9) return timeSlots.dawn;
  if (hour >= 9 && hour < 12) return timeSlots.morning;
  if (hour >= 12 && hour < 17) return timeSlots.afternoon;
  if (hour >= 17 && hour < 21) return timeSlots.evening;
  return timeSlots.night;
}

export function getTeaRecommendation(date = new Date()) {
  const season = getSeason(date);
  const timeSlot = getTimeSlot(date);
  const exactMatches = teaProfiles.filter(
    (tea) => tea.seasons.includes(season.id) && tea.timeSlots.includes(timeSlot.id),
  );
  const seasonMatches = teaProfiles.filter((tea) => tea.seasons.includes(season.id));
  const candidates = exactMatches.length > 0 ? exactMatches : seasonMatches;
  const index = candidates.length > 0 ? date.getDate() % candidates.length : 0;

  return {
    tea: candidates[index] || teaProfiles[0],
    season,
    timeSlot,
    exact: exactMatches.length > 0,
  };
}
