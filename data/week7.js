// Week 7: Stratification and Adjustment I (Source: Stratification and Adjustment I_v2.pdf)
export const week7 = {
  id: 'week7',
  weekLabel: 'Week 7',
  shortTitle: 'Stratification I',
  title: 'Stratification and Adjustment I',
  lecturer: 'Yoon-Jung Choi',
  date: 'November 2, 2026',
  pdfUrl: '/pdfs/week7.pdf',
  pdfName: 'Stratification and Adjustment I_v2.pdf',
  accent: '#1d4ed8',
  overview:
    'Covers controlling confounding via stratification (Direct Standardization, Indirect Standardization / SMR, Mantel-Haenszel adjusted OR) and multivariable regression techniques (Simple & Multiple Linear Regression with interaction terms, and Logistic Regression).',
  learningObjectives: [
    'State the fundamental homogeneity assumption required before pooling stratum-specific estimates into an adjusted measure.',
    'Compare and compute Direct Age-Standardization vs. Indirect Age-Standardization (SMR).',
    'Derive and apply the Mantel-Haenszel adjusted odds ratio ($OR_{MH}$) formula.',
    'Explain how multiple linear regression adjusts for confounders via residualization (Frisch-Waugh logic) and how interaction terms modify slopes.',
    'Derive the logistic function, interpret logistic regression coefficients ($b_0, b_1$) as log odds and log ORs, and scale ORs for clinically meaningful units (e.g., 10 mmHg SBP).'
  ],
  sections: [
    {
      heading: '1. Stratification & The Homogeneity Assumption',
      bullets: [
        '<strong>Core logic of stratification:</strong> Stratify by a potential confounder to evaluate the exposure–disease association within homogeneous levels of that 3rd variable. Example: Crude sex–malaria $OR = 1.71$, but stratified by occupation (outdoor vs. indoor), stratum ORs are $1.06$ and $1.00$ — occupation is a confounder.',
        '<strong>Critical Assumption — Homogeneity across strata:</strong> Before computing a single summary adjusted OR (like $OR_{MH}$), the association must be homogeneous across strata.',
        '<strong>If heterogeneous (= Interaction / Effect Modification):</strong> Do <strong>NOT</strong> adjust or pool across strata, because pooling eliminates the real stratum-specific differences. Report stratum-specific estimates instead.',
        '<strong>If homogeneous AND stratum ORs differ from crude OR:</strong> The stratifying variable is a <strong>confounder</strong> and should be adjusted.'
      ]
    },
    {
      heading: '2. Direct vs. Indirect Standardization & Mantel-Haenszel',
      table: {
        caption: 'Comparison of Stratification-Based Adjustment Methods',
        headers: ['Method', 'Data Required', 'How It Works', 'Output'],
        rows: [
          ['Direct Standardization', 'Age-specific rates in each study population + Standard population counts (weights)', 'Multiply each age-specific rate by the standard population size in that stratum, sum expected cases, divide by total standard population', 'Directly age-adjusted rate (allows direct comparison between City A & City B)'],
          ['Indirect Standardization', 'Study population stratum counts + Total observed deaths + Standard population age-specific rates (used when study age-specific rates are unknown/unstable)', 'Multiply standard population rates by study population stratum counts to get Expected deaths ($E$); divide Observed ($O$) by Expected ($E$)', 'Standardized Mortality Ratio: $SMR = O / E$ ($>1$ excess mortality vs. standard)'],
          ['Mantel-Haenszel ($OR_{MH}$)', 'Stratum-specific $2\\times 2$ cell counts ($a_i, b_i, c_i, d_i, N_i$)', 'Weighted average of stratum-specific odds ratios weighting by $b_i c_i / N_i$', 'Adjusted summary odds ratio $OR_{MH} = \\frac{\\sum a_i d_i / N_i}{\\sum b_i c_i / N_i}$']
        ]
      }
    },
    {
      heading: '3. Multiple Linear Regression for Adjustment & Interaction',
      bullets: [
        '<strong>Ordinary Least Squares (OLS):</strong> Estimates intercept $\\beta_0$ (predicted $Y$ when $X=0$) and slope $\\beta_1$ (change in $Y$ per 1-unit increase in $X$) by minimizing the sum of squared residuals ($e_i = y_i - \\hat{y}_i$).',
        '<strong>How adjustment works conceptually:</strong> Regress $X_1$ on confounder $X_2$ to extract residual $X_1^*$ (the component of $X_1$ uncorrelated with $X_2$). In the adjusted model, $\\beta_1$ captures the association of $X_1^*$ with $Y$ after removing linear variation explained by $X_2$.',
        '<strong>No-interaction assumption in additive regression:</strong> Model $IMT = b_0 + b_1 \\cdot SBP + b_2 \\cdot Age$ assumes a constant slope $b_1$ for SBP regardless of age.',
        '<strong>Adding an interaction term:</strong> $IMT = b_0 + b_1 \\cdot SBP + b_2 \\cdot Age + b_3 \\cdot (SBP \\times Age)$. For binary Age ($0$: $<65$, $1$: $\\ge 65$), slope of SBP is $b_1$ in Age $<65$ and $(b_1 + b_3)$ in Age $\\ge 65$.'
      ]
    },
    {
      heading: '4. Logistic Regression for Binary Outcomes',
      bullets: [
        '<strong>Why not linear probability model?</strong> A linear model $p = \\beta_0 + \\beta_1 X$ can predict probabilities outside $[0, 1]$.',
        '<strong>Deriving the logistic function:</strong> Transform linear predictor $\\eta = b_0 + b_1 x$ via exponential $e^{\\eta}$ (makes it $>0$), then divide by $1 + e^{\\eta}$ (bounds it within $(0,1)$): $P(y=1|x) = \\frac{e^{b_0+b_1 x}}{1+e^{b_0+b_1 x}} = \\frac{1}{1+e^{-(b_0+b_1 x)}}$.',
        '<strong>Logit (Log-Odds) form:</strong> $\\ln\\left(\\frac{p}{1-p}\\right) = b_0 + b_1 x_1 + \\dots + b_k x_k$.',
        '<strong>Coefficient interpretation:</strong> $b_0$ is the log odds when all $x=0$; $b_1$ is the change in log odds (log OR) per 1-unit increase in $x_1$; $e^{b_1}$ is the adjusted OR per 1-unit increase.',
        '<strong>Scaling to clinically meaningful units:</strong> For a $c$-unit increase (e.g., 10 mmHg SBP), $OR_{c\\text{ units}} = e^{c \\cdot b_1}$.'
      ]
    }
  ],
  formulas: [
    {
      name: 'Direct Age-Adjusted Rate',
      latex: '\\text{Adjusted Rate} = \\frac{\\sum_i (r_i \\times P_{i,\\text{std}})}{\\sum_i P_{i,\\text{std}}}',
      note: 'Applies study age-specific rates ($r_i$) to a common standard population ($P_{i,\\text{std}}$).'
    },
    {
      name: 'Standardized Mortality Ratio (Indirect)',
      latex: 'SMR = \\frac{\\text{Observed Deaths } (O)}{\\text{Expected Deaths } (E)} = \\frac{O}{\\sum_i (P_{i,\\text{study}} \\times r_{i,\\text{std}})}',
      note: 'Applies standard population rates ($r_{i,\\text{std}}$) to the study population stratum counts.'
    },
    {
      name: 'Mantel-Haenszel Adjusted Odds Ratio',
      latex: 'OR_{MH} = \\frac{\\sum_i \\frac{a_i d_i}{N_i}}{\\sum_i \\frac{b_i c_i}{N_i}}',
      note: 'Valid only under homogeneity of stratum-specific odds ratios across $k$ strata.'
    },
    {
      name: 'Multiple Linear Regression with Interaction',
      latex: 'E(Y) = b_0 + b_1 X_1 + b_2 X_2 + b_3 (X_1 \\times X_2)',
      note: 'Effect of $X_1$ is $b_1$ when $X_2=0$ and $(b_1 + b_3)$ when $X_2=1$.'
    },
    {
      name: 'Logistic Regression & Multi-Unit OR',
      latex: 'P(Y=1|\\mathbf{x}) = \\frac{1}{1 + e^{-(b_0 + \\sum b_i x_i)}}, \\quad \\ln\\left(\\frac{p}{1-p}\\right) = b_0 + \\sum b_i x_i, \\quad OR_{c\\text{-unit}} = e^{c \\cdot b_i}',
      note: 'Constrains predicted probability strictly between 0 and 1.'
    }
  ],
  flashcards: [
    {
      id: 'w7-fc1',
      front: 'What is the essential assumption before calculating an adjusted summary measure via stratification (e.g., Mantel-Haenszel OR)?',
      back: 'Homogeneity of the exposure–outcome association across strata of the stratifying variable. If the association is heterogeneous (interaction exists), you should NOT pool/adjust—report stratum-specific estimates instead.',
      slide: 'Slides 5, 16'
    },
    {
      id: 'w7-fc2',
      front: 'In the sex–malaria–occupation example, how do we know occupation is a confounder rather than an effect modifier?',
      back: 'Crude OR = 1.71, while stratum-specific ORs are homogeneous (outdoor OR = 1.06, indoor OR = 1.00) and clearly different from the crude OR. After Mantel-Haenszel adjustment, $OR_{MH} = 1.01$ (almost no association).',
      slide: 'Slides 4–5, 14'
    },
    {
      id: 'w7-fc3',
      front: 'How does Direct Age-Standardization work?',
      back: 'Multiply each study population’s age-specific rates by the standard population’s stratum sizes (weights), sum the resulting expected events, and divide by the total standard population size.',
      slide: 'Slides 6, 10'
    },
    {
      id: 'w7-fc4',
      front: 'When do we use Indirect Age-Standardization instead of Direct Age-Standardization?',
      back: 'When we do NOT know (or have unstable estimates of) the age-specific rates in the population of interest, but we know its age distribution and total observed deaths, plus the age-specific rates of a standard population.',
      slide: 'Slides 7–10'
    },
    {
      id: 'w7-fc5',
      front: 'What is the formula and meaning of SMR (Standardized Mortality Ratio)?',
      back: '$SMR = \\frac{\\text{Observed Deaths}}{\\text{Expected Deaths}}$, where Expected Deaths = $\\sum (\\text{Study pop}_i \\times \\text{Standard rate}_i)$. An SMR of 2.92 means observed mortality is 2.92 times higher than expected under the standard population’s rates.',
      slide: 'Slides 8, 10–11'
    },
    {
      id: 'w7-fc6',
      front: 'Write the Mantel-Haenszel adjusted odds ratio formula.',
      back: '$OR_{MH} = \\frac{\\sum_i (a_i d_i / N_i)}{\\sum_i (b_i c_i / N_i)}$, where $a_i, b_i, c_i, d_i$ are the $2\\times 2$ cell counts and $N_i$ is the total sample size in stratum $i$.',
      slide: 'Slides 12–13'
    },
    {
      id: 'w7-fc7',
      front: 'What is Ordinary Least Squares (OLS) in linear regression?',
      back: 'An estimation method that uses partial derivatives to find the intercept ($b_0$) and slope ($b_1$) that minimize the sum of squared errors (vertical distances between observed $y$ and the fitted line).',
      slide: 'Slides 18, 20, 24'
    },
    {
      id: 'w7-fc8',
      front: 'Conceptually, how does multiple linear regression "adjust" for a confounder $X_2$ when estimating $\\beta_1$ for $X_1$?',
      back: 'By regressing $X_1$ on $X_2$ to obtain residual $X_1^*$ (the part of $X_1$ uncorrelated with $X_2$), thereby removing the linear variation in both $X_1$ and $Y$ explained by $X_2$.',
      slide: 'Slides 27–28'
    },
    {
      id: 'w7-fc9',
      front: 'In the model $IMT = -0.0080 + 0.0016 \\times SBP + 0.0104 \\times Age$, how do you interpret $b_1 = 0.0016$?',
      back: 'The estimated average absolute increase in IMT is 0.0016 mm per 1 mmHg increase in SBP while controlling for age (assuming no interaction between SBP and age).',
      slide: 'Slide 30'
    },
    {
      id: 'w7-fc10',
      front: 'In $IMT = b_0 + b_1 \\cdot SBP + b_2 \\cdot Age + b_3 \\cdot SBP \\cdot Age$ (where Age=0 for <65 and Age=1 for ≥65), what is the slope of SBP in each age group?',
      back: 'For Age $<65$ (0): slope = $b_1$.\nFor Age $\\ge 65$ (1): $IMT = (b_0 + b_2) + (b_1 + b_3) \\cdot SBP$, so slope = $b_1 + b_3$.',
      slide: 'Slide 31'
    },
    {
      id: 'w7-fc11',
      front: 'Why is a simple linear probability model inappropriate for binary outcomes (disease yes/no)?',
      back: 'Because a linear function can predict probabilities outside the valid range of 0 to 1 (i.e., $<0$ or $>1$).',
      slide: 'Slide 33'
    },
    {
      id: 'w7-fc12',
      front: 'How is the logistic function constructed from a linear predictor $\\eta = b_0 + b_1 x$?',
      back: '1. Exponentiate $\\eta$ to get $e^\\eta$ (always $>0$, range $0$ to $\\infty$).\n2. Divide by $1 + e^\\eta$ to bound it within $(0,1)$: $p = \\frac{e^\\eta}{1 + e^\\eta} = \\frac{1}{1 + e^{-\\eta}}$.',
      slide: 'Slides 33–34'
    },
    {
      id: 'w7-fc13',
      front: 'How do you interpret $b_0$ and $b_1$ in logistic regression?',
      back: '$b_0$: estimated log odds of the outcome when $x = 0$.\n$b_1$: estimated increase in log odds per 1-unit increase in $x$ (which equals the log odds ratio); $e^{b_1}$ is the odds ratio per 1-unit increase in $x$.',
      slide: 'Slide 36'
    },
    {
      id: 'w7-fc14',
      front: 'In logistic regression, if $b_1$ is the coefficient per 1 mmHg of SBP, how do you compute the OR for a 10 mmHg increase?',
      back: 'Multiply the coefficient by 10 before exponentiating: $OR_{10\\text{ mmHg}} = e^{10 \\cdot b_1}$ (NOT $10 \\times e^{b_1}$!).',
      slide: 'Slide 37'
    }
  ],
  mcqs: [
    {
      id: 'w7-mcq1',
      question: 'When stratifying data by a third variable, you find that the odds ratio is 4.5 in stratum 1 and 1.1 in stratum 2. What is the most appropriate next step?',
      options: [
        'Compute the Mantel-Haenszel adjusted OR to eliminate the third variable’s effect.',
        'Apply direct standardization using an external standard population.',
        'Do NOT pool/adjust for this variable; report stratum-specific ORs because effect modification (interaction) is present.',
        'Drop stratum 2 from the analysis because its OR is close to 1.0.'
      ],
      answer: 2,
      explanation: 'Mantel-Haenszel adjustment requires homogeneity of effects across strata. Markedly different stratum ORs (4.5 vs 1.1) indicate interaction/effect modification, which should be reported separately rather than pooled.',
      slide: 'Slides 5, 16'
    },
    {
      id: 'w7-mcq2',
      question: 'Which statement accurately distinguishes Direct from Indirect age-standardization?',
      options: [
        'Direct standardization requires standard population age-specific death rates; indirect requires study age-specific death rates.',
        'Direct standardization multiplies study age-specific rates by the standard population; indirect multiplies standard age-specific rates by the study population.',
        'Direct standardization produces an SMR; indirect standardization produces an adjusted rate per 100,000.',
        'Indirect standardization is preferred whenever age-specific rates in the study population are precisely known.'
      ],
      answer: 1,
      explanation: 'Direct uses study rates × standard population weights. Indirect (used when study age-specific rates are unavailable) uses standard rates × study population to compute Expected deaths and $SMR = O/E$.',
      slide: 'Slide 10'
    },
    {
      id: 'w7-mcq3',
      question: 'In a study area, observed deaths = 160 and expected deaths (based on standard population age-specific rates) = 80. What is the SMR and its interpretation?',
      options: [
        'SMR = 0.5; mortality is half the expected level.',
        'SMR = 2.0; observed deaths are twice as high as expected if standard rates applied.',
        'SMR = 80; there are 80 excess deaths per 100,000.',
        'SMR = 2.0; the area has twice as many older adults as the standard population.'
      ],
      answer: 1,
      explanation: '$SMR = O / E = 160 / 80 = 2.0$, meaning mortality in Area A is twice as high as expected after adjusting for age structure.',
      slide: 'Slide 11'
    },
    {
      id: 'w7-mcq4',
      question: 'In the Mantel-Haenszel formula $OR_{MH} = \\frac{\\sum a_i d_i / N_i}{\\sum b_i c_i / N_i}$, how is the formula derived?',
      options: [
        'Assuming a common odds ratio $\\theta \\approx \\frac{a_i d_i}{b_i c_i}$, rewriting $a_i d_i \\approx \\theta b_i c_i$, dividing both sides by $N_i$, summing across strata, and solving for $\\theta$.',
        'Taking the unweighted arithmetic mean of stratum-specific odds ratios.',
        'Multiplying all stratum-specific odds ratios together and taking the $k$-th root.',
        'Using maximum likelihood estimation of a logistic model with interaction terms.'
      ],
      answer: 0,
      explanation: 'Assuming homogeneity ($\\theta \\approx a_i d_i / b_i c_i$), rearranging to $a_i d_i \\approx \\theta b_i c_i$, weighting by $1/N_i$, and summing across all $i$ yields $OR_{MH} = (\\sum a_i d_i / N_i) / (\\sum b_i c_i / N_i)$.',
      slide: 'Slide 13'
    },
    {
      id: 'w7-mcq5',
      question: 'In the IMT linear regression table, adding Age, Gender, and BMI progressively reduced the SBP coefficient from 0.0025 (Model 1) to 0.0016 (Model 2) to 0.0014 (Model 3) to 0.0012 (Model 4). What does this change indicate?',
      options: [
        'Age, Gender, and BMI are effect modifiers of SBP.',
        'Age (and to a lesser extent Gender and BMI) positively confounded the crude SBP–IMT association.',
        'Model 4 has worse precision because the coefficient got smaller.',
        'SBP has no effect on IMT once adjusted.'
      ],
      answer: 1,
      explanation: 'Adjusting for Age reduced $b_{\\text{SBP}}$ substantially (0.0025 → 0.0016), showing positive confounding by age; subsequent inclusion of gender and BMI adjusted further to 0.0012.',
      slide: 'Slides 29–30'
    },
    {
      id: 'w7-mcq6',
      question: 'In the multiple linear regression model $Hypertension = b_0 + b_1 \\cdot Smoking + b_2 \\cdot Age$ (both binary 0/1, no interaction term), what is the difference in hypertension between smokers and non-smokers among individuals aged ≥65?',
      options: [
        '$b_1 + b_2$',
        '$b_1$',
        '$b_2$',
        '$b_0 + b_1 + b_2$'
      ],
      answer: 1,
      explanation: 'Among Age ≥65 (1): non-smokers = $b_0 + b_2$, smokers = $b_0 + b_1 + b_2$. The difference is $(b_0 + b_1 + b_2) - (b_0 + b_2) = b_1$, identical to Age <65 because no interaction term is included.',
      slide: 'Slide 32'
    },
    {
      id: 'w7-mcq7',
      question: 'Which property explains why logistic regression uses $p = \\frac{e^\\eta}{1 + e^\\eta}$?',
      options: [
        'It guarantees the predicted probability $p$ stays strictly between 0 and 1 for any real linear predictor $\\eta$.',
        'It forces the exposure–outcome relationship to be additive on the probability scale.',
        'It automatically accounts for censoring and person-time follow-up.',
        'It eliminates unmeasured confounding.'
      ],
      answer: 0,
      explanation: 'Exponentiating $\\eta$ ensures positivity ($e^\\eta > 0$), and dividing by $1 + e^\\eta$ bounds the predicted probability strictly within $(0, 1)$.',
      slide: 'Slides 33–34'
    },
    {
      id: 'w7-mcq8',
      question: 'In a logistic regression model, the coefficient for SBP (per 1 mmHg) is $b_1 = 0.020$. What is the adjusted OR for a 10 mmHg increase in SBP?',
      options: [
        '$10 \\times e^{0.020} = 10.20$',
        '$e^{10 \\times 0.020} = e^{0.20} \\approx 1.22$',
        '$e^{0.020 / 10} = 1.002$',
        '$1 + 10 \\times 0.020 = 1.20$'
      ],
      answer: 1,
      explanation: 'Because $b_1$ is on the log-odds scale, multiplying the unit width by 10 multiplies the log OR by 10: $OR_{10\\text{ mmHg}} = e^{10 b_1} = e^{0.20} \\approx 1.22$.',
      slide: 'Slide 37'
    },
    {
      id: 'w7-mcq9',
      question: 'In logistic regression with a dichotomous exposure Sex (Male = 1, Female = 0), what does $b_1$ represent?',
      options: [
        'The odds ratio comparing males to females',
        'The probability difference between males and females',
        'The difference in log odds between males and females, which equals $\\ln(OR)$',
        'The baseline odds among females'
      ],
      answer: 2,
      explanation: 'Log odds for males = $b_0 + b_1$; log odds for females = $b_0$. Their difference is $b_1 = \\ln(\\text{Odds}_M) - \\ln(\\text{Odds}_F) = \\ln(\\text{Odds}_M / \\text{Odds}_F) = \\ln(OR)$.',
      slide: 'Slide 36'
    },
    {
      id: 'w7-mcq10',
      question: 'In the OLS linear regression equation $y = b_0 + b_1 x + e$, what does the error term $e$ represent?',
      options: [
        'The horizontal distance from each data point to the y-axis',
        'The vertical distance between each observed $y$ value and the predicted value on the regression line',
        'The standard error of the slope $b_1$',
        'The proportion of variance explained by the confounder'
      ],
      answer: 1,
      explanation: 'The residual/error term $e$ is the vertical distance between each observed data point $y_i$ and the corresponding fitted value $\\hat{y}_i$ on the regression line.',
      slide: 'Slide 24'
    }
  ],
  shortAnswers: [
    {
      id: 'w7-sa1',
      question: 'Explain the decision rule for using stratified analysis to distinguish between confounding and interaction (effect modification).',
      modelAnswer: 'First, compare stratum-specific measures of association across levels of the third variable. If the stratum-specific estimates are heterogeneous (differ meaningfully across strata), effect modification/interaction is present—you must NOT adjust or pool into a single summary estimate, and should instead present stratum-specific estimates. If the stratum-specific estimates are homogeneous AND differ meaningfully from the crude (pooled) estimate, then the third variable is a confounder and should be adjusted (e.g., via Mantel-Haenszel OR).',
      rubric: [
        'Checks homogeneity across strata first',
        'States heterogeneous strata = interaction → do NOT adjust/pool, report stratum-specific results',
        'States homogeneous strata differing from crude estimate = confounding → calculate adjusted estimate (e.g., $OR_{MH}$)'
      ],
      slide: 'Slides 4–5, 16'
    },
    {
      id: 'w7-sa2',
      question: 'Contrast Direct and Indirect Age-Standardization in terms of required data, calculation steps, and resulting summary measures.',
      modelAnswer: 'Direct standardization is used when age-specific rates are available for each study population. It multiplies each population’s age-specific rates by the age distribution of a common standard population (weights), sums expected events, and divides by the total standard population to yield directly age-adjusted rates. Indirect standardization is used when study age-specific rates are unknown or unstable. It multiplies standard population age-specific rates by the study population’s age-specific person-counts to obtain total Expected deaths ($E$), and compares total Observed deaths ($O$) via the Standardized Mortality Ratio ($SMR = O/E$).',
      rubric: [
        'Direct: needs study age-specific rates; weights by standard population; outputs age-adjusted rate',
        'Indirect: used when study age-specific rates unavailable; applies standard rates to study pop; outputs SMR = O/E',
        'Clearly contrasts which population provides rates vs. population counts'
      ],
      slide: 'Slides 6–10'
    },
    {
      id: 'w7-sa3',
      question: 'Derive the Mantel-Haenszel odds ratio ($OR_{MH}$) starting from stratum-specific $2\\times 2$ tables ($a_i, b_i, c_i, d_i, N_i$).',
      modelAnswer: 'In stratum $i$, $OR_i = \\frac{a_i d_i}{b_i c_i}$. Assuming a common odds ratio $\\theta$ across all $k$ strata (homogeneity), $\\theta \\approx \\frac{a_i d_i}{b_i c_i}$, so $a_i d_i \\approx \\theta b_i c_i$. Dividing both sides by the stratum total $N_i$ gives $\\frac{a_i d_i}{N_i} \\approx \\theta \\frac{b_i c_i}{N_i}$. Summing across all strata $i=1,\\dots,k$ and solving for $\\theta$ yields $OR_{MH} = \\frac{\\sum_i a_i d_i / N_i}{\\sum_i b_i c_i / N_i}$.',
      rubric: [
        'Writes stratum $OR_i = a_i d_i / b_i c_i$',
        'Invokes common odds ratio $\\theta$ (homogeneity assumption)',
        'Divides by stratum size $N_i$ and sums across strata',
        'Solves for $OR_{MH} = (\\sum a_i d_i / N_i) / (\\sum b_i c_i / N_i)$'
      ],
      slide: 'Slide 13'
    },
    {
      id: 'w7-sa4',
      question: 'Explain intuitively how multiple linear regression controls for a confounder $X_2$ when estimating the association ($\\beta_1$) between $X_1$ and $Y$.',
      modelAnswer: 'First regress $X_1$ on the confounder $X_2$: $X_1 = \\gamma_0 + \\gamma_1 X_2 + X_1^*$. The residual $X_1^*$ represents the variation in $X_1$ that cannot be explained by a linear relationship with $X_2$ (so $X_1^*$ is uncorrelated with $X_2$). Substituting into the outcome model and collecting terms separates the variation explained by $X_2$ from the independent effect of $X_1^*$, so $\\beta_1$ estimates the change in $Y$ per 1-unit change in $X_1$ with $X_2$ held constant.',
      rubric: [
        'Regresses $X_1$ on $X_2$ to extract residual $X_1^*$',
        'Explains $X_1^*$ is uncorrelated with confounder $X_2$',
        'Concludes $\\beta_1$ captures the $X_1$–$Y$ association independent of $X_2$'
      ],
      slide: 'Slides 27–28'
    },
    {
      id: 'w7-sa5',
      question: 'In a multiple linear regression model of IMT on SBP and binary Age ($0: <65$, $1: \\ge 65$), write the equation with an interaction term and interpret every coefficient.',
      modelAnswer: 'Model: $IMT = b_0 + b_1 \\cdot SBP + b_2 \\cdot Age + b_3 \\cdot (SBP \\times Age)$. When Age = 0 ($<65$): $IMT = b_0 + b_1 \\cdot SBP$, so $b_0$ is the intercept and $b_1$ is the increase in IMT per 1 mmHg SBP in those aged $<65$. When Age = 1 ($\\ge 65$): $IMT = (b_0 + b_2) + (b_1 + b_3) \\cdot SBP$, so $b_2$ shifts the intercept and $b_3$ is the additional change in the SBP slope for those aged $\\ge 65$ (making their slope $b_1 + b_3$).',
      rubric: [
        'Correct equation with $b_3(SBP \\times Age)$',
        'Evaluates equation for Age = 0 (slope = $b_1$)',
        'Evaluates equation for Age = 1 (slope = $b_1 + b_3$)',
        'Interprets $b_3$ as the difference in SBP effect across age groups'
      ],
      slide: 'Slide 31'
    },
    {
      id: 'w7-sa6',
      question: 'Explain why logistic regression is preferred over linear regression for binary outcomes, and show how $b_1$ relates to the Odds Ratio.',
      modelAnswer: 'Linear models can produce predicted probabilities $<0$ or $>1$. Logistic regression models the log odds as a linear predictor $\\ln\\left(\\frac{p}{1-p}\\right) = b_0 + b_1 x$, which transforms back to $p = \\frac{e^{b_0+b_1 x}}{1+e^{b_0+b_1 x}} \\in (0,1)$. For a binary exposure ($x=1$ vs. $x=0$), $\\ln(\\text{Odds}_{x=1}) - \\ln(\\text{Odds}_{x=0}) = (b_0 + b_1) - b_0 = b_1$. By logarithm rules, $b_1 = \\ln(\\text{Odds}_{x=1}/\\text{Odds}_{x=0}) = \\ln(OR)$, so $OR = e^{b_1}$.',
      rubric: [
        'Explains linear probability model violates $[0,1]$ bounds',
        'Writes logistic function or logit equation properly',
        'Shows log-odds difference equals $b_1 = \\ln(OR)$ and $OR = e^{b_1}$'
      ],
      slide: 'Slides 33–36'
    }
  ],
  calculations: [
    {
      id: 'w7-calc1',
      title: 'Direct Age-Standardization (City A vs. City B)',
      prompt: 'Standard population by age group: 30–49 = 800,000; 50–69 = 700,000; 70+ = 300,000 (Total = 1,800,000). City A age-specific death rates per 100,000 are: 12 (30–49), 132 (50–69), 406 (70+). Calculate the directly age-standardized death rate for City A per 100,000. Round to 1 decimal place.',
      unit: 'per 100,000',
      expectedNumeric: 124.3,
      tolerance: 0.2,
      steps: [
        'Expected deaths in standard pop using City A rates:',
        'Age 30–49: $(12 / 100{,}000) \\times 800{,}000 = 96$',
        'Age 50–69: $(132 / 100{,}000) \\times 700{,}000 = 924$',
        'Age 70+: $(406 / 100{,}000) \\times 300{,}000 = 1{,}218$',
        'Total expected deaths = $96 + 924 + 1{,}218 = 2{,}238$.',
        'Directly adjusted rate = $(2{,}238 / 1{,}800{,}000) \\times 100{,}000 = \\mathbf{124.3}$ per 100,000 (compare City B = 101.7 per 100,000).'
      ],
      slide: 'Slide 6'
    },
    {
      id: 'w7-calc2',
      title: 'Indirect Standardization (SMR Exercise)',
      prompt: 'Standard population rates: <40 yrs = 200/40,000; 40–<65 yrs = 300/30,000; ≥65 yrs = 200/10,000. Area A populations are 8,000 (<40), 2,000 (40–<65), and 1,000 (≥65), with observed deaths of 80, 40, and 40 respectively. Calculate the SMR for Area A.',
      unit: 'SMR',
      expectedNumeric: 2.0,
      tolerance: 0.02,
      steps: [
        'Expected deaths in Area A = $\\sum (\\text{Standard rate}_i \\times \\text{Area A pop}_i)$:',
        '<40 yrs: $(200 / 40{,}000) \\times 8{,}000 = 40$',
        '40–<65 yrs: $(300 / 30{,}000) \\times 2{,}000 = 20$',
        '≥65 yrs: $(200 / 10{,}000) \\times 1{,}000 = 20$',
        'Total Expected deaths $E = 40 + 20 + 20 = 80$. Total Observed deaths $O = 80 + 40 + 40 = 160$.',
        '$SMR = O / E = 160 / 80 = \\mathbf{2.0}$.'
      ],
      slide: 'Slide 11'
    },
    {
      id: 'w7-calc3',
      title: 'Mantel-Haenszel Adjusted Odds Ratio (Sex & Malaria)',
      prompt: 'Table 7-1 (Sex vs. Malaria stratified by occupation): Outdoor stratum ($N_1=81$): $a_1=53, b_1=15, c_1=10, d_1=3$. Indoor stratum ($N_2=219$): $a_2=35, b_2=53, c_2=52, d_2=79$. Calculate the Mantel-Haenszel adjusted OR ($OR_{MH}$). Round to 2 decimal places.',
      unit: 'OR_MH',
      expectedNumeric: 1.01,
      tolerance: 0.02,
      steps: [
        'Numerator: $\\sum \\frac{a_i d_i}{N_i} = \\frac{53 \\times 3}{81} + \\frac{35 \\times 79}{219} = 1.963 + 12.626 = 14.589$.',
        'Denominator: $\\sum \\frac{b_i c_i}{N_i} = \\frac{15 \\times 10}{81} + \\frac{53 \\times 52}{219} = 1.852 + 12.584 = 14.436$.',
        '$OR_{MH} = \\frac{14.589}{14.436} = \\mathbf{1.01}$ (versus crude $OR = 1.71$, confirming strong confounding by occupation).'
      ],
      slide: 'Slide 14'
    },
    {
      id: 'w7-calc4',
      title: 'Logistic Regression: Converting Beta to Multi-Unit OR',
      prompt: 'In a multivariable logistic regression model for incident CHD, the regression coefficient for systolic blood pressure (SBP) is $b_{\\text{SBP}} = 0.015$ per 1 mmHg. Calculate the adjusted odds ratio for a clinically meaningful 10 mmHg increase in SBP. Round to 2 decimal places.',
      unit: 'OR',
      expectedNumeric: 1.16,
      tolerance: 0.02,
      steps: [
        'For a 1 mmHg increase: $OR_{1\\text{ mmHg}} = e^{0.015} = 1.015$.',
        'For a 10 mmHg increase, multiply the log-odds coefficient by 10 first: $10 \\times 0.015 = 0.15$.',
        'Exponentiate: $OR_{10\\text{ mmHg}} = e^{0.15} = \\mathbf{1.16}$ (a 16% increase in odds of CHD per 10 mmHg higher SBP).'
      ],
      slide: 'Slide 37'
    },
    {
      id: 'w7-calc5',
      title: 'Logistic Regression: Predicting Individual Probability',
      prompt: 'Given a fitted logistic model $\\text{logit}(p) = -4.20 + 0.80(\\text{Male}) + 0.65(\\text{Smoker}) + 0.90(\\text{Hypertensive})$, compute the predicted probability $p$ of CHD for a male ($1$) smoker ($1$) who is hypertensive ($1$). Round to 3 decimal places.',
      unit: 'probability',
      expectedNumeric: 0.136,
      tolerance: 0.005,
      steps: [
        'Compute the linear predictor $\\eta = -4.20 + 0.80(1) + 0.65(1) + 0.90(1) = -1.85$.',
        'Apply the logistic function: $p = \\frac{1}{1 + e^{-(-1.85)}} = \\frac{1}{1 + e^{1.85}} = \\frac{1}{1 + 6.360} = \\mathbf{0.136}$ (13.6%).'
      ],
      slide: 'Slide 38'
    }
  ]
};
