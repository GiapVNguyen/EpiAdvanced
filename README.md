# Advanced Epidemiology Study Hub (Weeks 6–12)

Interactive local & static study web app for **Advanced Epidemiology** final exam preparation covering **Weeks 6–12**:

- **Week 6:** Interaction (Effect Modification)
- **Week 7:** Stratification and Adjustment I (Direct/Indirect Standardization, Mantel-Haenszel, Linear & Logistic Regression)
- **Week 8:** Stratification and Adjustment II (Cox Proportional Hazards, Poisson Regression, IV / Mendelian Randomization, Propensity Score Matching)
- **Week 9:** Population Attributable Fraction (PAF, Levin's Formula, Categorical & Joint PAF)
- **Week 10:** Quality Assurance and Control (QA/QC, Validity & Reliability Indices, Kappa, ICC, CV, Bland-Altman, Regression to the Mean)
- **Week 11:** Communicating Results of Epidemiologic Studies (IMRAD, SMOG, Inference Pitfalls, Tables & Figures)
- **Week 12:** Epidemiologic Issues in Public Health Policy (Rothman's Model, Hill's Guidelines, Decision Trees & Sensitivity Analysis, Meta-Analysis, Publication Bias, Translational Epidemiology)

## Features

- **Structured Study Notes** with KaTeX math rendering and responsive comparison tables
- **97 Active-Recall Flashcards** with keyboard shortcuts (`Space`, `←/→`, `1/2/3`) and `localStorage` progress tracking
- **70 Multiple Choice Questions (MCQs)** with instant explanations and slide references
- **40 Short Answer Questions** with draft workspace, model exam answers, and interactive grading rubrics
- **28 Calculation & Data Interpretation Drills** with numeric answer verification and step-by-step derivations
- **Formula & Decision Cheat Sheet** (30 core equations)
- **All-Weeks Question Bank** with *Weak / Unmastered Only* filtering
- **Timed Mock Exam Mode** with countdown timer and per-week weak-topic breakdown
- **Quick Search (`Ctrl+K`)** and **Dark / Light Mode**

## Run Locally

Requires Node.js (zero external npm dependencies):

```bash
node server.mjs
```

Then open **http://localhost:8080** (or double-click `start_study_hub.bat` on Windows).

> Note: Original university lecture PDFs are excluded from this repository for copyright reasons; when run locally inside the course directory via `server.mjs`, the embedded PDF viewer serves them automatically.
