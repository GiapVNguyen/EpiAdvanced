// Week 11: Communicating Results of Epidemiologic Studies (Source: ch9 Communicating results of epi studies_2026.pdf)
export const week11 = {
  id: 'week11',
  weekLabel: 'Week 11',
  shortTitle: 'Communicating Results',
  title: 'Communicating Results of Epidemiologic Studies (Ch. 9)',
  lecturer: 'Moran Ki',
  date: 'November 30, 2026',
  pdfUrl: '/pdfs/week11.pdf',
  pdfName: 'ch9 Communicating results of epi studies_2026.pdf',
  accent: '#be123c',
  overview:
    'Covers systematic reporting mistakes and how to communicate epidemiologic findings accurately: What to Report across IMRAD sections (validity/reliability figures, confounder selection, cutoff rationale, unmodeled & parsimonious results, both additive & multiplicative interaction) and How to Report (avoiding scientific arrogance & verbosity, SMOG readability, proper inference on p-values/CIs/variable comparisons/heterogeneity tests, and best practices for Tables & Figures).',
  learningObjectives: [
    'List essential reporting items across Introduction, Methods, Results, and Discussion in epidemiologic manuscripts.',
    'Explain why unadjusted/parsimonious results and additive interaction should be reported alongside fully modeled multiplicative results.',
    'Compute and interpret the SMOG readability index.',
    'Identify key inferential fallacies: confusing statistical significance with strength/causality, comparing ORs across different variable units, using $p<0.05$ to screen confounders, and equating overlapping 95% CIs with homogeneity.',
    'Apply best-practice design rules for epidemiologic tables and figures (self-explanatory titles, units, shifting denominators, Tufte’s data-ink ratio, logarithmic vs. arithmetic scales).'
  ],
  sections: [
    {
      heading: '1. What to Report (IMRAD Reporting Checklist)',
      bullets: [
        '<strong>Introduction:</strong> Review rationale (biologic/psychosocial plausibility + what is new); state explicit hypotheses (including <em>a priori</em> interactions).',
        '<strong>Methods — Validity & Reliability:</strong> NEVER write vague phrases like <em>"previously validated elsewhere (Ref.)"</em>—report actual accuracy/reliability figures AND the characteristics of the validation sample (since validity varies across populations).',
        '<strong>Methods — Confounders & Cutoffs:</strong> Explicitly state criteria for selecting confounders (literature + data verification) and criteria for categorizing continuous variables (clinical standards vs. data percentiles). Justify model assumptions (e.g., proportional hazards for Cox).',
        '<strong>Results — Unmodeled & Parsimonious Data:</strong> Always show descriptive, univariate, and stratified data before full regression models. Use the most <strong>parsimonious</strong> model warranted (e.g., $OR_{MH}$ if adjusting only 1–2 categorical confounders). Remember: for public health service planning (e.g., Alzheimer’s burden), <strong>unadjusted rates</strong> can be more useful than age-adjusted rates!',
        '<strong>Results — Both Scales of Interaction:</strong> Using logistic/Cox regression does NOT preclude reporting <strong>additive interaction</strong>, which is crucial for public health practice.',
        '<strong>Discussion:</strong> Compare with literature, evaluate bias/confounding/misclassification in light of instrument validity/reliability, suggest concrete improvements for future studies, and discuss warranted policy/clinical implications.'
      ]
    },
    {
      heading: '2. How to Report: Style & Readability',
      bullets: [
        '<strong>Avoid Scientific Arrogance:</strong> No single observational study stands alone; replication is essential. Avoid absolute claims like <em>"this study unequivocally demonstrates..."</em>.',
        '<strong>Avoid Verbosity:</strong> Write concisely (e.g., condensing 73 words to 40 words without losing meaning).',
        '<strong>SMOG Readability Index:</strong> Simple Measure of Gobbledygook estimates years of education needed to understand a text. Select <strong>30 sentences</strong> (10 beginning, 10 middle, 10 end), count words with <strong>≥3 syllables</strong> (polysyllabic words), and compute $\\text{SMOG} = \\sqrt{\\text{polysyllabic words}} + 3$. (Example: 100 polysyllabic words → $\\sqrt{100} + 3 = 13$, ≥ high school completion.)'
      ]
    },
    {
      heading: '3. Five Crucial Rules for Appropriate Statistical Inference',
      table: {
        caption: 'Common Inferential Pitfalls & Correct Practice (Section 9.3.4)',
        headers: ['Common Pitfall', 'Why It Is Wrong', 'Correct Epidemiologic Practice'],
        rows: [
          ['Equating statistical significance / narrow CI with strong or causal effect', 'p-values and CI width depend heavily on sample size; values inside a 95% CI are NOT uniformly likely', 'Distinguish effect magnitude, statistical precision, and causality separately'],
          ['Directly comparing ORs across different variables (e.g., Gender OR=3.70 vs Age OR=1.011)', 'Different scales/units (binary vs. continuous 1-year unit); even standardized coefficients depend on study-specific SDs and ignore biology', 'Use biologically meaningful equivalent exposure units (e.g., comparing smoking & diabetes via LDL cholesterol equivalents across atherosclerosis stages)'],
          ['Dismissing confounders because $p > 0.05$', 'Small differences (e.g., 1–2 years of age around menopause: OR=1.6 to 2.5) may fail $p<0.05$ in modest samples, causing residual confounding', 'Do not rely on $p<0.05$; if using p-values to screen confounders, raise cutoff to $p = 0.15\\text{–}0.20$ to reduce $\\beta$ (Type II) error'],
          ['Claiming "no heterogeneity" because two 95% CIs overlap (or claiming heterogeneity because one stratum is $p<0.05$ and another is not)', 'Non-overlapping 95% CIs require point estimates to differ by >4× log SE (way too strict!); stratum p-values depend on stratum sample sizes', 'Always run a <strong>formal heterogeneity test</strong> (e.g., Cochran’s $Q$ test, $I^2$ statistic: 0% none, 25% low, 50% moderate, 75% high)'],
          ['Assuming linearity for a single continuous unit', 'A single linear OR/slope assumes constant effect per unit across the entire range', 'Verify linearity before modeling a continuous exposure as a single linear unit']
        ]
      }
    },
    {
      heading: '4. Best Practices for Tables & Figures (Section 9.3.5)',
      bullets: [
        '<strong>Tables — Self-Explanatory & Clear:</strong> Clear titles + generous footnotes; explicitly define categories and continuous units; use conventional groupings (e.g., 25–34, 35–44, not 23–32) for comparability; place comparable rates side by side.',
        '<strong>Tables — No Redundancy & Shifting Denominators:</strong> Do NOT pack redundant SE, $\\chi^2$, and p-values together (prefer point estimate + 95% CI only, as in Table 9-4B vs. 9-4A). Do not repeat all table numbers in text. Always report variable totals / "unknown" rows or footnotes when missing data causes <strong>shifting denominators</strong>.',
        '<strong>Tables — Interpretable Statistics & Stratified Interaction:</strong> Prefer OR / HR over raw $\\beta$ coefficients; use descriptive column headers; report <strong>stratified results</strong> rather than opaque interaction $\\beta$ coefficients alone.',
        '<strong>Figures — Avoid Low Data-Ink Ratio (Tufte):</strong> Don’t create superfluous graphs if a sentence suffices. Label legends directly next to curves (not inverted or distant at the bottom); split overcrowded multi-curve plots into separate panels.',
        '<strong>Figures — Ordinate Scale Rule:</strong> Plot <strong>relative measures (RR, OR)</strong> on a <strong>logarithmic scale</strong> with baseline at <strong>1.0</strong> (an arithmetic scale makes RR=2.0 look twice as far from 1.0 as RR=0.5, and bends linear log-trends into artificial curves!). <strong>Exception:</strong> Use an <strong>arithmetic scale</strong> when emphasizing <em>absolute differences</em> (effectiveness / attributable risk) or <em>additive interaction</em>.'
      ]
    }
  ],
  formulas: [
    {
      name: 'SMOG Readability Index',
      latex: '\\text{SMOG Index} = \\sqrt{\\text{Polysyllabic words in 30 sentences}} + 3',
      note: 'Sample 10 sentences from beginning, 10 middle, 10 end; count words with ≥3 syllables.'
    },
    {
      name: 'Heterogeneity Assessment ($Q$ and $I^2$)',
      latex: 'I^2\\text{ thresholds: } 0\\%\\text{ (None)},\\; 25\\%\\text{ (Low)},\\; 50\\%\\text{ (Moderate)},\\; 75\\%\\text{ (High)}',
      note: 'Use formal heterogeneity tests (Cochran’s Q, $I^2$) instead of eyeballing overlapping 95% CIs.'
    },
    {
      name: 'Confounder Screening p-value Rule',
      latex: 'p\\text{-value cutoff for confounder screening} \\approx 0.15 \\text{ to } 0.20',
      note: 'Higher alpha minimizes Type II ($\\beta$) error so true confounders are not missed.'
    }
  ],
  flashcards: [
    {
      id: 'w11-fc1',
      front: 'Why should authors avoid writing "the questionnaire has been validated previously (Ref.)" in the Methods section?',
      back: 'It is uninformative, misleads readers into assuming the instrument is universally "valid/reliable", and ignores that validity/reliability vary across populations. Authors must report actual accuracy/reliability metrics AND the characteristics of the validation sample.',
      slide: 'Slide 8'
    },
    {
      id: 'w11-fc2',
      front: 'When might UNADJUSTED results actually be MORE useful than age-adjusted results?',
      back: 'In public health service planning (e.g., comparing Alzheimer’s disease rates between two communities to allocate care resources), because age-adjusted rates obscure the true differential absolute disease burden that planners must actually serve.',
      slide: 'Slide 12'
    },
    {
      id: 'w11-fc3',
      front: 'What does "parsimonious modeling" mean when reporting Results?',
      back: 'Present unmodeled descriptive/stratified results first, and use the simplest (most parsimonious) statistical model warranted by the data (e.g., Mantel-Haenszel adjusted OR when adjusting only 1–2 categorical confounders) rather than reporting only full multivariable models.',
      slide: 'Slides 6, 11'
    },
    {
      id: 'w11-fc4',
      front: 'Does using logistic or Cox regression prevent you from evaluating additive interaction?',
      back: 'No! Although logistic and Cox models default to multiplicative parameters, additive interaction is vital for public health practice and can—and should—still be assessed and reported regardless of the statistical model used.',
      slide: 'Slide 13'
    },
    {
      id: 'w11-fc5',
      front: 'What is "scientific arrogance" in epidemiologic reporting and how should it be avoided?',
      back: 'Making absolute/definitive claims (e.g., "this study unequivocally proves...") from a single observational study. Avoid it by acknowledging observational limitations, uncertainty, and that each study is only one piece of a larger puzzle requiring replication.',
      slide: 'Slide 15'
    },
    {
      id: 'w11-fc6',
      front: 'How is the SMOG Readability Index calculated?',
      back: 'Select 30 sentences (10 beginning, 10 middle, 10 end), count all polysyllabic words (≥3 syllables), and compute $\\text{SMOG} = \\sqrt{\\text{polysyllabic words}} + 3$, estimating the years of education needed to comprehend the text.',
      slide: 'Slide 17'
    },
    {
      id: 'w11-fc7',
      front: 'How should a 95% confidence interval such as RR = 2.1 (0.9, 4.9) be interpreted properly?',
      back: 'The likelihood of the true parameter is NOT uniform across the interval (values near the point estimate 2.1 are much more compatible with the data than the extremes). CI width depends heavily on sample size and expresses statistical uncertainty, not strength or causality.',
      slide: 'Slides 18–19'
    },
    {
      id: 'w11-fc8',
      front: 'Why is comparing an OR of 3.70 for Gender directly against an OR of 1.011 for Age misleading?',
      back: 'They have completely different variable natures and arbitrary unit widths (binary sex vs. 1-year continuous age increment). Even standardized regression coefficients are skewed by study-specific SDs and lack biological equivalence.',
      slide: 'Slides 21–22'
    },
    {
      id: 'w11-fc9',
      question: '',
      front: 'Why shouldn’t you dismiss a potential confounder simply because its p-value is > 0.05?',
      back: 'Small differences (e.g., 1–2 years of age around menopause yields OR 1.6–2.5 for menopausal status) may be non-significant in modest sample sizes yet still cause substantial confounding. If using p-values to screen confounders, use a relaxed cutoff like $p = 0.15\\text{–}0.20$ to reduce $\\beta$ error.',
      slide: 'Slides 24–25'
    },
    {
      id: 'w11-fc10',
      front: 'Why are overlapping 95% confidence intervals NOT equivalent to a formal test of homogeneity?',
      back: 'Requiring 95% CIs to not overlap demands point estimates differ by >4 times the log SE—an overly strict criterion that misses real heterogeneity. Likewise, statistical significance in one stratum but not another depends on stratum sample size. Always use a formal heterogeneity test (e.g., Cochran’s $Q$, $I^2$).',
      slide: 'Slides 26–30'
    },
    {
      id: 'w11-fc11',
      front: 'What are the standard benchmark cutoffs for the $I^2$ heterogeneity statistic?',
      back: '$0\\%$ = No heterogeneity; $25\\%$ = Low; $50\\%$ = Moderate; $75\\%$ = High heterogeneity.',
      slide: 'Slide 30'
    },
    {
      id: 'w11-fc12',
      front: 'What is "shifting denominators" in a table and how should authors handle it?',
      back: 'When different variables have different amounts of missing data, totals vary across rows. Authors should report totals for every variable, include a "not stated / unknown" category, or explain denominator discrepancies in footnotes.',
      slide: 'Slide 36'
    },
    {
      id: 'w11-fc13',
      front: 'When should a figure use a LOGARITHMIC ordinate scale vs. an ARITHMETIC ordinate scale?',
      back: 'Logarithmic scale (baseline = 1.0): Required for relative measures (RR, OR) so equal relative magnitudes in opposite directions (e.g., RR=2.0 vs RR=0.5) appear symmetric and linear log-trends stay straight.\nArithmetic scale (exception): Appropriate when emphasizing absolute differences (effectiveness / attributable risk) or evaluating additive interaction.',
      slide: 'Slides 44–46'
    }
  ],
  mcqs: [
    {
      id: 'w11-mcq1',
      question: 'Which statement in a Methods section best follows Chapter 9 reporting guidelines for data collection instruments?',
      options: [
        '"The food frequency questionnaire has been previously validated (Smith et al., 2018)."',
        '"The questionnaire had a validation correlation of $r=0.72$ and $\\kappa=0.68$ among 210 urban Korean adults aged 40–69 (Smith et al., 2018)."',
        '"The questionnaire is widely used and assumed reliable."',
        'Omit validity details from Methods and discuss them only if p < 0.05.'
      ],
      answer: 1,
      explanation: 'Avoid uninformative "validated elsewhere" statements; explicitly report the quantitative accuracy/reliability figures AND the characteristics of the validation population.',
      slide: 'Slide 8'
    },
    {
      id: 'w11-mcq2',
      question: 'A health planner wants to compare Alzheimer’s disease rates in two districts to budget memory-care clinics. Why does Chapter 9 argue that unadjusted rates may be more informative than age-adjusted rates here?',
      options: [
        'Age is not associated with Alzheimer’s disease.',
        'Age-adjusted rates hide the true difference in actual disease burden that health services must prepare to treat.',
        'Unadjusted rates always have narrower 95% confidence intervals.',
        'Age adjustment is mathematically invalid for chronic diseases.'
      ],
      answer: 1,
      explanation: 'For public health service planning, knowing that age-adjusted rates are equal obscures the fact that an older community carries a far larger actual disease burden requiring services.',
      slide: 'Slide 12'
    },
    {
      id: 'w11-mcq3',
      question: 'In a 30-sentence passage sampled from a scientific article, you count 144 polysyllabic words (≥3 syllables). What is the SMOG Index?',
      options: [
        '12',
        '15',
        '17',
        '9'
      ],
      answer: 1,
      explanation: '$\\text{SMOG} = \\sqrt{144} + 3 = 12 + 3 = 15$ years of education needed to understand the text.',
      slide: 'Slide 17'
    },
    {
      id: 'w11-mcq4',
      question: 'In the atherosclerosis LDL-equivalent comparison (Slide 23), how did diabetes and smoking compare across disease severity stages?',
      options: [
        'Smoking had higher LDL equivalents than diabetes at all stages.',
        'Diabetes had higher LDL equivalents in minimal/moderate stages (initiating early plaque), whereas smoking jumped to 238 mg/dL LDL equivalent in severe disease (triggering acute events).',
        'Neither diabetes nor smoking could be compared using LDL equivalents.',
        'Standardized beta coefficients proved diabetes was three times stronger than smoking.'
      ],
      answer: 1,
      explanation: 'Using a biologically meaningful equivalent metric (mg/dL of LDL) showed diabetes drives early plaque initiation while smoking dramatically aggravates severe atherosclerosis (238 mg/dL LDL equivalent).',
      slide: 'Slides 22–23'
    },
    {
      id: 'w11-mcq5',
      question: 'If an investigator uses statistical significance testing to screen potential confounders, what p-value threshold does Chapter 9 advise to minimize $\\beta$ (Type II) error?',
      options: [
        '$p < 0.001$',
        '$p < 0.01$',
        '$p < 0.05$',
        '$p = 0.15\\text{–}0.20$'
      ],
      answer: 3,
      explanation: 'Using a strict $p<0.05$ risks dismissing true confounders in small/moderate samples; a relaxed threshold of $0.15\\text{–}0.20$ lowers Type II ($\\beta$) error.',
      slide: 'Slide 25'
    },
    {
      id: 'w11-mcq6',
      question: 'In Tuovinen et al., waist circumference difference was 1.72 cm (95% CI: 0.83, 2.61) in heavy smokers and 1.30 cm (95% CI: 0.63, 1.96) in never-smokers. Why is concluding "no heterogeneity because the 95% CIs overlap" flawed?',
      options: [
        'Non-overlapping 95% CIs require point estimates to differ by more than 4× the log standard error, which is far too strict; a formal heterogeneity test is required.',
        'Overlapping 95% CIs prove statistically significant interaction.',
        'Confidence intervals cannot be computed for continuous outcomes.',
        'Heavy smokers always have smaller sample sizes.'
      ],
      answer: 0,
      explanation: 'Visual overlap of 95% CIs is NOT equivalent to a homogeneity test (non-overlap requires >4 SE separation). Always conduct a formal heterogeneity test.',
      slide: 'Slides 26–28'
    },
    {
      id: 'w11-mcq7',
      question: 'Why was Table 9-4B preferred over Table 9-4A in the lecture’s table-design critique?',
      options: [
        'Table 9-4B displayed raw $\\beta$ coefficients, SE, $\\chi^2$, and p-values for maximum detail.',
        'Table 9-4B presented interpretable Hazard Ratios with clearly specified units and concise 95% CIs, eliminating redundant statistics.',
        'Table 9-4B omitted all variable units to save space.',
        'Table 9-4B reported only interaction $\\beta$ coefficients without stratified data.'
      ],
      answer: 1,
      explanation: 'Table 9-4B replaced opaque $\\beta$ coefficients with interpretable HRs, specified measurement units clearly, and eliminated redundant SE/chi-square/p-value clutter by presenting 95% CIs.',
      slide: 'Slides 37, 39'
    },
    {
      id: 'w11-mcq8',
      question: 'What does Edward Tufte’s concept of a "low data–ink ratio" warn against in scientific figures?',
      options: [
        'Using logarithmic axes for odds ratios',
        'Spending excessive ink/graphical complexity to display minimal data that could be stated in a single sentence',
        'Placing curve labels directly next to their lines',
        'Splitting an overcrowded chart into separate panels by sex'
      ],
      answer: 1,
      explanation: 'A low data–ink ratio refers to superfluous graphical displays that consume lots of visual ink for very little data; if text conveys the data succinctly, omit the redundant graph.',
      slide: 'Slide 40'
    },
    {
      id: 'w11-mcq9',
      question: 'When plotting bar charts of Relative Risks ($RR = 2.0$ and $RR = 0.5$), why is an arithmetic scale with baseline 1.0 (Figure 9-5B) misleading?',
      options: [
        'It makes $RR = 2.0$ look twice as large as $RR = 0.5$, even though both represent identical twofold relative magnitudes in opposite directions.',
        'It makes $RR = 0.5$ appear larger than $RR = 2.0$.',
        'It cannot display values greater than 1.0.',
        'It reverses the direction of risk.'
      ],
      answer: 0,
      explanation: 'On an arithmetic scale anchored at 1.0, $|2.0 - 1.0| = 1.0$ is twice as tall as $|0.5 - 1.0| = 0.5$, distorting equal twofold effects. A logarithmic scale anchored at 1.0 makes both bars identical in length.',
      slide: 'Slide 44'
    },
    {
      id: 'w11-mcq10',
      question: 'Under what exception is an ARITHMETIC ordinate scale preferred over a logarithmic scale in epidemiologic figures?',
      options: [
        'When plotting hazard ratios from a Cox model',
        'When emphasizing absolute differences (e.g., effectiveness / attributable risk) or evaluating additive interaction',
        'When plotting odds ratios from a meta-analysis forest plot',
        'When sample size is smaller than 100'
      ],
      answer: 1,
      explanation: 'While relative measures (RR, OR) belong on a log scale, an arithmetic scale is justified when focusing on absolute differences, effectiveness, or additive interaction.',
      slide: 'Slide 46'
    }
  ],
  shortAnswers: [
    {
      id: 'w11-sa1',
      question: 'Why should epidemiologic reports present unmodeled and parsimoniously modeled results in addition to fully adjusted multivariable models?',
      modelAnswer: 'Presenting descriptive, univariate, and stratified (unmodeled/parsimonious) data provides transparent background so readers can evaluate population characteristics, inspect raw patterns, check for confounding vs. interaction, and avoid over-reliance on opaque "black-box" full regression models. Furthermore, using the simplest model warranted (e.g., $OR_{MH}$ for 1–2 confounders) avoids unnecessary complexity, and for public health planning (such as allocating Alzheimer’s care services), unadjusted rates reflect true absolute disease burden more accurately than adjusted rates.',
      rubric: [
        'Mentions showing population characteristics, univariate, and stratified results before full modeling',
        'Mentions parsimony principle (e.g., $OR_{MH}$ when only 1–2 categorical confounders exist)',
        'Gives public health planning rationale where unadjusted rates are more informative than adjusted rates (e.g., Alzheimer’s example)'
      ],
      slide: 'Slides 6, 11–12'
    },
    {
      id: 'w11-sa2',
      question: 'Explain three reasons why directly comparing Odds Ratios across different independent variables in a regression table (e.g., Gender OR=3.70 vs. Age OR=1.011, or Cholesterol vs. BMI) is often misleading, and state a better alternative.',
      modelAnswer: '1. Different variable scales and arbitrary unit widths (binary gender vs. 1-year age increment; 1 mg/dL cholesterol vs. 1 kg/m² BMI).\n2. Standardized regression coefficients (per 1 SD) do not fully solve this because SDs depend on study-specific sample variability and smaller SDs can skew comparisons.\n3. Lack of biological equivalence across disparate physiological mechanisms.\nAlternative: Compare risk factors using biologically meaningful equivalent exposure intensities (e.g., expressing smoking and diabetes effects as equivalent mg/dL of LDL cholesterol).',
      rubric: [
        'Unit widths / binary vs. continuous scale mismatch',
        'Limitation of standardized coefficients (study-dependent SDs)',
        'Lack of biological comparability',
        'Alternative: biologically equivalent exposure units (e.g., LDL equivalents)'
      ],
      slide: 'Slides 21–23'
    },
    {
      id: 'w11-sa3',
      question: 'Explain why (a) overlapping 95% CIs do not prove homogeneity, and (b) statistical significance in one stratum but not another does not prove heterogeneity.',
      modelAnswer: '(a) For two 95% CIs to not overlap at all, their point estimates must differ by more than four times the log standard error—a much stricter standard than a formal statistical test of difference—so true heterogeneity can easily exist even when 95% CIs overlap.\n(b) Stratum-specific p-values depend heavily on each stratum’s sample size; one stratum may reach $p<0.05$ simply because it is larger, without a statistically significant difference between strata.\nTherefore, investigators must perform a formal heterogeneity test (e.g., Cochran’s $Q$, $I^2$, or interaction test).',
      rubric: [
        'Explains non-overlapping 95% CIs require >4× log SE difference (too strict)',
        'Explains stratum-specific p-values depend on stratum sample size',
        'Recommends a formal test of heterogeneity (e.g., Cochran’s Q / $I^2$)'
      ],
      slide: 'Slides 26–30'
    },
    {
      id: 'w11-sa4',
      question: 'Summarize five key best practices for designing clear epidemiologic tables according to Chapter 9.',
      modelAnswer: '1. Self-explanatory titles, clear headings, and generous footnotes so tables stand alone.\n2. Explicitly define categories and continuous units, using conventional groupings (e.g., 25–34, 35–44) for comparability.\n3. Place comparable statistics side by side and avoid redundant test statistics (present interpretable OR/HR + 95% CI instead of raw $\\beta$, SE, $\\chi^2$, and p-values together).\n4. Account for shifting denominators due to missing data by listing variable totals, "unknown" rows, or footnotes.\n5. Present stratified estimates rather than only an uninterpretable interaction $\\beta$ coefficient.',
      rubric: [
        'Self-explanatory titles/footnotes & specified units/conventional categories',
        'Side-by-side comparison & avoiding redundant statistics (prefer OR/HR + 95% CI)',
        'Handling shifting denominators explicitly',
        'Preferring stratified results over bare interaction $\\beta$ terms'
      ],
      slide: 'Slides 33–39'
    },
    {
      id: 'w11-sa5',
      question: 'Explain why relative risks and odds ratios should generally be plotted on a logarithmic ordinate scale with baseline 1.0, and state the main exception to this rule.',
      modelAnswer: 'Relative measures (RR, OR) are multiplicative and symmetric on a ratio scale around the null value of 1.0 (e.g., $RR = 2.0$ and $RR = 0.5$ reflect the same twofold strength in opposite directions). Plotting on an arithmetic scale with baseline 0 or 1.0 visually exaggerates increases ($>1$) relative to reductions ($<1$) and bends linear log-risk trends into misleading curves. Using a logarithmic scale anchored at 1.0 represents opposite ratios symmetrically and preserves linear trends. Exception: An arithmetic scale is appropriate when emphasizing absolute differences (e.g., effectiveness, attributable risk) or evaluating additive interaction.',
      rubric: [
        'Baseline must be 1.0 (not 0)',
        'Log scale shows opposite ratios symmetrically (e.g., 2.0 vs. 0.5) and keeps linear trends straight',
        'Explains arithmetic scale distortion (curvature / asymmetric bar heights)',
        'States exception: absolute differences / effectiveness / additive interaction'
      ],
      slide: 'Slides 44–46'
    }
  ],
  calculations: [
    {
      id: 'w11-calc1',
      title: 'SMOG Readability Index Calculation',
      prompt: 'You sample 30 sentences (10 beginning, 10 middle, 10 end) from an epidemiologic manuscript and count 100 polysyllabic words (≥3 syllables). Calculate the SMOG Readability Index (years of education required).',
      unit: 'years of education',
      expectedNumeric: 13,
      tolerance: 0.1,
      steps: [
        'Apply the SMOG formula: $\\text{SMOG Index} = \\sqrt{\\text{polysyllabic words}} + 3$.',
        '$\\text{SMOG} = \\sqrt{100} + 3 = 10 + 3 = \\mathbf{13}$ (requires at least high school completion / early college level).'
      ],
      slide: 'Slide 17'
    },
    {
      id: 'w11-calc2',
      title: 'Confounder Odds Ratio Across Narrow Age Differences (Slide 24)',
      prompt: 'About 72% of women reach menopause by age 51 and 62% by age 50. Calculate the odds ratio of postmenopausal status comparing age 51 vs. age 50 (showing how even a 1-year age difference can act as a substantial confounder). Round to 2 decimal places.',
      unit: 'OR',
      expectedNumeric: 1.58,
      tolerance: 0.05,
      steps: [
        'Odds at age 51: $0.72 / (1 - 0.72) = 0.72 / 0.28 = 2.571$.',
        'Odds at age 50: $0.62 / (1 - 0.62) = 0.62 / 0.38 = 1.632$.',
        '$OR = 2.571 / 1.632 = \\mathbf{1.58}$ (lecture rounds to ~1.6; comparing age 52 [81%] vs. age 50 [62%] gives $OR \\approx 2.5$ — proving why a small non-significant age difference can still confound!).'
      ],
      slide: 'Slide 24'
    },
    {
      id: 'w11-calc3',
      title: 'Log-Scale Symmetry Check for Relative Risks',
      prompt: 'To verify why a logarithmic scale gives symmetric visual distances around $RR = 1.0$, compute $|\\ln(2.0) - \\ln(1.0)|$ and $|\\ln(0.5) - \\ln(1.0)|$. Enter the common absolute log-distance (rounded to 3 decimal places).',
      unit: 'log units',
      expectedNumeric: 0.693,
      tolerance: 0.005,
      steps: [
        '$\\ln(1.0) = 0$.',
        'For $RR = 2.0$: $|\\ln(2.0) - 0| = \\mathbf{0.693}$.',
        'For $RR = 0.5$: $|\\ln(0.5) - 0| = |-0.693| = \\mathbf{0.693}$.',
        'Both bars have identical length ($0.693$) on a log scale, whereas on an arithmetic scale $|2.0 - 1.0| = 1.0$ is twice as long as $|0.5 - 1.0| = 0.5$.'
      ],
      slide: 'Slide 44'
    }
  ]
};
