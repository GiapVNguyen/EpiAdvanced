// Week 8: Stratification and Adjustment II (Source: Week 8 - Stratification and Adjustment II_v2.pdf)
export const week8 = {
  id: 'week8',
  weekLabel: 'Week 8',
  shortTitle: 'Stratification II',
  title: 'Stratification and Adjustment II (Cox, Poisson, IV/MR & PSM)',
  lecturer: 'Yoon-Jung Choi',
  date: 'November 9, 2026',
  pdfUrl: '/pdfs/week8.pdf',
  pdfName: 'Week 8 - Stratification and Adjustment II_v2.pdf',
  accent: '#7c3aed',
  overview:
    'Extends regression adjustment to survival/time-to-event data (Cox Proportional Hazards) and incidence rates/counts (Poisson Regression), then introduces modern alternative approaches for controlling confounding: Instrumental Variables (IV), Mendelian Randomization (MR), and Propensity Score methods (Matching and Covariate Adjustment).',
  learningObjectives: [
    'Explain the Cox proportional hazards assumption and contrast Cox regression with logistic regression.',
    'Explain Poisson regression as a log-linear model for rare event counts/rates with log(person-time) offset.',
    'State the three core conditions required for a valid Instrumental Variable (Relevance, Exclusion Restriction, Independence) and explain 2SLS estimation.',
    'Explain how Mendelian Randomization (MR) uses genetic polymorphisms (e.g., MTHFR 677T, ALDH2*2) to control unmeasured confounding, and identify key MR limitations (weak instrument, linkage disequilibrium).',
    'Compare Propensity Score Matching (PSM), Propensity Score Covariate Adjustment, Direct Regression Adjustment, and Direct Covariate Matching.'
  ],
  sections: [
    {
      heading: '1. Cox Proportional Hazards vs. Logistic & Poisson Regression',
      table: {
        caption: 'Multivariable Regression Models in Epidemiology',
        headers: ['Model', 'Outcome Type', 'Key Equation / Assumption', 'Exponentiated Coeff ($e^{b_1}$)', 'Key Advantage'],
        rows: [
          ['Logistic Regression', 'Binary outcome (cumulative incidence)', '$\\ln(p/(1-p)) = b_0 + \\sum b_i x_i$; assumes complete follow-up', 'Adjusted Odds Ratio (OR)', 'Bounds probabilities in $(0,1)$; works in case-control'],
          ['Cox Proportional Hazards', 'Time-to-event (survival + censoring)', '$h_1(t) = h_0(t) \\cdot e^{b_1}$; <strong>Proportional Hazards</strong>: HR is constant over time $t$', 'Adjusted Hazard Ratio (HR)', 'Accounts for exact event timing and right-censoring'],
          ['Poisson Regression', 'Incidence rates / event counts (rare events)', '$\\ln(\\text{events}) = \\ln(\\text{person-time}) + b_0 + \\sum b_i x_i$ (log-linear model; single parameter $\\lambda$)', 'Adjusted Incidence Rate Ratio (IRR)', 'Models counts & person-time for rare diseases in large populations']
        ]
      }
    },
    {
      heading: '2. Instrumental Variables (IV) & Two-Stage Least Squares (2SLS)',
      bullets: [
        '<strong>Purpose:</strong> Estimates causal effects when conventional regression/PSM may still suffer from <strong>unmeasured confounding</strong>.',
        '<strong>Three Mandatory IV Conditions:</strong> (1) <strong>Relevance</strong> — strongly influences the exposure; (2) <strong>Exclusion restriction</strong> — affects the outcome <em>only</em> through the exposure (no alternative causal pathway); (3) <strong>Independence</strong> — independent of any confounders of the exposure–outcome relationship.',
        '<strong>2SLS Estimation:</strong> <em>Stage 1:</em> Regress exposure on instrument (+ measured covariates) to obtain predicted exposure. <em>Stage 2:</em> Regress outcome on predicted exposure (+ covariates). Simply replacing exposure with the instrument estimates the instrument–outcome association, NOT the exposure causal effect.',
        '<strong>When IV fails:</strong> (1) Weak instrument (weakly correlated with exposure, e.g., cigarette prices when people move across states); (2) Confounding of the instrument–outcome relation (violating Independence, e.g., stricter compulsory schooling states also differ in SES/healthcare policies).'
      ]
    },
    {
      heading: '3. Mendelian Randomization (MR)',
      bullets: [
        '<strong>Definition:</strong> A special application of IV where the instrument is a <strong>genetic polymorphism</strong> known to affect the exposure (phenotype). Because alleles segregate randomly at conception, the genotype–disease association mimics an RCT and is free of environmental/behavioral confounding.',
        '<strong>Classic Example 1 — Homocysteine & CVD:</strong> <em>MTHFR</em> 677T (TT homozygotes) lowers enzyme activity → higher plasma homocysteine, mimicking low folate intake without dietary/lifestyle confounding.',
        '<strong>Classic Example 2 — Alcohol & Esophageal Cancer (Lewis & Smith 2005):</strong> <em>ALDH2*2</em> allele impairs acetaldehyde metabolism. <em>ALDH2*2*2</em> homozygotes experience severe unpleasant reactions → avoid heavy drinking → lower esophageal cancer risk ($OR = 0.36$). <em>ALDH2*1*2</em> heterozygotes still drink but accumulate toxic acetaldehyde → higher risk ($OR = 3.19$) relative to *1*1.',
        '<strong>Key Limitations of MR:</strong> (1) Requires a genetic variant strongly linked to the exposure (no strong variant → cannot apply); (2) <strong>Linkage disequilibrium</strong> (the variant is linked with another gene affecting the outcome) → violates Condition 3 (Independence).'
      ]
    },
    {
      heading: '4. Propensity Score Methods (PSM & Covariate Adjustment)',
      table: {
        caption: 'Direct Regression vs. Propensity Score Methods & Matching',
        headers: ['Dimension', 'Direct Regression Adjustment', 'Direct Covariate Matching', 'Propensity Score Matching (PSM)'],
        rows: [
          ['What is modeled?', 'The outcome $Y$', 'No model; matches directly on each covariate', 'Probability of exposure $P(E=1|\\mathbf{X})$ (propensity score)'],
          ['Handling many covariates (e.g., 10–33)', 'Include all covariates in outcome model', 'Becomes very difficult to find exact matches on all criteria', 'Summarizes all covariates into a single scalar score (much easier matching)'],
          ['Goal', 'Estimate adjusted exposure effect', 'Match individuals with similar individual covariate values', 'Balance overall covariate distributions between exposed & unexposed (mimics randomization)'],
          ['Checking balance', 'Residual/model diagnostics', 'Check balance in each covariate', 'Check balance in each covariate (e.g., SMD before vs. after PSM)'],
          ['Ontario MI Example', '—', '—', '33 covariates → 646 matched pairs within 0.2 SD of logit(PS); also can use PS as single covariate in regression']
        ]
      }
    }
  ],
  formulas: [
    {
      name: 'Cox Proportional Hazards Model',
      latex: 'h(t|\\mathbf{x}) = h_0(t) \\cdot \\exp(b_1 x_1 + b_2 x_2 + \\dots + b_k x_k), \\quad HR = \\frac{h_1(t)}{h_0(t)} = e^{b_1}',
      note: 'Baseline hazard $h_0(t)$ may vary over time, but the ratio $HR = e^{b_1}$ stays constant.'
    },
    {
      name: 'Poisson Log-Linear Rate Model',
      latex: '\\ln\\left(\\frac{\\text{Events}}{\\text{Person-Time}}\\right) = b_0 + b_1 x_1 + \\dots + b_k x_k \\iff \\ln(\\text{Events}) = \\ln(\\text{Person-Time}) + b_0 + \\sum b_i x_i',
      note: '$e^{b_1}$ equals the adjusted Incidence Rate Ratio (IRR).'
    },
    {
      name: 'Two-Stage Least Squares (2SLS)',
      latex: '\\text{Stage 1: } \\hat{X} = \\hat{\\alpha}_0 + \\hat{\\alpha}_1 Z + \\mathbf{\\hat{\\gamma}C} \\quad\\longrightarrow\\quad \\text{Stage 2: } Y = \\beta_0 + \\beta_1 \\hat{X} + \\mathbf{\\delta C} + \\varepsilon',
      note: 'Uses only the instrument-induced variation in exposure ($\\hat{X}$) to avoid unmeasured confounding.'
    },
    {
      name: 'Propensity Score Definition',
      latex: 'PS = P(\\text{Exposure} = 1 \\mid X_1, X_2, \\dots, X_p)',
      note: 'Usually estimated via logistic regression; matched within e.g. 0.2 SD of logit(PS) or entered as a regression covariate.'
    }
  ],
  flashcards: [
    {
      id: 'w8-fc1',
      front: 'What is the proportional hazards assumption in the Cox model?',
      back: 'At any given point in time $t$, the instantaneous hazard in the exposed group $h_1(t)$ is a constant multiple ($e^{b_1}$) of the baseline hazard in the unexposed group $h_0(t)$, regardless of whether baseline hazard rises or falls over time.',
      slide: 'Slides 3–5, 8'
    },
    {
      id: 'w8-fc2',
      front: 'How does Cox regression differ from logistic regression in cohort studies?',
      back: 'Logistic regression assumes complete follow-up for all participants and models cumulative incidence odds. Cox regression incorporates the exact time of event occurrence AND the censoring time of participants lost to follow-up.',
      slide: 'Slide 7'
    },
    {
      id: 'w8-fc3',
      front: 'When is Poisson regression most appropriately used, and what does $e^{b_1}$ represent?',
      back: 'Used when outcomes are incidence rates or counts of reasonably rare events in large populations (with $\\ln(\\text{person-time})$ offset). $e^{b_1}$ corresponds to the adjusted Rate Ratio (IRR).',
      slide: 'Slides 9–11'
    },
    {
      id: 'w8-fc4',
      front: 'How many parameters define a Poisson distribution, and what is it?',
      back: 'Only ONE parameter: $\\lambda$ (lambda), representing the mean number of events in a given interval of time or space.',
      slide: 'Slide 12'
    },
    {
      id: 'w8-fc5',
      front: 'What unique confounding problem does the Instrumental Variable (IV) method address that regression and PSM cannot?',
      back: 'Unmeasured confounding (confounders not recorded in the dataset). Regression and Propensity Scores only control for measured covariates.',
      slide: 'Slide 14'
    },
    {
      id: 'w8-fc6',
      front: 'List the three conditions required for a valid Instrumental Variable (IV).',
      back: '1. Relevance: strongly associated with the exposure.\n2. Exclusion restriction: affects the outcome ONLY through the exposure (no direct/alternative pathway).\n3. Independence: not associated with any confounders of the exposure–outcome relationship.',
      slide: 'Slide 15'
    },
    {
      id: 'w8-fc7',
      front: 'Describe the two stages of Two-Stage Least Squares (2SLS) estimation.',
      back: 'Stage 1: Regress the exposure on the instrument (and measured covariates) to obtain predicted exposure values.\nStage 2: Regress the outcome on the predicted exposure (and covariates).',
      slide: 'Slide 17'
    },
    {
      id: 'w8-fc8',
      front: 'Why is simply replacing the exposure with the instrument in an outcome regression NOT the same as 2SLS?',
      back: 'Because that only estimates the instrument–outcome association (reduced form), rather than the causal effect of the exposure itself.',
      slide: 'Slide 17'
    },
    {
      id: 'w8-fc9',
      front: 'What is Mendelian Randomization (MR) and why does it mimic an RCT?',
      back: 'MR is an IV approach using a genetic polymorphism linked to the exposure as the instrument. Because alleles segregate randomly at gamete formation and conception, genotype assignment is independent of behavioral/environmental confounders.',
      slide: 'Slide 22'
    },
    {
      id: 'w8-fc10',
      front: 'In the MTHFR 677T example of Mendelian Randomization, identify the instrument, exposure, and outcome.',
      back: 'Instrument: MTHFR 677T (TT) genetic polymorphism.\nExposure: Higher plasma homocysteine levels (mimicking low folate).\nOutcome: Cardiovascular disease (CVD).',
      slide: 'Slides 24–25'
    },
    {
      id: 'w8-fc11',
      front: 'In the ALDH2*2 Mendelian Randomization study of alcohol and esophageal cancer, why did *2*2 homozygotes have OR=0.36 while *1*2 heterozygotes had OR=3.19?',
      back: '*2*2 homozygotes suffer severe adverse symptoms (nausea, headache, drowsiness) after drinking, preventing heavy drinking (lower risk, OR=0.36). *1*2 heterozygotes lack severe reactions so they still drink, yet have impaired acetaldehyde clearance (higher risk, OR=3.19).',
      slide: 'Slide 28'
    },
    {
      id: 'w8-fc12',
      front: 'What is Linkage Disequilibrium, and which IV assumption does it violate in Mendelian Randomization?',
      back: 'Linkage disequilibrium occurs when the genetic polymorphism used as an instrument is linked (associated) with other genetic variants that directly affect outcome risk. It violates Condition 3 (Independence — confounding of the instrument–outcome association).',
      slide: 'Slide 31'
    },
    {
      id: 'w8-fc13',
      front: 'Define Propensity Score and state the two main ways it is used to control confounding.',
      back: 'Propensity score = an individual’s predicted probability of being exposed given a set of relevant covariates.\nTwo main uses: (1) Propensity Score Matching (matching exposed and unexposed with similar scores); (2) Covariate Adjustment (including PS as a single covariate in a regression model).',
      slide: 'Slides 32, 34, 38'
    },
    {
      id: 'w8-fc14',
      front: 'What is the key difference in what is modeled between Direct Regression Adjustment and Propensity Score methods?',
      back: 'Direct regression adjustment models the OUTCOME using all covariates. Propensity score methods model EXPOSURE STATUS using all covariates to estimate each person’s probability of exposure.',
      slide: 'Slide 33'
    }
  ],
  mcqs: [
    {
      id: 'w8-mcq1',
      question: 'In a cohort study where participants have varying follow-up durations and substantial loss to follow-up (censoring), which regression model is most appropriate to estimate the relative instantaneous risk?',
      options: [
        'Ordinary least squares linear regression',
        'Logistic regression',
        'Cox proportional hazards regression',
        'Direct age-standardization'
      ],
      answer: 2,
      explanation: 'Unlike logistic regression (which assumes complete follow-up), Cox regression accounts for both the exact timing of events and censoring times.',
      slide: 'Slide 7'
    },
    {
      id: 'w8-mcq2',
      question: 'In the tire-wear analogy for the Cox model, if cars with old tires have twice the instantaneous hazard of failure as cars with new tires at every point during observation even as baseline hazard rises over time, this illustrates:',
      options: [
        'Additive interaction',
        'The proportional hazards assumption',
        'Overdispersion in Poisson regression',
        'Exclusion restriction'
      ],
      answer: 1,
      explanation: 'Proportional hazards means the hazard ratio ($HR = e^{b_1} = 2$) stays constant throughout follow-up even when the underlying baseline hazard $h_0(t)$ changes over time.',
      slide: 'Slides 4–5, 8'
    },
    {
      id: 'w8-mcq3',
      question: 'When decomposing an incidence rate into event count and person-time in Poisson regression, how is person-time incorporated into the model?',
      options: [
        'As an interaction term with the primary exposure',
        'As $\\ln(\\text{person-time})$ incorporated as an offset (into the intercept), while the outcome becomes the event count',
        'As a propensity score matching caliper',
        'By dividing the regression coefficient $b_1$ by person-time'
      ],
      answer: 1,
      explanation: 'Since $\\ln(\\text{events}/\\text{person-time}) = \\ln(\\text{events}) - \\ln(\\text{person-time})$, moving $\\ln(\\text{person-time})$ to the right side turns the outcome into a count modeled by the Poisson distribution.',
      slide: 'Slide 10'
    },
    {
      id: 'w8-mcq4',
      question: 'Which condition of a valid Instrumental Variable states that the instrument affects the outcome ONLY through the exposure (with no alternative causal pathway)?',
      options: [
        'Relevance',
        'Exclusion restriction',
        'Independence',
        'Proportionality'
      ],
      answer: 1,
      explanation: 'Exclusion restriction requires that the instrument influences the outcome exclusively via the exposure of interest, with no direct or alternative pathway.',
      slide: 'Slide 15'
    },
    {
      id: 'w8-mcq5',
      question: 'In the childhood schooling → old-age memory IV example using compulsory state schooling laws, why might Condition 3 (Independence) be violated?',
      options: [
        'Compulsory schooling laws strongly increase years of education.',
        'States with stricter schooling laws may also have higher SES, better healthcare, or stronger public health policies that independently affect cognitive function in old age.',
        'Memory is measured as a continuous variable.',
        'Schooling occurs earlier in life than memory testing.'
      ],
      answer: 1,
      explanation: 'If stricter schooling states systematically differ in SES and public health programs that affect late-life cognition, the instrument–outcome relationship is confounded (violating Independence).',
      slide: 'Slides 16, 21'
    },
    {
      id: 'w8-mcq6',
      question: 'In Mendelian Randomization, Linkage Disequilibrium (where the genetic instrument is linked with another variant affecting the disease) violates which IV requirement?',
      options: [
        'Condition 1: Relevance',
        'Condition 3: Independence (not associated with confounders of the exposure–outcome association)',
        'The proportional hazards assumption',
        'The 0.2 SD caliper rule'
      ],
      answer: 1,
      explanation: 'The lecture explicitly identifies linkage disequilibrium as a violation of the third IV condition (Independence), because the polymorphism is associated with another genetic confounder that alters disease risk.',
      slide: 'Slide 31'
    },
    {
      id: 'w8-mcq7',
      question: 'In the smoking cessation counseling MI study (Ontario, Canada), what caliper criterion was used to match treated and untreated patients?',
      options: [
        'Exact match on all 33 covariates',
        'Within 0.2 standard deviation units of the logit of the propensity score',
        'Within 5% of the hazard ratio',
        'Within 1.0 unit of the crude odds ratio'
      ],
      answer: 1,
      explanation: 'Using 33 covariates to estimate propensity scores, treated and untreated subjects were matched within 0.2 SD of the logit of the propensity score, yielding 646 well-balanced matched pairs.',
      slide: 'Slide 36'
    },
    {
      id: 'w8-mcq8',
      question: 'Why is Propensity Score Matching (PSM) generally more efficient than Direct Covariate Matching when there are many confounders (e.g., 10–33 covariates)?',
      options: [
        'PSM eliminates unmeasured confounding completely.',
        'Matching on a single scalar score avoids the curse of dimensionality where finding exact matches across many covariates simultaneously becomes nearly impossible.',
        'PSM does not require checking covariate balance after matching.',
        'PSM automatically handles right-censored survival data.'
      ],
      answer: 1,
      explanation: 'Direct matching on many covariates makes it very hard to find individuals matching on every criterion simultaneously, whereas PSM summarizes all covariates into one score (though balance must still be checked on each covariate afterward!).',
      slide: 'Slides 34, 37'
    },
    {
      id: 'w8-mcq9',
      question: 'After performing Propensity Score Matching, how should an investigator verify whether matching was well performed?',
      options: [
        'Check whether the p-value of the outcome became < 0.05.',
        'Check balance in each individual covariate (e.g., Standardized Mean Differences, SMD) before and after PSM.',
        'Verify that the propensity score equals 0.5 for every participant.',
        'Confirm that all original participants were retained without any exclusions.'
      ],
      answer: 1,
      explanation: 'Both direct covariate matching and PSM require checking covariate balance (e.g., SMD before vs. after matching) for every covariate to verify that exposed and unexposed groups became comparable.',
      slide: 'Slides 37, 39'
    },
    {
      id: 'w8-mcq10',
      question: 'Which statement about Propensity Score methods vs. Instrumental Variable (IV) methods is TRUE?',
      options: [
        'Both PSM and IV control for unmeasured confounding equally well.',
        'PSM only controls for measured confounders included in the PS model, whereas a valid IV can control for unmeasured confounding.',
        'IV models the probability of exposure given measured covariates; PSM uses a genetic variant.',
        'PSM cannot be used with logistic or Cox regression.'
      ],
      answer: 1,
      explanation: 'Propensity scores balance measured covariates (mimicking randomization on observed variables), whereas a valid IV exploits exogenous variation to estimate causal effects even in the presence of unmeasured confounding.',
      slide: 'Slides 14, 32–33, 38'
    }
  ],
  shortAnswers: [
    {
      id: 'w8-sa1',
      question: 'Explain the proportional hazards assumption of the Cox model and contrast Cox regression with logistic regression.',
      modelAnswer: 'The Cox proportional hazards model assumes that at any time $t$ during follow-up, the hazard in the exposed group $h_1(t)$ equals the baseline hazard in the unexposed group $h_0(t)$ multiplied by a constant factor $e^{b_1}$ (i.e., the hazard ratio is constant over time even if baseline hazards change). Unlike logistic regression—which models cumulative incidence odds and assumes complete follow-up—Cox regression accounts for both the exact timing of events and censoring times for participants lost to follow-up.',
      rubric: [
        'Defines proportional hazards: $h_1(t) = h_0(t) \\cdot e^{b_1}$ (constant HR across follow-up)',
        'Notes baseline hazards themselves may vary over time',
        'Contrasts with logistic regression: Cox incorporates event timing and censoring; logistic assumes complete follow-up'
      ],
      slide: 'Slides 3–8'
    },
    {
      id: 'w8-sa2',
      question: 'Describe Poisson regression as a log-linear model, explain how person-time is handled, and interpret $e^{b_1}$.',
      modelAnswer: 'Poisson regression is used for incidence rates or counts of rare events in large populations, assuming event counts follow a Poisson distribution (characterized by a single mean parameter $\\lambda$). It models $\\ln(\\text{rate}) = b_0 + b_1 x_1 + \\dots + b_k x_k$. Decomposing rate = events / person-time gives $\\ln(\\text{events}) = \\ln(\\text{person-time}) + b_0 + b_1 x_1 + \\dots + b_k x_k$, where $\\ln(\\text{person-time})$ is absorbed as an offset. The antilog $e^{b_1}$ represents the adjusted Rate Ratio (IRR) comparing exposed to unexposed.',
      rubric: [
        'Identifies use for incidence rates / rare event counts & Poisson parameter $\\lambda$',
        'Shows log-linear form and decomposes rate into events and $\\ln(\\text{person-time})$ offset',
        'Correctly interprets $e^{b_1}$ as adjusted Rate Ratio (IRR)'
      ],
      slide: 'Slides 9–12'
    },
    {
      id: 'w8-sa3',
      question: 'State the three conditions required for a valid Instrumental Variable (IV), and describe two ways an instrument can fail to mimic randomization.',
      modelAnswer: 'Three conditions: (1) Relevance—the instrument strongly influences/is associated with the exposure; (2) Exclusion restriction—the instrument affects the outcome ONLY through the exposure (no alternative pathway); (3) Independence—the instrument is unrelated to any confounders of the exposure–outcome association. Two failure modes: (a) Weak instrument (e.g., state cigarette prices weakly predict lifetime smoking when people move), causing biased inference; (b) Confounding of the instrument–outcome link (violating Independence, e.g., states with stricter schooling laws also have different SES/healthcare policies).',
      rubric: [
        'States Relevance accurately',
        'States Exclusion restriction accurately',
        'States Independence accurately',
        'Explains both failure modes (weak instrument & confounded instrument–outcome association) with examples'
      ],
      slide: 'Slides 15, 20–21'
    },
    {
      id: 'w8-sa4',
      question: 'Explain Mendelian Randomization (MR) using either the MTHFR–homocysteine–CVD or ALDH2–alcohol–esophageal cancer example, and state two key limitations of MR.',
      modelAnswer: 'Mendelian Randomization uses a genetic polymorphism linked to an exposure as an IV. Because alleles segregate randomly at conception, the genotype–outcome association is theoretically free of lifestyle/environmental confounding. In the MTHFR example, the 677T (TT) variant reduces enzyme activity and raises plasma homocysteine (mimicking low folate) without dietary confounding, allowing causal evaluation of homocysteine on CVD. Limitations: (1) Cannot be used unless a genetic trait strongly associated with the exposure exists; (2) Linkage disequilibrium—if the variant is linked with another gene affecting the outcome, Condition 3 (Independence) is violated.',
      rubric: [
        'Defines MR as genetic IV exploiting random segregation at conception',
        'Accurately walks through MTHFR or ALDH2 example (instrument → exposure → outcome)',
        'Limitation 1: requires a strongly associated genetic variant',
        'Limitation 2: Linkage disequilibrium violates Independence (Condition 3)'
      ],
      slide: 'Slides 22–31'
    },
    {
      id: 'w8-sa5',
      question: 'Compare Propensity Score Matching (PSM) with Direct Regression Adjustment and Direct Covariate Matching.',
      modelAnswer: 'Direct regression adjustment models the OUTCOME as a function of exposure and all covariates, whereas propensity score methods model EXPOSURE STATUS as a function of covariates to compute a single scalar probability of exposure. Compared to direct covariate matching (which matches individuals on every covariate simultaneously and breaks down when there are many covariates), PSM matches exposed and unexposed subjects on a single propensity score to balance covariate distributions across groups—much easier with high-dimensional covariates (e.g., 33 variables), though covariate balance (e.g., SMD) must still be checked for every variable afterward.',
      rubric: [
        'Contrasts what is modeled: Outcome (direct regression) vs. Exposure probability (PS)',
        'Contrasts direct covariate matching vs. PSM when covariates are numerous',
        'Notes PSM goal is balancing covariate distributions between groups',
        'Notes balance must still be verified on each individual covariate'
      ],
      slide: 'Slides 32–37'
    },
    {
      id: 'w8-sa6',
      question: 'Describe the two-stage least squares (2SLS) procedure for IV estimation and explain why simply substituting the instrument for the exposure in one regression is insufficient.',
      modelAnswer: 'In 2SLS: Stage 1 regresses the exposure on the instrument and measured covariates to obtain predicted exposure values (reflecting only the unconfounded variation induced by the instrument). Stage 2 regresses the outcome on this predicted exposure and covariates to estimate the causal exposure effect. Simply replacing the exposure with the instrument in a single outcome regression only estimates the instrument–outcome association, not the magnitude of the exposure’s causal effect on the outcome.',
      rubric: [
        'Stage 1: Exposure regressed on instrument (+ covariates) → predicted exposure',
        'Stage 2: Outcome regressed on predicted exposure (+ covariates)',
        'Explains direct substitution yields instrument–outcome effect rather than exposure effect'
      ],
      slide: 'Slide 17'
    }
  ],
  calculations: [
    {
      id: 'w8-calc1',
      title: 'Cox Model: Interpreting Hazard Ratios',
      prompt: 'In a Cox proportional hazards model for mortality, the regression coefficient for smoking (Yes=1 vs. No=0) is $b_1 = 0.693$, and the baseline hazard at year 5 among non-smokers is $h_0(5) = 0.015$. Compute the Hazard Ratio (HR) for smoking and the hazard among smokers at year 5 ($h_1(5)$). Enter $h_1(5)$ (rounded to 3 decimal places).',
      unit: 'hazard at t=5',
      expectedNumeric: 0.03,
      tolerance: 0.002,
      steps: [
        'Compute Hazard Ratio: $HR = e^{b_1} = e^{0.693} = 2.00$.',
        'By the proportional hazards assumption, $h_1(t) = h_0(t) \\times HR$ at every time $t$.',
        'At $t = 5$: $h_1(5) = 0.015 \\times 2.00 = \\mathbf{0.030}$.'
      ],
      slide: 'Slides 3–6'
    },
    {
      id: 'w8-calc2',
      title: 'Poisson Regression: Rate Ratio & Expected Count',
      prompt: 'A fitted Poisson log-linear model is $\\ln(\\text{Events}) = \\ln(\\text{Person-Years}) - 6.00 + 0.405 \\times \\text{Exposed}$. Calculate the adjusted Incidence Rate Ratio (IRR) comparing exposed ($1$) to unexposed ($0$). Round to 2 decimal places.',
      unit: 'IRR',
      expectedNumeric: 1.5,
      tolerance: 0.02,
      steps: [
        'In a Poisson log-linear rate model, the antilog of the exposure coefficient gives the adjusted rate ratio.',
        '$IRR = e^{b_1} = e^{0.405} = \\mathbf{1.50}$ (exposed individuals have a 50% higher incidence rate than unexposed).'
      ],
      slide: 'Slides 9–11'
    },
    {
      id: 'w8-calc3',
      title: 'Propensity Score Matching: Caliper & Pairing Logic',
      prompt: 'In the Ontario MI study (2,342 total survivors: 1,588 treated with smoking cessation counseling, 754 untreated), 646 matched pairs were formed within 0.2 SD of logit(PS). What percentage of the untreated group (754 patients) was successfully matched? Round to 1 decimal place.',
      unit: '% matched',
      expectedNumeric: 85.7,
      tolerance: 0.2,
      steps: [
        'Number of matched untreated patients = 646 (1:1 matching produces 646 treated and 646 untreated).',
        'Percentage of untreated patients matched = $(646 / 754) \\times 100 = \\mathbf{85.7\\%}$.',
        'Note: Total matched cohort = $646 \\times 2 = 1{,}292$ patients (55.2% of original 2,342), trading some sample size for strong covariate balance across all 33 characteristics.'
      ],
      slide: 'Slide 36'
    }
  ]
};
