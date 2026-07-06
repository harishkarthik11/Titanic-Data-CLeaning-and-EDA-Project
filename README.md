# Titanic EDA Dashboard

> **Prodigy InfoTech Internship — Task 2**  
> Data Cleaning & Exploratory Data Analysis on the Titanic dataset

## 🚢 Live Preview

Open `index.html` directly in your browser — **no server or build step required**.

## 📊 What's Inside

An interactive, single-page EDA dashboard built with **HTML, CSS & Chart.js**, covering:

| Section | Details |
|---------|---------|
| 🧹 **Data Cleaning** | Missing value analysis, imputation strategies, feature engineering |
| 📊 **Distributions** | Passenger class, sex, age, fare, embarkation, family size |
| ⚓ **Survival Analysis** | Survival rates broken down by 6 key variables |
| 👥 **Demographics** | Cross-variable comparisons: age × class, fare × class |
| 🔗 **Correlation Matrix** | 8×8 heatmap of numerical feature correlations |
| 💡 **Key Insights** | 9 evidence-backed findings from the analysis |

## 🗂 Files

```
├── index.html    — Dashboard layout (6 sections, sticky nav)
├── style.css     — Warm parchment theme (terracotta, teal, amber)
├── data.js       — Pre-computed Titanic statistics (891 passengers)
└── eda.js        — Chart.js rendering (15+ charts, tables, matrix)
```

## 📈 Key Findings

- **Sex is the strongest predictor** (r = 0.543): Women survived at **74.2%** vs men at **18.9%**
- **Class inequality**: 1st class **63%** vs 3rd class **24.2%** survival
- **Children prioritised**: Age 0–9 had the highest survival rate (**62.9%**)
- **Fare as wealth proxy**: £100+ passengers → **79.8%** survival
- **Small families** (2–4 members) survived better (~55–58%) than solo travellers (30.4%)

## 🛠 Data Cleaning Steps

1. Zero duplicate rows confirmed
2. **Age** — 177 missing (19.9%) → imputed with median per Pclass
3. **Cabin** — 687 missing (77.1%) → converted to binary `HasCabin` flag
4. **Embarked** — 2 missing → filled with mode (Southampton)
5. **Ticket & Name** — dropped (high cardinality / low signal)
6. Feature engineering: `FamilySize`, `Title`, `IsAlone`, `AgeBand`

## 📦 Dataset Source

- [Kaggle Titanic Competition](https://www.kaggle.com/c/titanic/data)
- Via [Prodigy InfoTech datasets](https://github.com/Prodigy-InfoTech/data-science-datasets/tree/main/Task%202)

## 🎨 Design

- Warm parchment background (`#faf6f1`) — no dark mode
- Terracotta / burnt orange primary accent
- Teal survival indicators, amber & sage supporting colours
- Font: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)

---

Made with ❤️ for the Prodigy InfoTech Data Science Internship
