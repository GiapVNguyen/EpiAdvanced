// Week 10: Quality Assurance and Control (Source: ch8 quality control 2026.pdf)
export const week10 = {
  id: 'week10',
  weekLabel: 'Week 10',
  shortTitle: 'QA & QC',
  title: 'Quality Assurance and Control (Ch. 8)',
  lecturer: 'Moran Ki',
  date: 'November 23, 2026',
  pdfUrl: '/pdfs/week10.pdf',
  pdfName: 'ch8 quality control 2026.pdf',
  accent: '#0369a1',
  overview:
    'Covers Quality Assurance (before data collection) and Quality Control (during study conduct), validity vs. reliability studies, categorical indices (Sensitivity, Specificity, Net Sensitivity/Specificity for sequential vs. simultaneous testing, Youden’s J, Percent Agreement, PPA, Kappa, Weighted Kappa & prevalence dependence), continuous indices (Pearson r, Spearman rs, ICC, Paired t-test, CV, Bland-Altman plot), and Regression to the Mean.',
  learningObjectives: [
    'Distinguish Quality Assurance (QA) from Quality Control (QC) and list the 6 steps in QA.',
    'Identify limitations of questionnaire validity studies and differentiate within-observer, between-observer, and within-individual variability.',
    'Compute Sensitivity, Specificity, Youden’s J, Net Sensitivity & Net Specificity (sequential vs. simultaneous), Percent Agreement, PPA, Chamberlain’s PPA, Kappa, and Weighted Kappa.',
    'Explain the prevalence dependence of Percent Agreement and Kappa, and why Pearson’s $r$ / Spearman’s $r_s$ are poor measures of agreement.',
    'Compute and interpret ICC, Mean Difference / Paired $t$-test, Coefficient of Variability (CV), Bland-Altman plots, and explain Regression to the Mean.'
  ],
  sections: [
    {
      heading: '1. Quality Assurance (QA) vs. Quality Control (QC)',
      table: {
        caption: 'Quality Assurance vs. Quality Control',
        headers: ['Feature', 'Quality Assurance (QA)', 'Quality Control (QC)'],
        rows: [
          ['Timing', '<strong>Before</strong> data collection begins', '<strong>During</strong> the conduct of the study'],
          ['Goal', 'Ensure data quality by standardizing procedures to reduce systematic & random error', 'Monitor and maintain data quality; minimize bias and reliability problems'],
          ['Core Activities', 'Detailed protocol; data collection instruments & manuals of operation; staff training & certification; pretest & pilot study; modify & retrain if needed', 'Over-the-shoulder observation (e.g., double stethoscoping, reviewing random taped interviews); statistical monitoring of observer trends / temporal drift (e.g., MHS vs. CDC cholesterol pools); special validity & reliability studies']
        ]
      }
    },
    {
      heading: '2. Validity Studies vs. Reliability Studies',
      bullets: [
        {
          text: '<strong>Temporal drift (MHS vs. CDC):</strong> Standardized laboratory pools detect systematic shifts over time (drift), which can then be statistically corrected.',
          detailLabel: 'Detailed Guide: Temporal Drift & MHS vs. CDC (Slides 13–14, Figs. 8-1 & 8-2)',
          detail:
            '<div><div class="nd-step">1. Standardized Laboratory Pools (Slide 13 · Figure 8-1)</div>' +
            '<ul>' +
            '<li>In multi-year studies (e.g., serum cholesterol tracking), instruments, reagent lots, or technicians can shift over time.</li>' +
            '<li>A small volume of blood from several participants is combined into a <strong>standardized pool (phantom sample)</strong> and split into two identical <strong>aliquots</strong>: <em>Aliquot 1</em> goes blindly to the <strong>study lab</strong>; <em>Aliquot 2</em> goes to a <strong>gold-standard lab</strong> (e.g., CDC).</li>' +
            '<li>Repeating this periodically throughout the study monitors laboratory <strong>validity</strong> over time.</li>' +
            '</ul></div>' +
            '<div><div class="nd-step">2. Temporal Drift in the Minnesota Heart Survey (Slide 14 · Figure 8-2)</div>' +
            '<ul>' +
            '<li><strong>Temporal drift</strong> occurs when systematic error (bias) between the study lab and gold standard is <em>not constant</em>, but shifts over time.</li>' +
            '<li>In MHS, study-lab cholesterol values were systematically <strong>lower than CDC values</strong>, and the gap (bias) was <strong>much larger at the start than at the end</strong> of the study.</li>' +
            '<li><strong>Why it matters:</strong> While true (CDC) population cholesterol declined steeply over time, MHS observed values appeared much flatter—underestimating the true downward time trend.</li>' +
            '</ul></div>' +
            '<div><div class="nd-step">3. Statistical Correction</div>' +
            '<ul>' +
            '<li>Because standardized pools quantify the exact bias at each time point against the CDC reference, statistical calibration equations can estimate <strong>corrected values</strong> and restore the true population trend.</li>' +
            '</ul></div>' +
            '<div class="nd-takeaway"><strong>Exam Short-Answer Takeaway:</strong> <em>In longitudinal studies, standardized laboratory pools (phantom samples split between the study lab and a gold-standard lab such as the CDC) monitor validity over time. In the Minnesota Heart Survey (MHS), study-lab cholesterol values were systematically lower than CDC values, with larger bias at the start than at the end—a time-varying systematic shift (temporal drift) that distorts observed trends. Once quantified against the standard, statistical techniques can estimate corrected values.</em></div>'
        },
        '<strong>Four Limitations of Questionnaire Validity Studies:</strong> (1) The "gold standard" itself may not be completely valid; (2) Willing volunteers may not be representative; (3) Small sample size causes statistical imprecision; (4) Differences in sociodemographics/health awareness limit generalizability.',
        {
          text: '<strong>Three Sources of Variability in Reliability Studies:</strong> (1) <em>Within-observer / within-method</em> (same technician, same technique, same sample twice); (2) <em>Between-observer / between-method</em> (different technicians or different assays on same sample); (3) <em>Within-individual physiologic/behavioral variability</em> (must be evaluated with repeated samples from real individuals, whereas lab variability can be evaluated using <strong>phantom samples</strong>).',
          detailLabel: 'Detailed Guide: Sources of Variability & Study Design (Slides 17–19, Figs. 8-3 & 8-4)',
          detail:
            '<div><div class="nd-step">1. Observer / Method Imprecision (Slide 17)</div>' +
            '<ul>' +
            '<li><strong>Within-observer (intra-observer) / within-method variability:</strong> Variation when the <strong>same</strong> technician measures the same sample twice using the <strong>same</strong> technique (typically at different times, $t_1$ vs. $t_2$).</li>' +
            '<li><strong>Between-observer (inter-observer) / between-method variability:</strong> Variation when <strong>two or more different</strong> technicians measure the same sample using the same assay (same time), OR when the same technician uses <strong>different</strong> assays.</li>' +
            '</ul></div>' +
            '<div><div class="nd-step">2. Within-Individual Variability & Misclassification (Slide 18 · Figure 8-3)</div>' +
            '<ul>' +
            '<li>Reflects natural physiologic or behavioral fluctuations within a person over time (e.g., blood pressure, diet, habits).</li>' +
            '<li><strong>Figure 8-3 example:</strong> Participant A is truly <em>hypertensive</em> (usual average SBP = 154 mmHg, above the 140 mmHg cutoff) and Participant B is truly <em>normotensive</em> (average SBP = 115 mmHg).</li>' +
            '<li><strong>Danger:</strong> Measuring at a single unlucky time point causes <strong>misclassification</strong>—Participant A dips below 140 mmHg (misclassified as normotensive) and even reads <em>lower</em> than Participant B!</li>' +
            '</ul></div>' +
            '<div><div class="nd-step">3. Reliability Study Design: Real Subjects vs. Phantom Samples (Slide 19 · Figure 8-4)</div>' +
            '<ul>' +
            '<li><strong>Within-individual variability</strong> <em>cannot</em> be measured with phantom samples—it requires collecting <strong>repeated samples from real individuals</strong> separated by time $x$ (1st collection vs. replicate collection).</li>' +
            '<li><strong>Laboratory variability</strong> is assessed by splitting one <strong>phantom sample</strong> into three identical aliquots: <em>Aliquot 1.1</em> (study lab at $t_1$), <em>Aliquot 1.2</em> (<strong>same lab</strong> at later time $t_2$ → <strong>within-lab variability</strong>), and <em>Aliquot 1.3</em> (<strong>different lab</strong> → <strong>between-lab variability</strong>).</li>' +
            '</ul></div>' +
            '<div class="nd-takeaway"><strong>Exam Short-Answer Takeaway:</strong> <em>Reliability studies partition measurement error into three sources: within-observer/within-method variability (same technician/technique repeated over time), between-observer/between-method variability (different technicians or assays), and within-individual physiologic/behavioral variability (which can cause misclassification from a single reading, as in SBP). Laboratory variability can be evaluated using split blinded phantom samples (aliquots sent to the same lab later or a different lab), whereas within-individual variability must be evaluated using repeated samples from real individuals over time.</em></div>'
        }
      ]
    },
    {
      heading: '3. Indices for Categorical Data (Validity & Reliability)',
      bullets: [
        {
          text: '<strong>Validity depends on the distribution of severity (Slide 24 · Figure 8-5):</strong> Even with the exact same test and cutoff (e.g., SBP $\\ge 140\\text{ mmHg}$), sensitivity varies substantially depending on the disease severity spectrum among true positives.',
          detailLabel: 'Detailed Guide: Severity Distribution & Sensitivity (Slide 24, Fig. 8-5)',
          detail:
            '<div><div class="nd-step">1. Core Setup (Figure 8-5)</div>' +
            '<ul>' +
            '<li>The <strong>same diagnostic test</strong> and the <strong>same cutoff</strong> (e.g., systolic blood pressure $\\ge 140\\text{ mmHg}$ for hypertension) are applied to two different populations.</li>' +
            '<li>The dashed curve represents <strong>True Negatives</strong> (non-diseased); the solid curve represents <strong>True Positives</strong> (diseased) distributed along the severity axis (X-axis).</li>' +
            '</ul></div>' +
            '<div><div class="nd-step">2. Wide vs. Narrow Spectrum of Severity Among True Positives</div>' +
            '<ul>' +
            '<li><strong>Wide spectrum (Top panel — includes many severe/advanced cases, e.g., hospital patients):</strong> Most diseased individuals lie far to the right of the $140\\text{ mmHg}$ cutoff → only a tiny overlap falls below the cutoff → <strong>Few false negatives → High sensitivity</strong>.</li>' +
            '<li><strong>Narrow spectrum (Bottom panel — mostly mild/borderline cases near the cutoff, e.g., community screening):</strong> The diseased distribution clusters tightly right around the cutoff line → a large fraction falls below the cutoff → <strong>Many false negatives → Low sensitivity</strong>.</li>' +
            '</ul></div>' +
            '<div><div class="nd-step">3. Epidemiologic Implication (Spectrum Effect / Generalizability)</div>' +
            '<ul>' +
            '<li>Sensitivity is <strong>not a fixed universal property</strong> of a test—it depends on the severity mix of the tested population.</li>' +
            '<li>A test validated in a tertiary hospital (many severe cases → high sensitivity) will often show <strong>much lower sensitivity</strong> when deployed in general-population screening (mostly early or mild cases).</li>' +
            '</ul></div>' +
            '<div class="nd-takeaway"><strong>Exam Short-Answer Takeaway:</strong> <em>Test validity—specifically sensitivity—depends on the severity distribution (spectrum) of disease among true positives, even when the exact same test and cutoff (e.g., SBP $\\ge 140\\text{ mmHg}$) are used. When true positives span a wide spectrum including many severe cases (e.g., hospital settings), few diseased individuals fall below the cutoff, yielding few false negatives and high sensitivity. When true positives have a narrow, mild/borderline spectrum clustered near the cutoff (e.g., community screening), many fall below the cutoff, resulting in many false negatives and low sensitivity.</em></div>'
        }
      ],
      table: {
        caption: 'Categorical Validity & Reliability Indices',
        headers: ['Index', 'Measures', 'Formula / Key Concept', 'Main Limitation / Caveat'],
        rows: [
          ['Sensitivity & Specificity', 'Validity', '$\\text{Sens} = TP/(TP+FN)$; $\\text{Spec} = TN/(TN+FP)$', 'Depends on disease severity spectrum even with identical test & cutoff'],
          ['Sequential Testing (2-stage, positive on BOTH)', 'Joint Validity', '$\\text{Net Sens} = S_1 \\times S_2$ (↓); $\\text{Net Spec} = 1 - (1-Sp_1)(1-Sp_2)$ (↑)', 'Increases specificity at the cost of lowering sensitivity'],
          ['Simultaneous Testing (parallel, positive on EITHER)', 'Joint Validity', '$\\text{Net Sens} = S_1 + S_2 - S_1 S_2$ (↑); $\\text{Net Spec} = Sp_1 \\times Sp_2$ (↓)', 'Increases sensitivity at the cost of lowering specificity'],
          ['Youden’s $J$', 'Validity', '$J = \\text{Sensitivity} + \\text{Specificity} - 1.0$ (range 0–1)', 'Assigns equal weight to sensitivity and specificity'],
          ['Percent Agreement & PPA', 'Reliability', '$PA = \\frac{a+d}{N}$; $PPA = \\frac{2a}{2a+b+c}$; Chamberlain’s $PPA = \\frac{a}{a+b+c}$', 'Overall PA is artificially high when prevalence is low (many concordant negatives); ignores chance'],
          ['Kappa ($\\kappa$) & Weighted $\\kappa_w$', 'Reliability', '$\\kappa = \\frac{p_o - p_e}{1 - p_e}$ (excludes chance agreement); $\\kappa_w = \\frac{p_{ow} - p_{ew}}{1 - p_{ew}}$', '<strong>Depends heavily on prevalence</strong> (low $\\kappa$ in rare diseases—always check prevalence first!); weighted $\\kappa$ uses arbitrary weights']
        ]
      }
    },
    {
      heading: '4. Indices for Continuous Data & Regression to the Mean',
      table: {
        caption: 'Continuous Data Indices (Linear Correlation vs. Pairwise Agreement)',
        headers: ['Index', 'Type', 'Key Meaning', 'Limitation / Best Practice'],
        rows: [
          ['Pearson’s $r$ / Spearman’s $r_s$', 'Linear / Rank Correlation', 'Measures linear ($r$) or rank ($r_s$) association ($-1$ to $+1$)', '<strong>NOT a good measure of agreement</strong> (ignores systematic shift/bias!); $r$ is sensitive to range & outliers ($r_s$ resists outliers); testing $H_0: r=0$ is useless (use $H_0: r=0.95$ or 95% CI)'],
          ['Intraclass Correlation Coefficient (ICC)', 'Reliability (ANOVA)', '$ICC = \\frac{V_b}{V_T} = \\frac{V_b}{V_b + V_e}$ (fraction of total variance due to true between-individual variation)', 'Preferred correlation-based reliability index (accounts for systematic differences)'],
          ['Mean Difference & Paired $t$-test', 'Pairwise (Validity & Reliability)', '$t = \\bar{d} / (s_d / \\sqrt{n})$; quantifies systematic bias between pairs', 'Heavily influenced by extreme values / outliers'],
          ['Coefficient of Variability ($CV$)', 'Pairwise Reliability', '$CV_i = (SD_i / \\bar{x}_i) \\times 100$ (overall CV = mean of pairwise CVs; 0 = perfect)', 'Lower CV = better precision (e.g., AHI CV 10.1% vs. AI CV 22.8%)'],
          ['Bland-Altman Plot', 'Graphical Pairwise (Best!)', 'Plots difference $(A - B)$ on Y-axis vs. mean $(A+B)/2$ on X-axis (or Gold Standard on X-axis for validity), with horizontal lines at Mean $\\pm 2SD$', 'Clearly reveals systematic bias (departure from 0), magnitude of disagreement relative to scale, outliers, and heteroscedastic trends (e.g., disagreement growing with higher AHI)']
        ]
      }
    },
    {
      heading: '5. Regression to the Mean & Final Considerations',
      bullets: [
        '<strong>Regression to the Mean:</strong> When participants are selected based on a single extreme baseline value (e.g., SBP $\\ge 160$ mmHg in an antihypertensive trial), many were sampled during a transient high fluctuation above their true average. On follow-up, BP naturally drops in <em>both</em> treatment and placebo groups regardless of drug efficacy.',
        '<strong>Remedy:</strong> Use the <strong>mean of repeated measurements</strong> instead of a single measurement.',
        '<strong>Final Takeaways (8.6):</strong> (1) Validity and reliability are two entirely different issues; (2) Investigate actual causes of discrepant findings; (3) Prefer Bland-Altman plots over simple scatter diagrams.'
      ]
    }
  ],
  formulas: [
    {
      name: 'Youden’s J Statistic',
      latex: 'J = \\text{Sensitivity} + \\text{Specificity} - 1.0',
      note: 'Ranges 0 to 1; assumes sensitivity and specificity are equally weighted.'
    },
    {
      name: 'Sequential vs. Simultaneous Joint Validity',
      latex: '\\text{Sequential: } S_{\\text{net}} = S_1 S_2, \\; Sp_{\\text{net}} = 1 - (1-Sp_1)(1-Sp_2) \\\\ \\text{Simultaneous: } S_{\\text{net}} = S_1 + S_2 - S_1 S_2, \\; Sp_{\\text{net}} = Sp_1 Sp_2',
      note: 'Sequential maximizes Specificity; Simultaneous maximizes Sensitivity.'
    },
    {
      name: 'Percent Positive Agreement (PPA & Chamberlain’s PPA)',
      latex: 'PPA = \\frac{2a}{2a + b + c} \\times 100, \\quad \\text{Chamberlain’s } PPA = \\frac{a}{a + b + c} \\times 100',
      note: 'Overcomes the inflation of overall Percent Agreement when disease prevalence is low.'
    },
    {
      name: 'Cohen’s Kappa (and Weighted Kappa)',
      latex: '\\kappa = \\frac{p_o - p_e}{1.0 - p_e}, \\quad \\kappa_w = \\frac{p_{ow} - p_{ew}}{1.0 - p_{ew}}',
      note: 'Corrects observed agreement for chance agreement; sensitive to prevalence.'
    },
    {
      name: 'Intraclass Correlation Coefficient (ICC)',
      latex: 'ICC = \\frac{V_b}{V_T} = \\frac{V_b}{V_b + V_e}',
      note: 'Ratio of between-individual variance ($V_b$) to total variance ($V_b + V_e$).'
    },
    {
      name: 'Pairwise Coefficient of Variability (CV)',
      latex: 'V_i = \\sum_{j=1}^{2} (x_{ij} - \\bar{x}_i)^2, \\quad SD_i = \\sqrt{V_i}, \\quad CV_i = \\frac{SD_i}{\\bar{x}_i} \\times 100',
      note: 'Lecture convention (Slide 63): uses sum of squared deviations for $V_i$ on a pair (note $df=1$).'
    }
  ],
  flashcards: [
    {
      id: 'w10-fc1',
      front: 'Distinguish Quality Assurance (QA) from Quality Control (QC).',
      back: 'QA: Activities conducted BEFORE data collection to ensure quality (protocol, instruments, manuals of operation, training/certification, pilot study).\nQC: Efforts conducted DURING the study to monitor and maintain quality (over-the-shoulder observation, trend monitoring, validity/reliability studies).',
      slide: 'Slides 5–6, 10–11'
    },
    {
      id: 'w10-fc2',
      front: 'List the 6 steps of Quality Assurance (QA).',
      back: '1. Specify study hypothesis.\n2. Specify general design → develop overall study protocol.\n3. Prepare instruments/procedures → develop operation manuals.\n4. Train staff → certify staff.\n5. Pretest & pilot study procedures/alternative strategies using certified staff.\n6. Modify protocol/manuals and retrain staff based on pilot results.',
      slide: 'Slide 10'
    },
    {
      id: 'w10-fc3',
      front: 'What was observed in the Minnesota Heart Survey (MHS) vs. CDC standardized cholesterol pool validity study?',
      back: 'Using standardized pooled phantom samples split between the study lab and CDC gold-standard lab, MHS cholesterol values were systematically lower than CDC values, with larger bias at the start than at the end—illustrating temporal "drift" (which flattens observed time trends) that can be quantified and statistically corrected.',
      slide: 'Slides 13–14'
    },
    {
      id: 'w10-fc4',
      front: 'List 4 limitations of questionnaire validity studies.',
      back: '1. The gold standard itself may not be entirely valid.\n2. Volunteers are a selected, especially willing group (not representative).\n3. Small sample sizes yield statistical imprecision.\n4. Sociodemographic/awareness differences limit generalizability to other populations.',
      slide: 'Slide 16'
    },
    {
      id: 'w10-fc5',
      front: 'How do you evaluate within-individual variability vs. within-/between-laboratory variability?',
      back: 'Within-individual physiologic/behavioral variability MUST be evaluated using repeated samples from real individuals. Within- and between-laboratory variability can be assessed using phantom (blinded duplicate/split) samples.',
      slide: 'Slides 17–19'
    },
    {
      id: 'w10-fc6',
      front: 'How do Sequential (2-stage) vs. Simultaneous (parallel) testing affect Net Sensitivity and Net Specificity?',
      back: 'Sequential (must be positive on BOTH tests): Net Sensitivity DECREASES ($S_1 \\times S_2$), Net Specificity INCREASES ($1 - (1-Sp_1)(1-Sp_2)$).\nSimultaneous (positive on EITHER test): Net Sensitivity INCREASES ($S_1 + S_2 - S_1 S_2$), Net Specificity DECREASES ($Sp_1 \\times Sp_2$).',
      slide: 'Slides 25–27'
    },
    {
      id: 'w10-fc7',
      front: 'What is Youden’s J statistic and its main limitation?',
      back: '$J = \\text{Sensitivity} + \\text{Specificity} - 1.0$ (range 0–1).\nLimitation: Assigns equal weight to sensitivity and specificity, ignoring clinical/public health trade-offs between false positives and false negatives.',
      slide: 'Slide 28'
    },
    {
      id: 'w10-fc8',
      front: 'Why can overall Percent Agreement be misleading in rare conditions, and what indices help overcome this?',
      back: 'When disease prevalence is low, most subjects are concordantly negative ($d$ is huge), inflating overall Percent Agreement (e.g., 98.9% in the self-reported BMI example). Percent Positive Agreement ($PPA = \\frac{2a}{2a+b+c}$) and Chamberlain’s PPA ($\\frac{a}{a+b+c}$) omit concordant negatives.',
      slide: 'Slides 32–33'
    },
    {
      id: 'w10-fc9',
      front: 'Write Cohen’s Kappa formula and state its major limitation when comparing across populations.',
      back: '$\\kappa = \\frac{p_o - p_e}{1.0 - p_e}$ (corrects observed agreement for chance).\nMajor limitation: Kappa depends heavily on true disease prevalence—even with identical test sensitivity and specificity, Kappa is much lower when prevalence is very low (always compare prevalence first!).',
      slide: 'Slides 34, 44–48'
    },
    {
      id: 'w10-fc10',
      front: 'When is Weighted Kappa used, and what is its limitation?',
      back: 'Used when there are more than two ordered categories and certain disagreements (e.g., Underweight vs. Obese) are more serious than adjacent disagreements (e.g., Normal vs. Overweight).\nLimitation: The choice of weights is arbitrary.',
      slide: 'Slides 41–43'
    },
    {
      id: 'w10-fc11',
      front: 'Why are Pearson’s $r$ and Spearman’s $r_s$ NOT good measures of agreement for continuous data?',
      back: 'They measure linear ($r$) or rank ($r_s$) correlation, NOT exact numerical agreement—a constant systematic shift (e.g., $B = A + 10$) still gives $r = 1.0$! Additionally, Pearson’s $r$ is sensitive to value range and outliers (Spearman’s $r_s$ reduces outlier sensitivity but still fails to measure agreement).',
      slide: 'Slides 54–56'
    },
    {
      id: 'w10-fc12',
      front: 'Why is testing the null hypothesis $H_0: r = 0$ not useful in reliability studies, and what are the better alternatives?',
      back: 'Almost any repeated measurement will differ significantly from zero correlation ($r=0$), even with terrible reliability. Better alternatives: test against a quasi-perfect benchmark (e.g., $H_0: r = 0.95$) or report the 95% confidence interval of $r$.',
      slide: 'Slide 57'
    },
    {
      id: 'w10-fc13',
      front: 'Define the Intraclass Correlation Coefficient (ICC).',
      back: '$ICC = \\frac{V_b}{V_T} = \\frac{V_b}{V_b + V_e}$ (from ANOVA). It estimates the fraction of total measurement variability caused by true variation between individuals ($V_b$) rather than unwanted error variance ($V_e$).',
      slide: 'Slides 58–59'
    },
    {
      id: 'w10-fc14',
      front: 'What is plotted on the X- and Y-axes of a Bland-Altman plot, and what 4 things does it reveal?',
      back: 'Y-axis: Difference between paired measurements ($A - B$).\nX-axis: Mean of paired measurements $(A + B)/2$ (or the Gold Standard value if assessing validity).\nReveals: (1) systematic bias (departure of mean line from 0); (2) magnitude of disagreement (mean $\\pm 2SD$) relative to scale; (3) outliers; (4) trends in disagreement across the measurement range.',
      slide: 'Slides 65–68'
    },
    {
      id: 'w10-fc15',
      front: 'What is Regression to the Mean and how do you minimize it?',
      back: 'When participants are enrolled based on a single extreme measurement (e.g., SBP $\\ge 160$ mmHg), random within-individual fluctuation means subsequent measurements naturally drift back toward each person’s true lower average in BOTH intervention and placebo groups.\nRemedy: Use the mean of repeated baseline measurements.',
      slide: 'Slide 69'
    }
  ],
  mcqs: [
    {
      id: 'w10-mcq1',
      question: 'Which of the following is an example of Quality Control (QC) rather than Quality Assurance (QA)?',
      options: [
        'Developing a detailed study protocol and manuals of operation before recruitment',
        'Training and certifying interviewers prior to data collection',
        'Double stethoscoping BP checks and reviewing a random sample of taped interviews during study conduct',
        'Running a pilot study before finalizing the questionnaire'
      ],
      answer: 2,
      explanation: 'QA occurs before data collection (protocols, manuals, training, piloting). QC occurs during the study (over-the-shoulder observation like double stethoscoping, monitoring trends, validity/reliability studies).',
      slide: 'Slides 5–6, 11–12'
    },
    {
      id: 'w10-mcq2',
      question: 'In a study designing reliability checks, phantom (blinded split/duplicate) laboratory samples can evaluate:',
      options: [
        'Within-individual biological variability over time',
        'Within-laboratory and between-laboratory variability, but NOT within-individual variability',
        'Questionnaire recall bias',
        'Regression to the mean in blood pressure trials'
      ],
      answer: 1,
      explanation: 'Slide 19 explicitly notes that within-individual variability must be evaluated using repeated samples from real individuals, whereas within- and between-laboratory variability can be assessed using phantom samples.',
      slide: 'Slide 19'
    },
    {
      id: 'w10-mcq3',
      question: 'Two tests are administered SEQUENTIALLY (only positives on Test 1 get Test 2; a person is classified positive only if positive on BOTH). Compared to Test 1 alone, what happens to Net Sensitivity and Net Specificity?',
      options: [
        'Net Sensitivity increases; Net Specificity decreases',
        'Net Sensitivity decreases; Net Specificity increases',
        'Both Net Sensitivity and Net Specificity increase',
        'Both Net Sensitivity and Net Specificity decrease'
      ],
      answer: 1,
      explanation: 'In sequential testing (Exhibit 8-2: Automated ECG → Expert reader), Net Sensitivity drops ($0.85 \\times 0.93 = 79\\%$) while Net Specificity rises ($1 - (1-0.70)(1-0.98) = 99.4\\%$).',
      slide: 'Slide 25'
    },
    {
      id: 'w10-mcq4',
      question: 'In the self-reported vs. measured obesity table ($a=41, b=69, c=14, d=7331, N=7455$), overall Percent Agreement is 98.9%, while PPA is 49.7% and Chamberlain’s PPA is 33.1%. Why is overall Percent Agreement so much higher?',
      options: [
        'Because self-reported obesity has almost perfect validity',
        'Because obesity prevalence is very low in the sample, so the huge number of concordant negatives ($d=7331$) dominates overall agreement',
        'Because PPA subtracts chance agreement',
        'Because Chamberlain’s PPA includes concordant negatives twice'
      ],
      answer: 1,
      explanation: 'Overall Percent Agreement is inflated when prevalence is low due to massive concordant negatives ($d$). PPA and Chamberlain’s PPA exclude $d$ to reveal the true agreement on positive cases.',
      slide: 'Slides 32–33'
    },
    {
      id: 'w10-mcq5',
      question: 'Two diagnostic raters have identical sensitivity (80%/90%) and specificity (90%/96%) in Population I (prevalence = 5%) and Population II (prevalence = 30%). How will their Kappa values compare?',
      options: [
        'Kappa will be identical in both populations because sensitivity and specificity did not change.',
        'Kappa will be much LOWER in Population I (5% prevalence) than in Population II (30% prevalence).',
        'Kappa will be higher in Population I because chance agreement is smaller.',
        'Kappa is unaffected by prevalence; only Percent Agreement is affected.'
      ],
      answer: 1,
      explanation: 'Kappa is strongly dependent on true prevalence and drops markedly in rare-disease populations even when test accuracy is unchanged. Always inspect prevalence before comparing Kappa values across populations!',
      slide: 'Slides 44–48'
    },
    {
      id: 'w10-mcq6',
      question: 'Why does the lecture warn that Pearson’s correlation coefficient $r$ is NOT a good measure of agreement for continuous measurements?',
      options: [
        'Because $r$ can only take values between 0 and 1',
        'Because $r$ only measures linear association (not equality/systematic bias) and is sensitive to range and outliers',
        'Because $r$ requires binary categorical variables',
        'Because $r$ cannot be calculated when $n > 30$'
      ],
      answer: 1,
      explanation: 'Two raters with a large constant offset (systematic bias) can still have $r = 1.0$, and extreme outliers or wide ranges artificially inflate $r$.',
      slide: 'Slides 54–55'
    },
    {
      id: 'w10-mcq7',
      question: 'Which statement about the Intraclass Correlation Coefficient ($ICC = V_b / (V_b + V_e)$) is TRUE?',
      options: [
        'An ICC close to 1 means most of the total measurement variability is due to true between-individual differences rather than measurement error.',
        'An ICC close to 0 indicates perfect reliability.',
        'ICC cannot detect systematic differences between raters.',
        'ICC is calculated as Standard Deviation divided by Mean times 100.'
      ],
      answer: 0,
      explanation: '$ICC = V_b / (V_b + V_e)$ approaches 1 as error variance $V_e \\to 0$, meaning observed variance reflects true between-person differences.',
      slide: 'Slides 58–59'
    },
    {
      id: 'w10-mcq8',
      question: 'When constructing a Bland-Altman plot to evaluate VALIDITY against a gold standard, what modification does the lecture recommend for the X-axis (abscissa)?',
      options: [
        'Plot the difference $(A-B)$ on the X-axis and the mean on the Y-axis',
        'Plot the Gold Standard value on the X-axis instead of the mean of the two measurements, so vertical departure from zero directly represents bias',
        'Use a logarithmic scale for both axes always',
        'Replace $(A-B)$ with Pearson’s $r$'
      ],
      answer: 1,
      explanation: 'Slide 68 notes that when one measurement is a gold standard, plotting the gold standard on the abscissa (X-axis) makes vertical departure from zero directly show the magnitude of bias.',
      slide: 'Slide 68'
    },
    {
      id: 'w10-mcq9',
      question: 'In the polysomnography (PSG) reliability study, between-scorer Arousal Index (AI) had ICC = 0.58 and CV = 22.8%, while Apnea-Hypopnea Index (AHI) had ICC = 0.99 and CV = 10.1%. On the Bland-Altman plot for AHI, disagreement widened as mean AHI increased. Which conclusion is correct?',
      options: [
        'AI has higher reliability than AHI.',
        'AHI has much higher overall reliability than AI, though scorer disagreement for AHI increases at higher AHI values.',
        'Because the paired t-test for AHI was $p < 0.05$, AHI is clinically unusable.',
        'Simple scatter plots are preferable to Bland-Altman plots for detecting this trend.'
      ],
      answer: 1,
      explanation: 'AHI shows far higher ICC (0.99 vs 0.58) and lower CV (10.1% vs 22.8%) than AI, and the Bland-Altman plot reveals heteroscedasticity (greater disagreement at higher AHI values).',
      slide: 'Slides 62–68'
    },
    {
      id: 'w10-mcq10',
      question: 'In a clinical trial enrolling patients whose single screening SBP is $\\ge 160$ mmHg, mean SBP drops substantially during early follow-up in BOTH the drug and placebo groups. What phenomenon explains this, and how can it be minimized?',
      options: [
        'Temporal laboratory drift; minimize by double stethoscoping',
        'Regression to the mean; minimize by using the mean of repeated baseline measurements',
        'Linkage disequilibrium; minimize by propensity score matching',
        'Publication bias; minimize with a funnel plot'
      ],
      answer: 1,
      explanation: 'Selecting subjects based on a single extreme value captures individuals transiently above their true mean; subsequent readings naturally regress toward their true average in both arms. Averaging repeated baseline measurements reduces this.',
      slide: 'Slide 69'
    }
  ],
  shortAnswers: [
    {
      id: 'w10-sa1',
      question: 'Compare Quality Assurance (QA) and Quality Control (QC), giving at least three concrete examples of activities for each.',
      modelAnswer: 'Quality Assurance (QA) consists of activities performed BEFORE data collection to prevent systematic and random errors—examples include preparing a detailed study protocol, developing standardized data collection instruments and manuals of operation, training and certifying staff, and conducting pretests/pilot studies (and modifying/retraining as needed). Quality Control (QC) consists of efforts performed DURING the study to monitor and maintain data quality—examples include over-the-shoulder observation (e.g., double stethoscoping, reviewing random samples of taped interviews), statistical monitoring of observer trends/temporal drift (e.g., standardized lab pools), and special validity and reliability studies.',
      rubric: [
        'Clearly distinguishes timing: QA = before data collection, QC = during study conduct',
        'Provides ≥3 concrete QA activities (protocol, manuals, training/certification, pilot study)',
        'Provides ≥3 concrete QC activities (observation/double stethoscoping, trend/drift monitoring, validity/reliability studies)'
      ],
      slide: 'Slides 5–14'
    },
    {
      id: 'w10-sa2',
      question: 'Compare Sequential (2-stage) testing and Simultaneous (parallel) testing in terms of how each affects Net Sensitivity and Net Specificity, and state when each strategy is preferred.',
      modelAnswer: 'In sequential testing (Test 2 is applied only to Test 1 positives; positive overall only if BOTH positive), Net Sensitivity decreases ($S_{\\text{net}} = S_1 \\times S_2$) while Net Specificity increases ($Sp_{\\text{net}} = 1 - (1-Sp_1)(1-Sp_2)$)—preferred when false positives are costly/harmful (e.g., confirmatory screening). In simultaneous testing (both tests given together; positive if EITHER is positive), Net Sensitivity increases ($S_{\\text{net}} = S_1 + S_2 - S_1 S_2$) while Net Specificity decreases ($Sp_{\\text{net}} = Sp_1 \\times Sp_2$)—preferred when missing a true case (false negative) is dangerous.',
      rubric: [
        'Sequential: Net Sens drops ($S_1 S_2$), Net Spec rises ($1-(1-Sp_1)(1-Sp_2)$)',
        'Simultaneous: Net Sens rises ($S_1+S_2-S_1 S_2$), Net Spec drops ($Sp_1 Sp_2$)',
        'States appropriate clinical/screening rationale for each'
      ],
      slide: 'Slides 25–27'
    },
    {
      id: 'w10-sa3',
      question: 'Explain why Percent Agreement and Cohen’s Kappa can behave misleadingly when disease prevalence is very low, and what alternative/precaution should be taken.',
      modelAnswer: 'When true disease prevalence is very low, the vast majority of subjects are concordantly negative ($d$), which makes overall Percent Agreement artificially high even when agreement on positive cases is poor—using Percent Positive Agreement ($PPA = 2a/(2a+b+c)$) or Chamberlain’s PPA ($a/(a+b+c)$) overcomes this by ignoring concordant negatives. Although Kappa corrects for chance agreement ($\\kappa = (p_o - p_e)/(1 - p_e)$), Kappa itself is heavily dependent on prevalence and becomes very low in rare diseases even with high sensitivity and specificity. Therefore, whenever comparing Kappa across populations or sites, one must examine prevalence first.',
      rubric: [
        'Explains low prevalence inflates overall PA via concordant negatives ($d$)',
        'Mentions PPA / Chamberlain’s PPA as remedy for PA',
        'Explains Kappa decreases markedly at very low prevalence even with constant Sens/Spec',
        'States precaution: inspect prevalence before comparing Kappa values'
      ],
      slide: 'Slides 32–34, 44–48'
    },
    {
      id: 'w10-sa4',
      question: 'Why is a Bland-Altman plot superior to a simple scatter plot with Pearson’s correlation coefficient $r$ for evaluating continuous measurement reliability/validity?',
      modelAnswer: 'Pearson’s $r$ only measures linear correlation, NOT agreement—a systematic additive or proportional bias between two raters can still produce $r \\approx 1.0$, and $r$ is sensitive to data range and outliers. A Bland-Altman plot graphs pairwise differences $(A - B)$ against pairwise means $(A+B)/2$ (or the gold standard on the X-axis for validity) with horizontal reference lines at Mean difference $\\pm 2SD$. It directly exposes: (1) systematic bias (mean line departing from zero), (2) the practical magnitude of disagreement relative to the measurement scale, (3) outliers, and (4) trends in disagreement across higher/lower values.',
      rubric: [
        'Identifies limitations of Pearson’s $r$ (ignores systematic shift/bias, sensitive to range/outliers)',
        'Correctly defines Bland-Altman axes: Y = $A-B$, X = $(A+B)/2$ (or Gold Standard)',
        'Mentions Mean $\\pm 2SD$ limits and at least 3 insights (systematic bias, magnitude of disagreement, outliers, trends across range)'
      ],
      slide: 'Slides 54–55, 65–68'
    },
    {
      id: 'w10-sa5',
      question: 'Explain the phenomenon of Regression to the Mean in a clinical trial and describe how investigators should prevent or minimize it.',
      modelAnswer: 'Regression to the mean occurs when individuals are selected into a study because a single baseline measurement exceeds an extreme cutoff (e.g., SBP $\\ge 160$ mmHg). Because of random within-individual physiologic variability, many selected participants were captured at a momentary peak above their true long-term average. Consequently, on subsequent measurements during follow-up, their values naturally decline toward their true mean in BOTH the intervention and placebo groups, mimicking a treatment effect. Investigators minimize this by using the mean of multiple repeated baseline measurements rather than a single reading (and by including a randomized control/placebo group).',
      rubric: [
        'Links to selection on a single extreme baseline cutoff + within-individual variability',
        'Notes decline occurs in BOTH treatment and placebo groups regardless of drug efficacy',
        'States remedy: use the mean of repeated measurements instead of a single measurement'
      ],
      slide: 'Slide 69'
    },
    {
      id: 'w10-sa6',
      question: 'Differentiate between within-observer variability, between-observer variability, and within-individual variability, and explain how each is assessed in a reliability study.',
      modelAnswer: '1. Within-observer (intra-observer) / within-method variability: variation when the SAME technician repeats an assay twice on the same sample using the same technique (assessed with blinded duplicate/phantom samples).\n2. Between-observer (inter-observer) / between-method variability: variation when TWO OR MORE technicians (or different assays) measure the same sample (also assessable with phantom/split samples).\n3. Within-individual variability: natural physiologic or behavioral fluctuation within a person over time (e.g., SBP fluctuating above and below 140 mmHg), which CANNOT be measured with phantom samples and MUST be assessed by collecting repeated samples from real study participants over time.',
      rubric: [
        'Defines within-observer/within-method variability',
        'Defines between-observer/between-method variability',
        'Defines within-individual physiologic/behavioral variability',
        'Notes phantom samples assess lab variability, whereas real repeated subject samples are required for within-individual variability'
      ],
      slide: 'Slides 17–19'
    }
  ],
  calculations: [
    {
      id: 'w10-calc1',
      title: 'Sequential Testing: Net Sensitivity & Net Specificity (Exhibit 8-2)',
      prompt: 'For LVH detection, Test 1 (Automated ECG) has Sensitivity = 85%, Specificity = 70%. Positive results are then evaluated sequentially by Test 2 (ECG Expert) with Sensitivity = 93%, Specificity = 98%. Calculate the program’s Net Sensitivity (%). Round to 1 decimal place.',
      unit: '%',
      expectedNumeric: 79.1,
      tolerance: 0.2,
      steps: [
        'For sequential testing (must be positive on BOTH tests):',
        '$\\text{Net Sensitivity} = S_1 \\times S_2 = 0.85 \\times 0.93 = 0.7905 = \\mathbf{79.1\\%}$ (lecture rounds to 79%: $237/300$).',
        'For completeness, $\\text{Net Specificity} = 1 - (1 - Sp_1)(1 - Sp_2) = 1 - (0.30)(0.02) = 1 - 0.006 = 99.4\\%$ (lecture: $(1890+794)/2700 = 99\\%$).'
      ],
      slide: 'Slide 25'
    },
    {
      id: 'w10-calc2',
      title: 'Simultaneous Testing: Net Sensitivity & Net Specificity (Exhibit 8-3)',
      prompt: 'Two reviewers evaluate heart failure simultaneously (positive if EITHER reviewer says positive). Reviewer A: Sens = 85%, Spec = 90%. Reviewer B: Sens = 90%, Spec = 80%. Calculate the Net Sensitivity (%). Round to 1 decimal place.',
      unit: '%',
      expectedNumeric: 98.5,
      tolerance: 0.2,
      steps: [
        'For simultaneous (parallel) testing:',
        '$\\text{Net Sensitivity} = S_1 + S_2 - (S_1 \\times S_2) = 0.85 + 0.90 - (0.85 \\times 0.90) = 1.75 - 0.765 = 0.985 = \\mathbf{98.5\\%}$ (lecture: $197/200$).',
        'For completeness, $\\text{Net Specificity} = Sp_1 \\times Sp_2 = 0.90 \\times 0.80 = 72.0\\%$ ($576/800$).'
      ],
      slide: 'Slides 26–27'
    },
    {
      id: 'w10-calc3',
      title: 'Percent Agreement vs. PPA & Chamberlain’s PPA',
      prompt: 'In the self-reported vs. measured BMI $2\\times 2$ table: Both Obese ($a$) = 41, Self-report Obese only ($b$) = 69, Measured Obese only ($c$) = 14, Both Nonobese ($d$) = 7,331 ($N = 7,455$). Calculate Percent Positive Agreement ($PPA = \\frac{2a}{2a+b+c} \\times 100$) in %. Round to 1 decimal place.',
      unit: '%',
      expectedNumeric: 49.7,
      tolerance: 0.2,
      steps: [
        'Overall Percent Agreement $= (41 + 7331)/7455 \\times 100 = 98.9\\%$ (inflated by $d=7331$).',
        '$PPA = \\frac{2 \\times 41}{2(41) + 69 + 14} \\times 100 = \\frac{82}{165} \\times 100 = \\mathbf{49.7\\%}$.',
        'Chamberlain’s $PPA = \\frac{41}{41 + 69 + 14} \\times 100 = \\frac{41}{124} \\times 100 = 33.1\\%$.'
      ],
      slide: 'Slide 33'
    },
    {
      id: 'w10-calc4',
      title: 'Cohen’s Kappa Calculation',
      prompt: 'Two raters evaluate $N = 609$ subjects for a condition: Observed agreement $p_o = 0.962$ ($96.2\\%$), and chance-expected agreement $p_e = 0.920$ ($92.0\\%$). Wait — let’s use the second inter-method example from Slide 38: Observed agreement $p_o = 0.775$, chance agreement $p_e = 0.616$. Calculate Cohen’s Kappa ($\\kappa$). Round to 3 decimal places.',
      unit: 'kappa',
      expectedNumeric: 0.414,
      tolerance: 0.005,
      steps: [
        'Use Cohen’s Kappa formula: $\\kappa = \\frac{p_o - p_e}{1.0 - p_e}$.',
        'Numerator (excess agreement beyond chance): $0.775 - 0.616 = 0.159$.',
        'Denominator (maximum possible excess beyond chance): $1.0 - 0.616 = 0.384$.',
        '$\\kappa = 0.159 / 0.384 = \\mathbf{0.414}$ (moderate agreement despite 77.5% raw agreement).'
      ],
      slide: 'Slides 34, 38'
    },
    {
      id: 'w10-calc5',
      title: 'Pairwise Coefficient of Variability (CV, Slide 63)',
      prompt: 'For pair 30 of between-scorer AHI readings in Table 8-20, Scorer A = $11.09$ and Scorer B = $9.25$ (mean $\\bar{x}_{30} = 10.17$). Using the lecture’s pairwise variance formula $V_i = (x_{i1} - \\bar{x}_i)^2 + (x_{i2} - \\bar{x}_i)^2$ and $CV_i = (\\sqrt{V_i} / \\bar{x}_i) \\times 100$, calculate $CV_{30}$ (%). Round to 1 decimal place.',
      unit: '%',
      expectedNumeric: 12.8,
      tolerance: 0.2,
      steps: [
        'Compute pairwise variance: $V_{30} = (11.09 - 10.17)^2 + (9.25 - 10.17)^2 = (0.92)^2 + (-0.92)^2 = 0.8464 + 0.8464 = 1.693$.',
        'Compute $SD_{30} = \\sqrt{1.693} = 1.301$.',
        '$CV_{30} = (1.301 / 10.17) \\times 100 = \\mathbf{12.8\\%}$.'
      ],
      slide: 'Slide 63'
    }
  ]
};
