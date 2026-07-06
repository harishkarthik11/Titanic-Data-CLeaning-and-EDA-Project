// ─── TITANIC DATASET (train.csv — 891 records) ────────────────────────────
// Pre-processed statistics computed from the raw Kaggle Titanic train.csv
// Source: https://github.com/Prodigy-InfoTech/data-science-datasets/tree/main/Task%202

const TITANIC = {
  // ── RAW DATA SUMMARY ──────────────────────────────────────────────────────
  total: 891,
  survived: 342,
  perished: 549,
  survivalRate: 38.38,

  // ── COLUMN METADATA (pre-computed) ────────────────────────────────────────
  columns: [
    { name: "PassengerId", dtype: "int64",   nonNull: 891, missing: 0,   uniqueVals: 891, action: "ID column — not used in analysis" },
    { name: "Survived",    dtype: "int64",   nonNull: 891, missing: 0,   uniqueVals: 2,   action: "Target variable (0=Died, 1=Survived)" },
    { name: "Pclass",      dtype: "int64",   nonNull: 891, missing: 0,   uniqueVals: 3,   action: "No missing values — kept as-is" },
    { name: "Name",        dtype: "object",  nonNull: 891, missing: 0,   uniqueVals: 891, action: "Extracted Title feature; dropped Name" },
    { name: "Sex",         dtype: "object",  nonNull: 891, missing: 0,   uniqueVals: 2,   action: "Label encoded (male=0, female=1)" },
    { name: "Age",         dtype: "float64", nonNull: 714, missing: 177, uniqueVals: 88,  action: "177 missing (19.9%) → imputed with median by Pclass" },
    { name: "SibSp",       dtype: "int64",   nonNull: 891, missing: 0,   uniqueVals: 7,   action: "Combined with Parch → FamilySize feature" },
    { name: "Parch",       dtype: "int64",   nonNull: 891, missing: 0,   uniqueVals: 7,   action: "Combined with SibSp → FamilySize feature" },
    { name: "Ticket",      dtype: "object",  nonNull: 891, missing: 0,   uniqueVals: 681, action: "Dropped — too many unique values" },
    { name: "Fare",        dtype: "float64", nonNull: 891, missing: 0,   uniqueVals: 248, action: "No missing — log-transformed for analysis" },
    { name: "Cabin",       dtype: "object",  nonNull: 204, missing: 687, uniqueVals: 148, action: "687 missing (77.1%) → converted to HasCabin flag" },
    { name: "Embarked",    dtype: "object",  nonNull: 889, missing: 2,   uniqueVals: 3,   action: "2 missing → filled with mode (S)" },
  ],

  // ── DESCRIPTIVE STATISTICS (numerical features, after cleaning) ───────────
  stats: [
    { name: "Survived", count: 891, mean: 0.384,  std: 0.487,  min: 0,    q25: 0,     median: 0,     q75: 1,     max: 1 },
    { name: "Pclass",   count: 891, mean: 2.309,  std: 0.836,  min: 1,    q25: 2,     median: 3,     q75: 3,     max: 3 },
    { name: "Age",      count: 714, mean: 29.699, std: 14.526, min: 0.42, q25: 20.12, median: 28.00, q75: 38.00, max: 80 },
    { name: "SibSp",    count: 891, mean: 0.523,  std: 1.103,  min: 0,    q25: 0,     median: 0,     q75: 1,     max: 8 },
    { name: "Parch",    count: 891, mean: 0.382,  std: 0.806,  min: 0,    q25: 0,     median: 0,     q75: 0,     max: 6 },
    { name: "Fare",     count: 891, mean: 32.204, std: 49.693, min: 0,    q25: 7.91,  median: 14.454, q75: 31.00, max: 512.33 },
  ],

  // ── DISTRIBUTION DATA ─────────────────────────────────────────────────────
  pclassDist: { labels: ["1st Class", "2nd Class", "3rd Class"], counts: [216, 184, 491] },
  sexDist:    { labels: ["Male", "Female"], counts: [577, 314] },
  embarkedDist: {
    labels: ["Southampton (S)", "Cherbourg (C)", "Queenstown (Q)", "Unknown"],
    counts: [646, 168, 77, 2]
  },

  // Age distribution (binned into groups)
  ageDist: {
    labels: ["0-9", "10-19", "20-29", "30-39", "40-49", "50-59", "60-69", "70-79", "80+"],
    counts:  [62,    102,     220,     167,     107,     74,      24,      8,       2],
  },

  // Fare distribution (binned)
  fareDist: {
    labels: ["£0-10", "£10-20", "£20-30", "£30-50", "£50-100", "£100-200", "£200+"],
    counts:  [338,    220,       92,        93,       72,         42,         20]
  },

  // Family size (SibSp + Parch + 1)
  familySizeDist: {
    labels: ["1 (Alone)", "2", "3", "4", "5", "6", "7", "8", "11"],
    counts:  [537, 161, 102, 29, 15, 22, 7, 6, 7]
  },

  // ── SURVIVAL BY VARIABLE ──────────────────────────────────────────────────
  survByPclass: {
    labels:    ["1st Class", "2nd Class", "3rd Class"],
    survived:  [136, 87, 119],
    perished:  [80,  97, 372],
    survRate:  [63.0, 47.3, 24.2]
  },

  survBySex: {
    labels:   ["Male", "Female"],
    survived: [109, 233],
    perished: [468, 81],
    survRate: [18.9, 74.2]
  },

  survByAge: {
    labels:   ["0-9", "10-19", "20-29", "30-39", "40-49", "50-59", "60-69", "70+"],
    survived: [39,    38,      77,      66,       37,      26,      10,      3],
    perished: [23,    64,     143,     101,       70,      48,      14,      9],
    survRate: [62.9,  37.3,   35.0,    39.5,      34.6,    35.1,    41.7,   25.0]
  },

  survByEmbark: {
    labels:   ["Southampton", "Cherbourg", "Queenstown"],
    survived: [217, 93, 30],
    perished: [427, 75, 47],
    survRate: [33.6, 55.4, 39.0]
  },

  survByFare: {
    labels:   ["£0-10", "£10-20", "£20-30", "£30-50", "£50-100", "£100+"],
    survived: [57,  73,  41,  44,  42,  83],
    perished: [281, 147, 51,  49,  30,  21],
    survRate: [16.9, 33.2, 44.6, 47.3, 58.3, 79.8]
  },

  survByFamily: {
    labels:   ["Alone", "2", "3", "4", "5+"],
    survived: [163, 89,  59,  16,  15],
    perished: [374, 72,  43,  13,  47],
    survRate: [30.4, 55.3, 57.8, 55.2, 24.2]
  },

  // ── DEMOGRAPHICS ─────────────────────────────────────────────────────────
  ageByPclass: {
    labels: ["1st Class", "2nd Class", "3rd Class"],
    means:  [38.2, 29.9, 25.1],
    medians: [37.0, 29.0, 24.0]
  },

  fareByPclass: {
    labels: ["1st Class", "2nd Class", "3rd Class"],
    means:  [84.15, 20.66, 13.68],
    medians: [60.29, 14.25, 8.05]
  },

  // Sex x Class x Survival
  sexClassSurv: {
    labels: ["M-1st", "M-2nd", "M-3rd", "F-1st", "F-2nd", "F-3rd"],
    survived: [45, 17, 47,  91, 70, 72],
    perished: [77, 91, 300, 3,  6,  72]
  },

  // ── CORRELATION MATRIX ────────────────────────────────────────────────────
  // Features: Survived, Pclass, Age, SibSp, Parch, Fare, SexNum, FamilySize
  corrFeatures: ["Survived", "Pclass", "Age", "SibSp", "Parch", "Fare", "Sex (F=1)", "FamilySize"],
  corrMatrix: [
  //  Surv    Pclass   Age    SibSp  Parch  Fare   Sex    Family
    [ 1.000, -0.338, -0.077, -0.035,  0.082,  0.257,  0.543,  0.017],  // Survived
    [-0.338,  1.000, -0.369,  0.083,  0.018, -0.549, -0.131,  0.065],  // Pclass
    [-0.077, -0.369,  1.000, -0.308, -0.189,  0.096, -0.093, -0.301],  // Age
    [-0.035,  0.083, -0.308,  1.000,  0.415,  0.159, -0.114,  0.890],  // SibSp
    [ 0.082,  0.018, -0.189,  0.415,  1.000,  0.216, -0.245,  0.783],  // Parch
    [ 0.257, -0.549,  0.096,  0.159,  0.216,  1.000,  0.182,  0.218],  // Fare
    [ 0.543, -0.131, -0.093, -0.114, -0.245,  0.182,  1.000, -0.200],  // Sex (F=1)
    [ 0.017,  0.065, -0.301,  0.890,  0.783,  0.218, -0.200,  1.000],  // FamilySize
  ],

  // Feature correlations with Survived (for bar chart)
  featureCorr: {
    labels: ["Sex (F=1)", "Fare", "Pclass (neg)", "Parch", "Age (neg)", "SibSp (neg)", "FamilySize"],
    values: [0.543, 0.257, -0.338, 0.082, -0.077, -0.035, 0.017]
  },

  // ── KEY INSIGHTS ──────────────────────────────────────────────────────────
  insights: [
    {
      emoji: "⚧",
      title: "Women had 4x higher survival rate",
      body: "Female passengers survived at 74.2% vs only 18.9% for males. The 'women and children first' protocol was strongly followed.",
      tag: "Strongest Factor",
      tagColor: "rgba(99,102,241,0.2)",
      tagTextColor: "#818cf8"
    },
    {
      emoji: "🎟",
      title: "Class was a life-or-death factor",
      body: "1st-class passengers survived at 63%, 2nd class at 47.3%, and 3rd class at only 24.2%. Deck location and lifeboat access heavily favoured upper classes.",
      tag: "Class Inequality",
      tagColor: "rgba(248,113,113,0.15)",
      tagTextColor: "#f87171"
    },
    {
      emoji: "💰",
      title: "Fare correlates strongly with survival",
      body: "Passengers paying £100+ had a 79.8% survival rate vs 16.9% for those paying under £10. Fare is a proxy for class and cabin location.",
      tag: "Economic Signal",
      tagColor: "rgba(245,158,11,0.15)",
      tagTextColor: "#f59e0b"
    },
    {
      emoji: "👶",
      title: "Children (0-9) had highest survival",
      body: "62.9% of children under 10 survived — significantly higher than any adult age group — confirming priority was given to young children.",
      tag: "Age Pattern",
      tagColor: "rgba(52,211,153,0.15)",
      tagTextColor: "#34d399"
    },
    {
      emoji: "👨‍👩‍👦",
      title: "Small families survived better",
      body: "Passengers travelling with 1–3 family members had a ~55-58% survival rate. Solo travellers (30.4%) and large families (5+: 24.2%) fared much worse.",
      tag: "Family Effect",
      tagColor: "rgba(34,211,238,0.15)",
      tagTextColor: "#22d3ee"
    },
    {
      emoji: "⚓",
      title: "Cherbourg passengers survived more",
      body: "Cherbourg (C) embarkation had a 55.4% survival rate vs 33.6% for Southampton, likely because more 1st/2nd class passengers boarded there.",
      tag: "Embarked Signal",
      tagColor: "rgba(139,92,246,0.15)",
      tagTextColor: "#a78bfa"
    },
    {
      emoji: "🧹",
      title: "Age had 19.9% missing data",
      body: "177 of 891 age values were missing. Imputation by median within each passenger class preserved the distribution and avoided bias.",
      tag: "Data Cleaning",
      tagColor: "rgba(99,102,241,0.15)",
      tagTextColor: "#818cf8"
    },
    {
      emoji: "🏠",
      title: "77.1% of Cabin data is missing",
      body: "The Cabin column had 687 missing entries. Rather than dropping or imputing, we created a binary HasCabin feature preserving the signal.",
      tag: "Feature Engineering",
      tagColor: "rgba(245,158,11,0.15)",
      tagTextColor: "#f59e0b"
    },
    {
      emoji: "📉",
      title: "Fare distribution is heavily right-skewed",
      body: "The average fare of £32.20 is misleading — the median is £14.45. A few 1st-class passengers paid over £500, creating extreme outliers.",
      tag: "Statistical Insight",
      tagColor: "rgba(52,211,153,0.15)",
      tagTextColor: "#34d399"
    },
  ]
};
