// Week 9: Population Attributable Fraction (Source: Nov_16_PAF.pdf)
export const week9 = {
  id: 'week9',
  weekLabel: 'Week 9',
  shortTitle: 'PAF',
  title: 'Population Attributable Fraction (PAF)',
  lecturer: 'Yoon-Jung Choi',
  date: 'November 16, 2026',
  pdfUrl: '/pdfs/week9.pdf',
  pdfName: 'Nov_16_PAF.pdf',
  accent: '#b45309',
  overview:
    'Covers Attributable Risk and Attributable Fraction in the exposed ($AF_e$), Population Attributable Fraction ($PAF$), algebraic derivation of Levin’s formula, formulas for binary/categorical/continuous exposures, Joint PAF across multiple risk factors, and practical national cancer PAF estimation methodology in Korea (latent period, IARC/WCRF criteria, cohort meta-analysis).',
  learningObjectives: [
    'Distinguish Attributable Fraction in the exposed ($AF_e$) from Population Attributable Fraction ($PAF$).',
    'Derive Levin’s formula for PAF from total population incidence, unexposed incidence, exposure prevalence ($P$), and relative risk ($RR$).',
    'Apply the appropriate PAF formula for binary, multi-category (e.g., never/former/current smoker), and continuous exposures.',
    'Explain why individual PAFs cannot simply be summed and derive the Joint PAF formula $1 - \\prod (1 - PAF_i)$.',
    'Describe the real-world workflow for estimating national cancer PAFs (IARC Group 1 / WCRF selection, 15-year latency, cohort linkage + Cox HR meta-analysis).'
  ],
  sections: [
    {
      heading: '1. Exposed Attributable Risk vs. Population Attributable Fraction',
      bullets: [
        '<strong>Attributable Risk in the Exposed ($AR_e$):</strong> $I_e - I_u$, the incidence in the exposed group attributable to the exposure.',
        '<strong>Attributable Fraction in the Exposed ($AF_e$):</strong> $\\frac{I_e - I_u}{I_e} = \\frac{RR - 1}{RR}$, the proportion of disease in the <em>exposed</em> group attributable to the exposure.',
        '<strong>Population Attributable Fraction ($PAF$):</strong> $\\frac{I_t - I_u}{I_t}$, the proportion of disease in the <em>total population</em> (exposed + unexposed) that would be prevented if the exposure were completely eliminated.',
        '<strong>Boundary intuition:</strong> If 100% of the population is exposed ($P=1$), $PAF = AF_e$; if 0% is exposed ($P=0$), $PAF = 0$. In reality ($0 < P < 1$), $PAF$ depends on <strong>both</strong> the strength of association ($RR$) and the prevalence of exposure ($P$).'
      ]
    },
    {
      heading: '2. PAF Formulas by Exposure Variable Type',
      table: {
        caption: 'PAF Formulas Across Variable Types (Lecture Slide 9)',
        headers: ['Variable Type', 'Formula', 'Key Notes'],
        rows: [
          ['Binary (Levin’s formula)', '$PAF = \\frac{P(RR - 1)}{P(RR - 1) + 1}$', '$P$ = exposure prevalence (proportion); $RR$ = relative risk'],
          ['Categorical ($K$ exposure levels)', '$PAF(\\%) = \\frac{\\sum_{k=1}^K P_k (RR_k - 1)}{\\sum_{k=1}^K P_k (RR_k - 1) + 1} \\times 100$', 'e.g., Former smoker ($k=1$) and Current smoker ($k=2$) vs. Non-smoker ($RR=1$)'],
          ['Continuous', '$AF = \\frac{RR - 1}{RR} = \\frac{e^{\\beta \\cdot \\text{dose}} - 1}{e^{\\beta \\cdot \\text{dose}}}$', 'Derived from log-linear dose-response slope $\\beta$'],
          ['Joint PAF (multiple independent factors)', '$PAF_{\\text{joint}} = 1 - \\prod_{i=1}^n (1 - PAF_i)$', 'Prevents double-counting overlap ($PAF_1 \\cap PAF_2$); assumes independence']
        ]
      }
    },
    {
      heading: '3. Deriving Levin’s Formula & Joint PAF',
      bullets: [
        '<strong>Levin’s derivation:</strong> Write total population incidence as $I_t = I_e \\cdot P + I_u \\cdot (1 - P)$. Substitute into $PAF = \\frac{I_t - I_u}{I_t}$ and divide both numerator and denominator by $I_u$. Since $I_e / I_u = RR$, we get $\\frac{RR \\cdot P + (1 - P) - 1}{RR \\cdot P + (1 - P)} = \\frac{P(RR - 1)}{P(RR - 1) + 1}$.',
        '<strong>Joint PAF derivation (2 factors):</strong> Simply adding $PAF_1 + PAF_2$ double-counts the intersection $PAF_1 \\cap PAF_2$. Subtracting once (assuming independence, $PAF_1 \\cap PAF_2 = PAF_1 \\cdot PAF_2$): $PAF_{\\text{joint}} = PAF_1 + PAF_2 - PAF_1 PAF_2 = 1 - (1 - PAF_1)(1 - PAF_2)$.',
        '<strong>Generalizing to $n$ factors:</strong> $PAF_{\\text{joint}} = 1 - \\prod_{i=1}^n (1 - PAF_i)$.'
      ]
    },
    {
      heading: '4. Korean National Cancer PAF Estimation Strategy (Applied Case)',
      bullets: [
        '<strong>Risk factor & cancer site selection:</strong> Selected 9 major modifiable factors (smoking, alcohol, obesity, physical inactivity, reproductive/hormonal, infections [<em>H. pylori</em>, HBV, HCV, HPV], diet, occupation, environment). Cancer sites chosen using <strong>IARC Group 1</strong> (sufficient evidence) and <strong>WCRF</strong> standards (for obesity, physical inactivity, reproductive factors not in IARC Monographs).',
        '<strong>15-Year Latency Assumption:</strong> To estimate cancer PAF around 2020, exposure prevalence was taken from <strong>KNHANES 2005</strong> (~15 years earlier) to reflect cancer induction/latency.',
        '<strong>Meta-Analysis of 4 Korean Cohorts linked to Korea Cancer Registry:</strong> KoGES ($N\\approx 230\\text{k}$), NHIS Health Exam ($N\\approx 7.5\\text{–}8\\text{M}$), KNHANES ($N\\approx 73\\text{–}80\\text{k}$), and KCPS-II ($N\\approx 148.6\\text{k}$). Cox PH models estimated HRs per cohort, then meta-analyzed.',
        '<strong>Smoking PAF Contrast (Men vs. Women):</strong> In KNHANES 2005, smoking prevalence in Men was 52.79% current / 31.49% former vs. Women 5.78% current / 4.31% former → Overall cancer PAF due to smoking = <strong>17.40% in men</strong> (lung 57.85%) vs. <strong>1.64% in women</strong> (lung 11.55%, larynx 51.70% due to very high RR = 15.45).'
      ]
    }
  ],
  formulas: [
    {
      name: 'PAF from Incidences',
      latex: 'PAF = \\frac{I_{\\text{total}} - I_{\\text{unexposed}}}{I_{\\text{total}}}, \\quad I_{\\text{total}} = P \\cdot I_e + (1 - P) \\cdot I_u',
      note: 'Proportion of disease in the total population attributable to the exposure.'
    },
    {
      name: 'Levin’s Formula (Binary Exposure)',
      latex: 'PAF = \\frac{P(RR - 1)}{P(RR - 1) + 1}',
      note: 'Shows PAF increases with both exposure prevalence $P$ and relative risk $RR$.'
    },
    {
      name: 'Categorical Exposure PAF',
      latex: 'PAF(\\%) = \\frac{\\sum_{k=1}^{K} P_k (RR_k - 1)}{\\sum_{k=1}^{K} P_k (RR_k - 1) + 1} \\times 100',
      note: 'Sums excess risk contributions across all non-reference categories $k=1,\\dots,K$.'
    },
    {
      name: 'Joint PAF (Multiple Risk Factors)',
      latex: 'PAF_{\\text{joint}} = 1 - \\prod_{i=1}^{n} (1 - PAF_i)',
      note: 'Prevents double-counting overlapping attributable cases across multiple factors.'
    }
  ],
  flashcards: [
    {
      id: 'w9-fc1',
      front: 'What is the conceptual difference between Attributable Fraction in the Exposed ($AF_e$) and Population Attributable Fraction ($PAF$)?',
      back: '$AF_e$ is the proportion of disease in the EXPOSED group attributable to the exposure. $PAF$ is the proportion of disease in the TOTAL POPULATION (both exposed and unexposed) that would be prevented if the exposure were completely eliminated.',
      slide: 'Slides 3, 6'
    },
    {
      id: 'w9-fc2',
      front: 'Write Levin’s formula for PAF of a binary exposure.',
      back: '$PAF = \\frac{P(RR - 1)}{P(RR - 1) + 1}$, where $P$ is the prevalence of exposure in the population and $RR$ is the relative risk.',
      slide: 'Slides 8–9'
    },
    {
      id: 'w9-fc3',
      front: 'How do you express total population incidence $I_t$ when you only know $I_e$, $I_u$, and exposure prevalence $P$?',
      back: '$I_t = I_e \\cdot P + I_u \\cdot (1 - P)$ (weighted average of exposed and unexposed incidences).',
      slide: 'Slides 6–8'
    },
    {
      id: 'w9-fc4',
      front: 'What happens to PAF at the two extreme values of exposure prevalence ($P = 0\\%$ and $P = 100\\%$)?',
      back: 'If $P = 0\\%$, $PAF = 0\\%$ (no impact of eliminating an absent exposure).\nIf $P = 100\\%$, $PAF = \\frac{RR-1}{RR} = AF_e$ (the entire population is exposed).',
      slide: 'Slides 5, 8'
    },
    {
      id: 'w9-fc5',
      front: 'Write the PAF formula for a categorical exposure with $K$ exposed levels (e.g., former and current smoking).',
      back: '$PAF(\\%) = \\frac{\\sum_{k=1}^K P_k (RR_k - 1)}{\\sum_{k=1}^K P_k (RR_k - 1) + 1} \\times 100$.',
      slide: 'Slide 9'
    },
    {
      id: 'w9-fc6',
      front: 'Write the Attributable Fraction formula given for a continuous exposure with dose-response slope $\\beta$.',
      back: '$AF = \\frac{RR - 1}{RR} = \\frac{e^{\\beta \\cdot \\text{dose}} - 1}{e^{\\beta \\cdot \\text{dose}}}$.',
      slide: 'Slide 9'
    },
    {
      id: 'w9-fc7',
      front: 'Why can’t you simply add $PAF_1 + PAF_2$ to calculate the Joint PAF of two risk factors?',
      back: 'Because cases caused by BOTH risk factors (the intersection $PAF_1 \\cap PAF_2$) would be counted twice! You must subtract the overlap once: $PAF_1 + PAF_2 - PAF_1 PAF_2 = 1 - (1 - PAF_1)(1 - PAF_2)$.',
      slide: 'Slide 10'
    },
    {
      id: 'w9-fc8',
      front: 'Write the general Joint PAF formula for $n$ independent risk factors.',
      back: '$PAF_{\\text{joint}} = 1 - \\prod_{i=1}^n (1 - PAF_i)$.',
      slide: 'Slide 10'
    },
    {
      id: 'w9-fc9',
      front: 'In the Korean national cancer PAF project, what two international reference criteria were used to select which cancer types are linked to each risk factor?',
      back: '1. IARC Monographs (Group 1 carcinogenic factors with sufficient evidence).\n2. World Cancer Research Fund (WCRF) standards for factors not covered in IARC Monographs (such as obesity, physical inactivity, and reproductive/hormonal factors).',
      slide: 'Slide 15'
    },
    {
      id: 'w9-fc10',
      front: 'Why did the Korean cancer PAF estimation use KNHANES 2005 exposure prevalence data rather than contemporaneous prevalence?',
      back: 'To account for an assumed 15-year latent period between exposure to carcinogenic risk factors and subsequent cancer incidence.',
      slide: 'Slide 17'
    },
    {
      id: 'w9-fc11',
      front: 'Name the four Korean cohorts linked with the Korea Cancer Registry to meta-analyze HRs for the PAF project.',
      back: '1. KoGES (Korean Genome Epidemiological Study)\n2. NHIS (National Health Insurance Service health examination cohort)\n3. KNHANES\n4. KCPS-II (Korean Cancer Prevention Study II)',
      slide: 'Slides 17–21'
    },
    {
      id: 'w9-fc12',
      front: 'Why was the overall smoking cancer PAF so much higher in Korean men (17.40%) than in women (1.64%), even though women had a very high RR for some cancers (e.g., larynx RR=15.45)?',
      back: 'Because PAF depends heavily on exposure prevalence as well as RR. Smoking prevalence in 2005 was ~84% ever-smokers in men (52.8% current, 31.5% former) versus only ~10% in women (5.8% current, 4.3% former).',
      slide: 'Slides 24–26'
    },
    {
      id: 'w9-fc13',
      front: 'What two key inputs are required to compute Levin’s PAF for a disease?',
      back: '1. Exposure prevalence ($P$) in the target population (typically lagged for latency).\n2. Relative Risk ($RR$, or meta-analyzed $HR$ from cohort studies).',
      slide: 'Slides 8–9, 17'
    }
  ],
  mcqs: [
    {
      id: 'w9-mcq1',
      question: 'Which statement best defines Population Attributable Fraction (PAF)?',
      options: [
        'The proportion of disease among exposed persons that is caused by the exposure',
        'The proportion of disease in the total population that would be prevented if the exposure were completely eliminated',
        'The difference in incidence rates between exposed and unexposed groups',
        'The ratio of exposure prevalence in cases to exposure prevalence in controls'
      ],
      answer: 1,
      explanation: 'PAF quantifies the fraction of total population disease burden attributable to an exposure (i.e., preventable if exposure were completely eliminated).',
      slide: 'Slide 6'
    },
    {
      id: 'w9-mcq2',
      question: 'In deriving Levin’s formula from $PAF = \\frac{P \\cdot I_e + (1-P) I_u - I_u}{P \\cdot I_e + (1-P) I_u}$, what algebraic step converts the incidences into Relative Risk ($RR$)?',
      options: [
        'Subtracting $I_e$ from numerator and denominator',
        'Dividing both numerator and denominator by the unexposed incidence $I_u$',
        'Multiplying both numerator and denominator by exposure prevalence $P$',
        'Taking the natural logarithm of both sides'
      ],
      answer: 1,
      explanation: 'Dividing numerator and denominator by $I_u$ replaces $I_e / I_u$ with $RR$ and $I_u / I_u$ with $1$, yielding $\\frac{P(RR-1)}{P(RR-1)+1}$.',
      slide: 'Slide 8'
    },
    {
      id: 'w9-mcq3',
      question: 'An exposure has a high $RR = 5.0$, but its prevalence in the population is only $P = 2\\%$ ($0.02$). What is its PAF?',
      options: [
        '80.0%',
        '7.4%',
        '16.7%',
        '40.0%'
      ],
      answer: 1,
      explanation: '$PAF = \\frac{0.02(5 - 1)}{0.02(5 - 1) + 1} = \\frac{0.08}{1.08} = 0.0741 = 7.4\\%$. Even a strong risk factor has a modest PAF when rare in the population.',
      slide: 'Slides 8–9'
    },
    {
      id: 'w9-mcq4',
      question: 'If Risk Factor 1 has $PAF_1 = 30\\%$ and independent Risk Factor 2 has $PAF_2 = 20\\%$, what is their Joint PAF?',
      options: [
        '50%',
        '44%',
        '6%',
        '56%'
      ],
      answer: 1,
      explanation: '$PAF_{\\text{joint}} = 1 - (1 - 0.30)(1 - 0.20) = 1 - (0.70)(0.80) = 1 - 0.56 = 0.44$ (44%). Simply summing to 50% double-counts the 6% overlap.',
      slide: 'Slide 10'
    },
    {
      id: 'w9-mcq5',
      question: 'Why does the Joint PAF formula $1 - \\prod (1 - PAF_i)$ produce a value smaller than $\\sum PAF_i$ (when all $PAF_i > 0$)?',
      options: [
        'Because risk factors always cancel each other out biologically',
        'Because summing individual PAFs double-counts disease cases attributable to multiple risk factors simultaneously (the intersection)',
        'Because Levin’s formula overestimates prevalence',
        'Because relative risks must be averaged before multiplying'
      ],
      answer: 1,
      explanation: 'When multiple risk factors act on the same disease, their attributable fractions overlap; subtracting the intersection prevents double-counting and ensures Joint PAF never exceeds 100%.',
      slide: 'Slide 10'
    },
    {
      id: 'w9-mcq6',
      question: 'In the Korean cancer PAF project, which criterion was used to select cancer types associated with obesity, physical inactivity, and reproductive factors (which are not covered in IARC Monographs)?',
      options: [
        'CDC Clinical Guidelines',
        'World Cancer Research Fund (WCRF) standards',
        'Only statistically significant p-values from NHIS',
        'Framingham Heart Study criteria'
      ],
      answer: 1,
      explanation: 'The expert committee agreed to use IARC Group 1 (sufficient evidence) where available, and WCRF standards for factors not included in IARC Monographs.',
      slide: 'Slide 15'
    },
    {
      id: 'w9-mcq7',
      question: 'What latent period was assumed in the Korean cancer PAF estimation strategy, and which survey provided exposure prevalence?',
      options: [
        '5 years; KNHANES 2015',
        '15 years; KNHANES 2005',
        '30 years; KoGES 1990',
        'No latent period; contemporaneous NHIS data'
      ],
      answer: 1,
      explanation: 'The consensus strategy assumed a 15-year latent period and used exposure prevalence from KNHANES 2005.',
      slide: 'Slide 17'
    },
    {
      id: 'w9-mcq8',
      question: 'In the categorical PAF formula $PAF = \\frac{\\sum P_k(RR_k - 1)}{\\sum P_k(RR_k - 1) + 1}$, if an exposure category has $RR_k < 1$ (e.g., non-significant protective point estimate in a causal carcinogen), how was it treated in the Korean smoking PAF table (e.g., myeloid leukemia in men, $RR < 1$)?',
      options: [
        'Reported as a large negative PAF',
        'Set to 0.00% PAF',
        'Inverted to $1/RR$',
        'Combined with lung cancer'
      ],
      answer: 1,
      explanation: 'In Slide 26, myeloid leukemia in men (where former/current smoker RRs were 0.93 and 0.87) has a reported PAF of 0.00%.',
      slide: 'Slides 23, 26'
    },
    {
      id: 'w9-mcq9',
      question: 'Which of the following increases PAF the most for a fixed relative risk $RR = 2.0$?',
      options: [
        'Increasing exposure prevalence $P$ from 10% to 50%',
        'Increasing the sample size of the cohort study',
        'Changing from a cohort design to a case-control design',
        'Measuring incidence per 10,000 instead of per 100,000'
      ],
      answer: 0,
      explanation: 'At $RR=2.0$: when $P=0.10$, $PAF = 0.10/1.10 = 9.1\\%$; when $P=0.50$, $PAF = 0.50/1.50 = 33.3\\%$. PAF is driven by exposure prevalence and RR, not sample size or rate scale.',
      slide: 'Slides 5, 8–9'
    },
    {
      id: 'w9-mcq10',
      question: 'In the Korean smoking PAF results (Slide 26), which cancer had the highest smoking PAF in men, and which had the highest in women?',
      options: [
        'Men: Stomach (19.5%); Women: Colorectal (0.08%)',
        'Men: Lung (57.85%); Women: Larynx (51.70%)',
        'Men: Liver (19.67%); Women: Cervix (4.97%)',
        'Men: Bladder (36.44%); Women: Lung (11.55%)'
      ],
      answer: 1,
      explanation: 'In men, lung cancer had the highest smoking PAF (57.85%), followed by larynx (39.05%) and bladder (36.44%). In women, larynx had the highest PAF (51.70%, driven by current smoker $RR=15.45$), followed by oesophagus (15.03%) and lung (11.55%).',
      slide: 'Slides 24, 26'
    }
  ],
  shortAnswers: [
    {
      id: 'w9-sa1',
      question: 'Derive Levin’s formula $PAF = \\frac{P(RR - 1)}{P(RR - 1) + 1}$ step-by-step starting from the incidence definition of PAF.',
      modelAnswer: 'By definition, $PAF = \\frac{I_t - I_u}{I_t}$. Total population incidence is the prevalence-weighted average of exposed and unexposed incidences: $I_t = P \\cdot I_e + (1 - P) \\cdot I_u$. Substituting into PAF gives $PAF = \\frac{P I_e + (1-P) I_u - I_u}{P I_e + (1-P) I_u}$. Dividing both numerator and denominator by $I_u$ (and using $RR = I_e / I_u$) yields $\\frac{P \\cdot RR + (1 - P) - 1}{P \\cdot RR + (1 - P)} = \\frac{P \\cdot RR - P}{P \\cdot RR - P + 1} = \\frac{P(RR - 1)}{P(RR - 1) + 1}$.',
      rubric: [
        'Starts from $PAF = (I_t - I_u) / I_t$',
        'Writes $I_t = P \\cdot I_e + (1 - P) \\cdot I_u$',
        'Divides numerator and denominator by $I_u$ and substitutes $RR = I_e / I_u$',
        'Simplifies cleanly to $\\frac{P(RR - 1)}{P(RR - 1) + 1}$'
      ],
      slide: 'Slide 8'
    },
    {
      id: 'w9-sa2',
      question: 'Explain why individual PAFs for multiple risk factors cannot simply be summed, and derive the Joint PAF formula for two and $n$ independent factors.',
      modelAnswer: 'Because a single disease case can be caused by more than one risk factor simultaneously, summing $PAF_1 + PAF_2$ double-counts the overlapping region ($PAF_1 \\cap PAF_2$). Subtracting the intersection once gives $PAF_{\\text{joint}} = PAF_1 + PAF_2 - PAF_1 \\cap PAF_2$. Assuming independence ($PAF_1 \\cap PAF_2 = PAF_1 \\cdot PAF_2$), we rewrite: $1 - (1 - PAF_1 - PAF_2 + PAF_1 PAF_2) = 1 - (1 - PAF_1)(1 - PAF_2)$. Generalized to $n$ independent factors: $PAF_{\\text{joint}} = 1 - \\prod_{i=1}^n (1 - PAF_i)$.',
      rubric: [
        'Explains double-counting of the intersection ($PAF_1 \\cap PAF_2$)',
        'Shows algebraic factorization $PAF_1 + PAF_2 - PAF_1 PAF_2 = 1 - (1-PAF_1)(1-PAF_2)$',
        'States general formula $1 - \\prod_{i=1}^n (1 - PAF_i)$ and independence assumption'
      ],
      slide: 'Slide 10'
    },
    {
      id: 'w9-sa3',
      question: 'Distinguish between $AF_e$ (Attributable Fraction in the Exposed) and $PAF$ (Population Attributable Fraction), and explain how exposure prevalence influences their relationship.',
      modelAnswer: '$AF_e = \\frac{I_e - I_u}{I_e} = \\frac{RR-1}{RR}$ measures the proportion of disease among EXPOSED individuals caused by the exposure and does not depend on exposure prevalence. $PAF = \\frac{I_t - I_u}{I_t} = \\frac{P(RR-1)}{P(RR-1)+1}$ measures the proportion of disease in the ENTIRE population preventable by eliminating the exposure. Because $PAF$ weights by exposure prevalence $P$, $PAF = 0$ when $P = 0$, $PAF$ increases monotonically with $P$, and $PAF$ equals $AF_e$ only when $P = 100\\%$.',
      rubric: [
        'Correctly defines $AF_e$ (exposed group only; independent of $P$)',
        'Correctly defines $PAF$ (total population; depends on both $RR$ and $P$)',
        'Explains boundary cases $P=0\\%$ ($PAF=0$) and $P=100\\%$ ($PAF=AF_e$)'
      ],
      slide: 'Slides 3, 5–8'
    },
    {
      id: 'w9-sa4',
      question: 'Outline the key methodological components of estimating national cancer PAFs as demonstrated in the Korean PAF study.',
      modelAnswer: '1. Risk factor & cancer site selection via expert consensus using IARC Group 1 (sufficient evidence) and WCRF standards (for factors outside IARC Monographs).\n2. Exposure prevalence ($P$) obtained from a nationally representative survey (KNHANES 2005) incorporating a 15-year latent period.\n3. Relative risks ($RR$/$HR$) estimated using Cox proportional hazards models across multiple large Korean cohorts (KoGES, NHIS, KNHANES, KCPS-II) linked to the Korea Cancer Registry, then combined via meta-analysis.\n4. Applying variable-appropriate PAF formulas (binary, categorical, continuous) and computing joint PAF across factors.',
      rubric: [
        'Mentions IARC Group 1 + WCRF criteria for risk factor/cancer selection',
        'Mentions 15-year latent period & nationally representative exposure prevalence (KNHANES 2005)',
        'Mentions linking Korean cohorts to Korea Cancer Registry, Cox PH HRs, and meta-analysis',
        'Mentions categorical/joint PAF computation'
      ],
      slide: 'Slides 15–22'
    },
    {
      id: 'w9-sa5',
      question: 'A public health planner must choose between targeting Risk Factor A ($RR = 4.0$, prevalence = 5%) vs. Risk Factor B ($RR = 1.6$, prevalence = 50%) for the same disease. Using PAF calculations, justify which target has the greater population-level impact.',
      modelAnswer: 'For Factor A: $PAF_A = \\frac{0.05(4.0 - 1)}{0.05(4.0 - 1) + 1} = \\frac{0.15}{1.15} = 13.0\\%$. For Factor B: $PAF_B = \\frac{0.50(1.6 - 1)}{0.50(1.6 - 1) + 1} = \\frac{0.30}{1.30} = 23.1\\%$. Even though Factor A has a much higher individual relative risk ($4.0$ vs. $1.6$), Factor B accounts for a substantially larger proportion of cases in the total population (23.1% vs. 13.0%) because it is far more prevalent. Therefore, a population-wide intervention targeting Factor B has greater overall preventive impact.',
      rubric: [
        'Calculates $PAF_A \\approx 13.0\\%$',
        'Calculates $PAF_B \\approx 23.1\\%$',
        'Explains that high prevalence can outweigh a lower RR at the population level'
      ],
      slide: 'Slides 5–9'
    }
  ],
  calculations: [
    {
      id: 'w9-calc1',
      title: 'Binary Levin’s PAF Calculation',
      prompt: 'Suppose the smoking prevalence in a population is $P = 44\\%$ ($0.44$) and the relative risk of coronary heart disease (CHD) among smokers compared to non-smokers is $RR = 1.75$. Calculate the Population Attributable Fraction (PAF) in percent (%). Round to 1 decimal place.',
      unit: '%',
      expectedNumeric: 24.8,
      tolerance: 0.2,
      steps: [
        'Apply Levin’s formula: $PAF = \\frac{P(RR - 1)}{P(RR - 1) + 1}$.',
        'Numerator: $0.44 \\times (1.75 - 1) = 0.44 \\times 0.75 = 0.33$.',
        'Denominator: $0.33 + 1 = 1.33$.',
        '$PAF = (0.33 / 1.33) \\times 100 = \\mathbf{24.8\\%}$.'
      ],
      slide: 'Slides 7–8'
    },
    {
      id: 'w9-calc2',
      title: 'Categorical PAF: Smoking & Lung Cancer in Korean Men',
      prompt: 'From the lecture tables for Korean men: Former smokers $P_1 = 31.49\\%$ ($RR_1 = 1.59$); Current smokers $P_2 = 52.79\\%$ ($RR_2 = 3.20$); Non-smokers $P_0 = 15.72\\%$ ($RR_0 = 1.00$). Using the categorical PAF formula, calculate the PAF (%) of lung cancer due to smoking in Korean men. Round to 1 decimal place.',
      unit: '%',
      expectedNumeric: 57.4,
      tolerance: 0.6,
      steps: [
        'Compute $\\sum P_k (RR_k - 1)$:',
        'Former smokers: $0.3149 \\times (1.59 - 1) = 0.3149 \\times 0.59 = 0.1858$.',
        'Current smokers: $0.5279 \\times (3.20 - 1) = 0.5279 \\times 2.20 = 1.1614$.',
        'Sum = $0.1858 + 1.1614 = 1.3472$.',
        '$PAF = \\frac{1.3472}{1.3472 + 1} \\times 100 = \\frac{1.3472}{2.3472} \\times 100 = \\mathbf{57.4\\%}$ (matches lecture Slide 26 table: ~57.85% using unrounded weights).'
      ],
      slide: 'Slides 9, 23, 25–26'
    },
    {
      id: 'w9-calc3',
      title: 'Categorical PAF: Smoking & Larynx Cancer in Korean Women',
      prompt: 'For Korean women (Slide 24–25): Current smokers $P_2 = 5.78\\%$ with larynx cancer $RR_2 = 15.45$ (no former smoker RR reported; treat as 0 excess). Calculate the smoking PAF (%) for female larynx cancer. Round to 1 decimal place.',
      unit: '%',
      expectedNumeric: 45.5,
      tolerance: 0.5,
      steps: [
        'Compute $P_2(RR_2 - 1) = 0.0578 \\times (15.45 - 1) = 0.0578 \\times 14.45 = 0.8352$.',
        '$PAF = \\frac{0.8352}{0.8352 + 1} \\times 100 = \\frac{0.8352}{1.8352} \\times 100 = \\mathbf{45.5\\%}$.',
        'Notice how an exceptionally strong $RR = 15.45$ produces a large PAF even with low smoking prevalence (5.78%).'
      ],
      slide: 'Slides 24–26'
    },
    {
      id: 'w9-calc4',
      title: 'Joint PAF of 3 Modifiable Risk Factors (Slide 34 Lab)',
      prompt: 'Suppose for a cancer site the individual PAFs are: Tobacco smoking = $17.4\\%$, Alcohol consumption = $6.0\\%$, and Excess body weight = $4.0\\%$. Assuming independence, calculate the Joint PAF (%) of these three factors combined. Round to 1 decimal place.',
      unit: '%',
      expectedNumeric: 25.5,
      tolerance: 0.2,
      steps: [
        'Use $PAF_{\\text{joint}} = 1 - (1 - PAF_1)(1 - PAF_2)(1 - PAF_3)$.',
        '$(1 - 0.174) = 0.826$; $(1 - 0.060) = 0.940$; $(1 - 0.040) = 0.960$.',
        'Product = $0.826 \\times 0.940 \\times 0.960 = 0.7454$.',
        '$PAF_{\\text{joint}} = (1 - 0.7454) \\times 100 = \\mathbf{25.5\\%}$ (smaller than simple sum $27.4\\%$ because overlaps are not double-counted).'
      ],
      slide: 'Slides 10, 34'
    }
  ]
};
