// Week 12: Epidemiologic Issues in the Interface with Public Health Policy (Source: ch10. Epi Issues with Public Health Policy_2026.pdf)
export const week12 = {
  id: 'week12',
  weekLabel: 'Week 12',
  shortTitle: 'Public Health Policy',
  title: 'Epidemiologic Issues & Public Health Policy (Ch. 10)',
  lecturer: 'Moran Ki',
  date: 'November 30, 2026',
  pdfUrl: '/pdfs/week12.pdf',
  pdfName: 'ch10. Epi Issues with Public Health Policy_2026.pdf',
  accent: '#15803d',
  overview:
    'Covers translating epidemiologic evidence into public health policy: Rothman’s sufficient-component cause model, proximate vs. intermediate vs. distal (upstream/SDOH) prevention strategies (high-risk vs. population-wide), multilevel causality, Hill’s causal guidelines, Decision Trees & Sensitivity Analysis, Meta-Analysis (forest plots), Publication Bias (funnel plots), and Translational Epidemiology (e.g., ACS PSA screening guideline updates).',
  learningObjectives: [
    'Explain Rothman’s sufficient-component cause model (sufficient, component, necessary causes) and its two key implications for disease prevention.',
    'Contrast proximate ("high-risk" clinical) vs. distal/upstream (population-wide / SDOH) prevention strategies and the multilevel causality framework.',
    'Evaluate Hill’s 6 causal guidelines covered in lecture—especially caveats for biologic plausibility and consistency.',
    'Construct and solve Decision Trees (decision vs. chance nodes), calculate overall mortality and comparative intervention effectiveness, and conduct sensitivity analysis.',
    'Interpret Meta-Analysis forest plots, Funnel Plots for publication bias, the ideal policy decision sequence, and Translational Epidemiology.'
  ],
  sections: [
    {
      heading: '1. Causality Models & Prevention Strategies (Sections 10.2.1–10.2.3)',
      bullets: [
        '<strong>Rothman’s Sufficient-Component Cause Model:</strong> A <em>sufficient cause</em> is a minimal set of component causes/events (acting simultaneously or sequentially, e.g., cancer initiators & promoters) that inevitably produce disease. A <em>necessary cause</em> appears in EVERY sufficient cause constellation (e.g., <em>H. pylori</em> in stomach cancer Fig. 10-1).',
        '<strong>Two Prevention Lessons from Rothman:</strong> (1) Eliminating even a <strong>single</strong> component cause blocks that entire sufficient constellation; (2) Full understanding of causal mechanisms is <strong>NOT</strong> required to take effective preventive action (e.g., John Snow’s cholera recommendation before Pasteur’s germ theory).',
        '<strong>Proximate vs. Distal (Upstream) Causes:</strong> Focusing exclusively on proximate biologic risk factors (reductionism) aligns with clinical <strong>"high-risk"</strong> strategies. Focusing on distal/upstream causes (e.g., Social Determinants of Health [SDOH]) supports <strong>population-wide</strong> prevention, which can be most effective for the total population.',
        '<strong>Multilevel Causality Framework:</strong> Avoids both extreme reductionism (proximate only) and pure ecological determinism (upstream only); integrates interdependent distal and proximal component causes (e.g., Social class → restricted access to healthy foods → high serum cholesterol).'
      ]
    },
    {
      heading: '2. Hill’s Guidelines for Causality (Section 10.2.4)',
      table: {
        caption: 'Hill’s Six Causal Guidelines Covered in Lecture',
        headers: ['Guideline', 'Core Concept', 'Key Caveat / Example in Lecture'],
        rows: [
          ['1. Experimental evidence', 'Intervention / trial alters disease occurrence', 'Strongest evidence when feasible/ethical'],
          ['2. Temporality', 'Exposure precedes disease onset', 'The only strictly necessary logical criterion'],
          ['3. Strength of association', 'Larger RR/OR less easily explained by confounding', 'Weak associations can still be causal (require consistency/meta-analysis)'],
          ['4. Dose-response (graded pattern)', 'Higher exposure level → monotonically higher/graded risk', 'Examples: Birth weight & leukemia (8 studies, Fig. 10-6); Relative weight & atherothrombotic brain infarction (Framingham, Fig. 10-7)'],
          ['5. Biologic plausibility', 'Consistent with current biologic knowledge', '<strong>Problematic caveat:</strong> Depends on current knowledge (Snow’s cholera lacked plausibility then) and can impede new facts; still useful when aligned (e.g., J-shaped alcohol–CVD via HDL, coagulation, BP)'],
          ['6. Consistency', 'Similar findings across diverse studies/settings', '<strong>Caution:</strong> Apparent consistency may reflect shared confounding, systematic bias, or publication bias; conversely, lack of consistency does NOT automatically disprove causality']
        ]
      }
    },
    {
      heading: '3. Decision Tree & Sensitivity Analysis (Section 10.3)',
      bullets: [
        '<strong>Sensitivity Analysis:</strong> Examines how model outputs change when varying uncertain parameters or assumptions (e.g., compliance rate) across a plausible range.',
        '<strong>Decision Tree Structure:</strong> Used when >1 factor influences overall intervention effectiveness. Contains <strong>Decision nodes</strong> (square; under investigator/policymaker control, e.g., choose Intervention A vs. B) and <strong>Chance / probability nodes</strong> (circle; NOT under policymaker control, e.g., compliance, social class, mortality).',
        '<strong>Efficacy vs. Effectiveness (Exhibit 10-3):</strong> Intervention B is more <em>efficacious</em> among compliers (mortality 0.05/0.10 vs. 0.10/0.20), but has low compliance (30% vs. 70%). Overall mortality: A = <strong>28.30%</strong> vs. B = <strong>37.85%</strong> → Effectiveness of A vs. B = $\\frac{37.85\\% - 28.30\\%}{37.85\\%} \\times 100 = \\mathbf{25.2\\%}$.',
        '<strong>Ideal Policy Decision Sequence:</strong> <strong>[Meta-analysis] → [Decision analysis] → [Cost-effectiveness analysis]</strong>. First two steps belong to epidemiology; cost-effectiveness requires health economists.'
      ]
    },
    {
      heading: '4. Meta-Analysis, Publication Bias & Translational Epidemiology (10.4–10.6)',
      bullets: [
        '<strong>Meta-Analysis:</strong> Quantitative, systematic synthesis of prior research using the <strong>"study"</strong> (rather than individual) as the unit of analysis — <em>"the epidemiologic study of epidemiologic studies"</em>. In forest plots: squares = study estimates (larger square = smaller CI / larger sample size), horizontal lines = 95% CIs, diamond = pooled estimate, horizontal axis on <strong>logarithmic scale</strong>.',
        '<strong>Publication Bias:</strong> Occurs when published studies are NOT an unbiased sample of all conducted studies (tendency to publish "positive" results; preference for English-language journals), creating biased apparent consistency and biased pooled estimates.',
        '<strong>Funnel Plot:</strong> Plots effect size (log OR) vs. precision ($1/SE$). Symmetric inverted funnel → publication bias unlikely. Clearly asymmetric plot (missing small/low-precision null or negative studies; lower precision = estimates farther from null) → suggests publication bias.',
        '<strong>Translational Epidemiology:</strong> Effective transfer of new epidemiologic knowledge into population-wide and individual-level disease control programs/policies. Example: <strong>ACS PSA Screening Guideline</strong> evolved from 2016 Grade C (informed decision-making discussing uncertainties/benefits/harms) to Nov 2026 Grade B (moderate-certainty evidence; recommends screening every 2 years for average-risk men aged 50–69 after discussing benefits and harms).'
      ]
    }
  ],
  formulas: [
    {
      name: 'Decision Tree Joint Branch Mortality',
      latex: 'P(\\text{Death} \\mid \\text{Intervention}) = \\sum_{\\text{paths}} P(\\text{Compliance}) \\times P(\\text{SES}) \\times P(\\text{Death} \\mid \\text{Compliance, SES})',
      note: 'Multiply probabilities along each path from decision node to terminal outcome, then sum all paths.'
    },
    {
      name: 'Comparative Effectiveness (A vs. B)',
      latex: '\\text{Effectiveness}_{A\\text{ vs }B}(\\%) = \\frac{M_B - M_A}{M_B} \\times 100',
      note: 'Positive value means Intervention A reduces mortality relative to B; negative means B outperforms A.'
    },
    {
      name: 'Ideal Policy Evidence Pipeline',
      latex: '\\text{Meta-Analysis} \\;\\longrightarrow\\; \\text{Decision Analysis} \\;\\longrightarrow\\; \\text{Cost-Effectiveness Analysis}',
      note: 'Epidemiology drives the first two stages; health economics leads cost-effectiveness.'
    }
  ],
  flashcards: [
    {
      id: 'w12-fc1',
      front: 'In Rothman’s causality model, define Sufficient Cause, Component Cause, and Necessary Cause.',
      back: 'Sufficient cause: a minimal set of conditions/events (acting simultaneously or sequentially) that inevitably produces disease.\nComponent cause: an individual factor within a sufficient cause pie.\nNecessary cause: a component cause present in EVERY sufficient cause constellation (e.g., H. pylori in Fig. 10-1).',
      slide: 'Slides 6–7'
    },
    {
      id: 'w12-fc2',
      front: 'What are the two core public health prevention implications of Rothman’s sufficient-cause model?',
      back: '1. Eliminating even a SINGLE component cause prevents disease from that entire sufficient cause constellation.\n2. It is NOT necessary to understand causal mechanisms completely to implement effective preventive measures (e.g., John Snow’s cholera control before Pasteur).',
      slide: 'Slide 7'
    },
    {
      id: 'w12-fc3',
      front: 'Contrast "high-risk" prevention strategies vs. "population-wide" prevention strategies in terms of proximate and distal causes.',
      back: 'Proximate biologic causes (reductionism) align with clinically oriented "high-risk" strategies targeting high-risk individuals.\nDistal / upstream causes (e.g., social determinants of health) support "population-wide" strategies, which can be the most effective approach for the total population.',
      slide: 'Slide 9'
    },
    {
      id: 'w12-fc4',
      front: 'What is the Multilevel Causality Framework?',
      back: 'An integrated approach avoiding both extreme reductionism (proximate factors only) and pure ecological determinism (upstream factors only) by recognizing the interdependence of distal social determinants and proximal biologic component causes (e.g., Social class → healthy food access → serum cholesterol).',
      slide: 'Slide 14'
    },
    {
      id: 'w12-fc5',
      front: 'Explain the 6 Hill’s guidelines for causality in Chapter 10 with a brief example for each.',
      back: '1. Experimental evidence: RCTs minimize bias/confounding (e.g., Finnish smokers beta-carotene/alpha-tocopherol trial showed pills did not prevent lung cancer).\n2. Temporality (ONLY necessary criterion): Exposure precedes disease (caveat: reverse causality in long subclinical diseases like CLL/chronic renal disease).\n3. Strength of association: Stronger RR harder to explain by confounding (e.g., active smoking→lung cancer vs. passive smoking→CHD RR=1.1–1.5, yet high prevalence still yields ~13% PAF).\n4. Dose-response: Graded risk across levels—monotonic (smoking→lung cancer; birth weight→leukemia), J-shaped (alcohol→CVD), or threshold (Framingham relative weight→stroke).\n5. Biologic plausibility: Fits biological laws (supported: J-shaped alcohol via HDL/coagulation/BP; limitation: Snow’s cholera lacked plausibility then).\n6. Consistency: Similar results across diverse studies (caveat: shared bias/publication bias can fake consistency; inconsistency does not disprove causality).',
      slide: 'Slides 15–20, 40'
    },
    {
      id: 'w12-fc6',
      front: 'Why can "Biologic Plausibility" be a problematic causal criterion? Give both a counter-example and a supportive example from lecture.',
      back: 'It relies on current a priori knowledge that may be incomplete and can impede acceptance of new discoveries (e.g., John Snow’s cholera hypothesis lacked biologic plausibility before germ theory). However, it is helpful when aligned with patterns (e.g., J-shaped alcohol–CVD mortality supported by effects on HDL, coagulation, and BP).',
      slide: 'Slide 19'
    },
    {
      id: 'w12-fc7',
      front: 'What are the two cautions when interpreting "Consistency" across observational studies?',
      back: '1. Consistency may merely reflect shared confounding, shared systematic bias, or publication bias.\n2. Conversely, lack of consistency does NOT automatically disprove a causal relationship.',
      slide: 'Slide 20'
    },
    {
      id: 'w12-fc8',
      front: 'Define Sensitivity Analysis in decision modeling.',
      back: 'A tool to examine how the outputs/results of a model change when varying specific model parameters or assumptions (e.g., compliance rates) across a reasonable range.',
      slide: 'Slide 22'
    },
    {
      id: 'w12-fc9',
      front: 'Distinguish Decision Nodes from Chance (Probability) Nodes in a Decision Tree.',
      back: 'Decision nodes (squares): choices UNDER the investigator’s or policymaker’s control (e.g., choosing Intervention A vs. B).\nChance/probability nodes (circles): events NOT under the policymaker’s control (e.g., patient compliance, SES distribution, mortality outcome).',
      slide: 'Slide 24'
    },
    {
      id: 'w12-fc10',
      front: 'In Exhibit 10-3, why did Intervention A have 25.2% higher overall effectiveness than Intervention B even though Intervention B was more efficacious?',
      back: 'Intervention B had lower mortality among compliers (more efficacious), but much poorer compliance (30% vs. 70% for A). In the whole population, non-compliers suffered 50% mortality, raising B’s overall mortality to 37.85% vs. A’s 28.30%.',
      slide: 'Slide 25'
    },
    {
      id: 'w12-fc11',
      front: 'What is the ideal three-step evidence sequence for public health decision makers, and which disciplines own each step?',
      back: '[Meta-analysis] → [Decision analysis] → [Cost-effectiveness analysis].\nEpidemiology covers the first two steps; Health economists provide input for cost-effectiveness analysis.',
      slide: 'Slides 29, 39'
    },
    {
      id: 'w12-fc12',
      front: 'What is Meta-Analysis and what is its unit of analysis?',
      back: 'A quantitative approach for systematically assessing previous research to draw conclusions about the body of evidence ("the epidemiologic study of epidemiologic studies"). Its unit of analysis is the STUDY, rather than the individual.',
      slide: 'Slide 30'
    },
    {
      id: 'w12-fc13',
      front: 'How do you read a Funnel Plot to assess Publication Bias?',
      back: 'Plots study effect estimates (e.g., log OR) against precision ($1/SE$). A roughly symmetric inverted funnel indicates publication bias is unlikely. Clear asymmetry (low-precision studies disproportionately showing positive/extreme effects while small null studies are missing) suggests publication bias.',
      slide: 'Slides 33–34'
    },
    {
      id: 'w12-fc14',
      front: 'Define Translational Epidemiology and summarize the ACS PSA screening guideline update from 2016 to Nov 2026.',
      back: 'Translational epidemiology: effective transfer of new epidemiologic knowledge into population-wide and individual-level disease control programs/policies.\nACS PSA screening: 2016 = Grade C (informed decision-making after discussing risks/benefits); Nov 2026 update = Grade B (moderate-certainty evidence; recommends screening every 2 years for average-risk men aged 50–69 after discussing benefits and harms).',
      slide: 'Slides 35–38'
    },
    {
      id: 'w12-fc15',
      front: 'Explain Hill’s guidelines #1–3 (Experimental evidence, Temporality, Strength) with textbook examples & caveats.',
      back: '• Experimental evidence: Gold standard against confounding, but often infeasible (social class) or unethical (harmful exposures). Example: Finnish smokers trial found beta-carotene/alpha-tocopherol pills did not prevent lung cancer—cannot overgeneralize to natural dietary intake.\n• Temporality: Only strictly necessary guideline; if violated, causality is ruled out. Caveat: Reverse causality in insidious diseases (e.g., undiagnosed chronic disease causing appetite loss → diet change).\n• Strength: Stronger RR resists confounding (active smoking→lung cancer vs. passive smoking→CHD, RR=1.1–1.5). Caveat: Weak associations can still be causal and impactful if prevalent (passive smoking P=26%, RR=1.2–1.3 → PAF ≈ 13%).',
      slide: 'Slide 15 & Ch. 10 §10.2.4'
    },
    {
      id: 'w12-fc16',
      front: 'What are the 3 causal dose-response patterns in Hill’s guideline #4 (Fig. 10-5), with textbook examples and one caveat?',
      back: '1. Monotonic / linear: Smoking & lung cancer; birth weight & childhood leukemia (8 studies, Fig. 10-6); resting heart rate & CVD.\n2. J-shaped: Alcohol & CVD mortality (low intake protective via ↑HDL, ↓platelet activation, antioxidants; high intake ↑BP).\n3. Threshold: Framingham Study relative weight & atherothrombotic brain infarction in men aged 50–59 (risk rises only at high weight, Fig. 10-7).\n(Also dose-independent: allergies.)\nCaveat: Confounding or misclassification can create a spurious dose-response (e.g., alcohol→lung cancer confounded by graded smoking).',
      slide: 'Slides 16–18 & Ch. 10 §10.2.4'
    },
    {
      id: 'w12-fc17',
      front: 'Why did Szklo & Nieto omit 3 of Hill’s original 9 criteria (Coherence, Specificity, Analogy) from Chapter 10?',
      back: '1. Coherence: Hard to distinguish from biological plausibility.\n2. Specificity: Inconsistent with modern knowledge—one agent causes multiple diseases (e.g., smoking) and one disease has multiple causes.\n3. Analogy: Too subjective ("handicapped by the inventive imagination of scientists who can find analogies everywhere").',
      slide: 'Ch. 10 §10.2.4 (p. 455)'
    },
    {
      id: 'w12-fc18',
      front: 'List ALL 7 reasons why causal associations may NOT appear consistent across studies (Ch. 10 Homework).',
      back: '1. Differences in exposure circumstances (duration/level — e.g., estrogen therapy duration & breast cancer).\n2. Differences in timing vs. latency/incubation period (Fig. 10-8 — e.g., WHI first 3 yrs showed no breast cancer link).\n3. Differences in design & analytic strategies (confounders adjusted, variable definitions/broad "yes/no" smoking, power, follow-up).\n4. Differences in distribution of a component cause / effect modifier (Fig. 10-9 — "drowning of susceptibles").\n5. Differences in stage of natural history of disease (Figs. 10-10/11 — Seven Countries smoking; WHI older vs. observational younger women).\n6. Differences in intervention effectiveness / context (e.g., Montreal needle exchange program for HIV).\n7. Differences in within-population variability of the risk factor (Fig. 10-12 — salt intake & BP within vs. across countries).',
      slide: 'Slides 21, 40 & Ch. 10 §10.2.4'
    },
    {
      id: 'w12-fc19',
      front: 'How do (1) latency period and (2) component-cause distribution ("drowning of susceptibles") make causal associations appear inconsistent?',
      back: '• Latency / incubation period (Fig. 10-8): Studies conducted before minimum latency passes cannot detect a causal effect (e.g., WHI trial saw no estrogen+progestin–breast cancer link in the first 3 years; dyestuff bladder cancer; atomic-bomb leukemia).\n• Component cause / effect modifier (Fig. 10-9): When interaction exists (e.g., RR=3.0 if gene Z+ vs. 1.0 if Z−), pooled main-effect RR drops as Z+ prevalence falls ("drowning of susceptibles": 100%→3.0, 50%→2.0, 10%→1.2, 0%→1.0). Examples: Smoking→cirrhosis in HBV carriers (RR=9.0 in drinkers vs. 1.9 in nondrinkers); education→hs-cTnT seen in Black but not White participants.',
      slide: 'Slide 21 & Ch. 10 (pp. 451–453)'
    },
    {
      id: 'w12-fc20',
      front: 'How do (1) stage of natural history, (2) intervention effectiveness, and (3) risk-factor variability make causal associations appear inconsistent?',
      back: '• Natural history stage (Figs. 10-10/11): Risk factors act differently at early vs. late stages. Examples: Seven Countries Study—heavy smoking strongly raised CHD in Northern Europe (advanced plaques) but barely in former Yugoslavia (early lesions); WHI older women (late vessels → harm from hormone therapy) vs. younger observational users (<10 yrs post-menopause → favorable).\n• Intervention effectiveness (context-specific): Unlike efficacy, field effectiveness depends on acceptance/logistics (e.g., Montreal needle exchange program showed paradoxical negative effectiveness for HIV due to high-risk selection & insufficient needles).\n• Risk-factor variability (Fig. 10-12): Narrow within-population exposure range hides real effects (salt intake vs. hypertension null in single-country individual studies, but strongly positive in ecological cross-country studies).',
      slide: 'Slide 21 & Ch. 10 (pp. 453–455)'
    }
  ],
  mcqs: [
    {
      id: 'w12-mcq1',
      question: 'According to Rothman’s sufficient-component cause model (Fig. 10-1), why is <em>H. pylori</em> classified as a "necessary cause" of stomach cancer in that diagram?',
      options: [
        'Because <em>H. pylori</em> infection alone always causes stomach cancer without any other factors',
        'Because <em>H. pylori</em> appears as a causal component in every sufficient cause constellation',
        'Because <em>H. pylori</em> is a distal social determinant of health',
        'Because removing <em>H. pylori</em> has no effect on disease prevention'
      ],
      answer: 1,
      explanation: 'A necessary cause is a component present in ALL sufficient cause pies (constellations), though by itself it is not sufficient without its partner component causes.',
      slide: 'Slides 6–7'
    },
    {
      id: 'w12-mcq2',
      question: 'John Snow’s recommendation to remove the Broad Street water pump handle before Pasteur’s discovery of microbes illustrates which principle of Rothman’s causality model?',
      options: [
        'Proximate biologic markers are always superior to upstream interventions.',
        'To implement effective preventive measures, it is not necessary to understand causal mechanisms in their entirety.',
        'Every disease has only one sufficient cause.',
        'Biologic plausibility is a mandatory prerequisite for public health action.'
      ],
      answer: 1,
      explanation: 'Eliminating a single component cause blocks the sufficient constellation even when complete biological mechanisms remain unknown.',
      slide: 'Slides 7, 19'
    },
    {
      id: 'w12-mcq3',
      question: 'A balanced Multilevel Causality Framework in epidemiology seeks to avoid which two extremes?',
      options: [
        'Case-control studies and cohort studies',
        'Extreme reductionism (focusing solely on proximal causes) and pure ecological determinism (focusing solely on upstream causes)',
        'Additive interaction and multiplicative interaction',
        'Meta-analysis and cost-effectiveness analysis'
      ],
      answer: 1,
      explanation: 'Multilevel causality integrates interdependent distal/upstream determinants and proximal biologic component causes rather than relying exclusively on either extreme.',
      slide: 'Slide 14'
    },
    {
      id: 'w12-mcq4',
      question: 'Which statement about Hill’s guideline of "Consistency" is emphasized as a caution in Chapter 10?',
      options: [
        'Consistent findings across observational studies guarantee causality.',
        'Consistency across observational studies may merely reflect shared confounding, systematic bias, or publication bias; conversely, inconsistency does not automatically disprove causality.',
        'Consistency is only relevant for randomized controlled trials.',
        'Consistency is identical to biologic plausibility.'
      ],
      answer: 1,
      explanation: 'Shared biases or publication bias can manufacture false consistency across observational studies, while true causal effects can appear inconsistent across differing populations/designs.',
      slide: 'Slide 20'
    },
    {
      id: 'w12-mcq5',
      question: 'In a decision tree comparing Intervention A and Intervention B across Compliance (Yes/No) and Social Class (High/Low), which element is a DECISION node?',
      options: [
        'Whether the patient complies with the assigned intervention',
        'The patient’s social class (High vs. Low)',
        'The selection of Intervention A vs. Intervention B by the policymaker',
        'The terminal mortality probability'
      ],
      answer: 2,
      explanation: 'Decision nodes are under the investigator’s or policymaker’s control (choosing A vs. B); compliance and social class are chance (probability) nodes outside policymaker control.',
      slide: 'Slide 24'
    },
    {
      id: 'w12-mcq6',
      question: 'What is the ideal sequence of steps for public health decision makers outlined in Chapter 10?',
      options: [
        'Cost-effectiveness analysis → Meta-analysis → Decision analysis',
        'Decision analysis → Cost-effectiveness analysis → Meta-analysis',
        'Meta-analysis → Decision analysis → Cost-effectiveness analysis',
        'Publication bias test → Regression adjustment → Randomization'
      ],
      answer: 2,
      explanation: 'Ideal sequence: [Meta-analysis] → [Decision analysis] → [Cost-effectiveness analysis]. Epidemiology leads the first two; health economists lead cost-effectiveness.',
      slide: 'Slides 29, 39'
    },
    {
      id: 'w12-mcq7',
      question: 'In a Meta-Analysis forest plot (Figure 10-15), what do a larger square, horizontal lines, and a diamond represent respectively?',
      options: [
        'Larger bias, standard deviation, and subgroup mean',
        'Larger study weight/sample size (smaller CI), 95% confidence intervals, and the pooled meta-analyzed estimate',
        'Higher p-value, range of ages, and median estimate',
        'Publication bias, arithmetic scale, and sensitivity analysis'
      ],
      answer: 1,
      explanation: 'Squares show individual study estimates with size proportional to sample size/weight (smaller CI); horizontal lines are 95% CIs; diamonds show pooled meta-analyzed estimates on a logarithmic axis.',
      slide: 'Slide 31'
    },
    {
      id: 'w12-mcq8',
      question: 'In a Funnel Plot (log OR vs. precision $1/SE$), what visual pattern indicates likely Publication Bias?',
      options: [
        'A symmetric inverted funnel centered on the pooled OR',
        'A clearly asymmetric distribution where lower-precision (smaller) studies lie farther from the null predominantly on the positive side ($OR > 1$)',
        'All studies falling on a horizontal line at $OR = 1.0$',
        'Larger studies having wider 95% CIs than smaller studies'
      ],
      answer: 1,
      explanation: 'Asymmetry—especially missing small/low-precision null or negative studies while small positive studies appear far from the null—signals publication bias.',
      slide: 'Slide 34'
    },
    {
      id: 'w12-mcq9',
      question: 'Which two factors are explicitly listed in Chapter 10 as drivers of Publication Bias?',
      options: [
        'Over-stratification and low Kappa prevalence',
        'Tendency to publish "positive" results and preference for English-language journals',
        'Sequential screening and regression to the mean',
        'High compliance and high social class'
      ],
      answer: 1,
      explanation: 'Slide 33 highlights (1) the tendency to submit/publish "positive" results and (2) preference for English-language journals as drivers violating the unbiased-sample assumption.',
      slide: 'Slide 33'
    },
    {
      id: 'w12-mcq10',
      question: 'In the November 2026 ACS guideline update for PSA prostate cancer screening (Slide 38), how did the recommendation change compared to 2016?',
      options: [
        'Downgraded from Grade A to Grade D (recommend against screening)',
        'Updated from Grade C (2016) to Grade B (moderate-certainty evidence), recommending screening every 2 years for average-risk men aged 50–69 after discussing benefits and harms',
        'Eliminated the need to discuss potential harms with patients',
        'Recommended annual screening starting at age 30 for all men'
      ],
      answer: 1,
      explanation: 'ACS upgraded PSA screening for average-risk men aged 50–69 from 2016 Grade C to Nov 2026 Grade B (moderate-certainty evidence), recommending screening every 2 years following shared discussion of benefits and harms.',
      slide: 'Slides 37–38'
    }
  ],
  shortAnswers: [
    {
      id: 'w12-sa1',
      question: 'Explain Rothman’s sufficient-component cause model and describe its two fundamental implications for public health prevention.',
      modelAnswer: 'In Rothman’s model, a sufficient cause is a minimal set of component causes (acting simultaneously or sequentially) that inevitably leads to disease; a necessary cause is a component present in every sufficient cause constellation (e.g., H. pylori in stomach cancer). Two key preventive implications: (1) Removing even ONE component cause breaks that sufficient cause constellation and prevents the cases arising from it; (2) Full understanding of all biological causal mechanisms is not required to enact effective prevention (illustrated by John Snow stopping cholera before Pasteur’s germ theory).',
      rubric: [
        'Defines sufficient cause, component cause, and necessary cause',
        'Implication 1: Eliminating a single component cause prevents disease in that constellation',
        'Implication 2: Complete mechanistic knowledge is not required for effective prevention (e.g., John Snow)'
      ],
      slide: 'Slides 6–7'
    },
    {
      id: 'w12-sa2',
      question: 'Contrast reductionist (proximate/high-risk) vs. upstream (distal/population-wide) prevention approaches, and explain how the Multilevel Causality Framework bridges them.',
      modelAnswer: 'Reductionism focuses primarily on proximate biologic risk markers (e.g., blood pressure, cholesterol) and aligns with clinical "high-risk" prevention strategies targeting vulnerable individuals. Upstream approaches target distal social determinants of health (SDOH) via population-wide strategies, which often achieve greater total population impact. The Multilevel Causality Framework avoids both extreme reductionism and pure ecological determinism by integrating distal/upstream factors and proximal biologic factors as interdependent component causes within sufficient causes (e.g., social class → access to healthy food → elevated cholesterol).',
      rubric: [
        'Links proximate causes / reductionism to clinical "high-risk" strategies',
        'Links distal/upstream causes (SDOH) to population-wide prevention',
        'Explains multilevel framework integrates both and avoids both extremes (with pathway example)'
      ],
      slide: 'Slides 9, 14'
    },
    {
      id: 'w12-sa3',
      question: 'Critically evaluate Hill’s guidelines of "Biologic Plausibility" and "Consistency" as tools for causal inference in epidemiology.',
      modelAnswer: 'Biologic plausibility checks alignment with existing biological knowledge, which is useful when consistent with observed patterns (e.g., J-shaped alcohol–CVD curve explained by HDL, coagulation, and BP). However, it is limited by current a priori knowledge—valid new findings (like John Snow’s cholera transmission) may initially appear implausible and be unfairly dismissed. Consistency across diverse studies strengthens inductive inference (especially for weak associations), yet must be interpreted cautiously because apparent consistency can stem from shared confounding, systematic bias, or publication bias; conversely, inconsistency does not automatically refute causality.',
      rubric: [
        'Biologic plausibility: useful when consistent (alcohol–CVD example) but limited by current knowledge / can impede new facts (Snow example)',
        'Consistency: supports inductive inference, especially for weak associations',
        'Consistency caveats: shared confounding/bias/publication bias can fake consistency; inconsistency does not disprove causality'
      ],
      slide: 'Slides 19–20'
    },
    {
      id: 'w12-sa4',
      question: 'Explain the difference between efficacy and effectiveness using the Chapter 10 Decision Tree example (Intervention A vs. Intervention B), and explain the role of sensitivity analysis.',
      modelAnswer: 'Efficacy refers to how well an intervention works under ideal compliance, whereas effectiveness reflects its net impact in the real-world target population accounting for compliance, adverse effects, and population subgroups (e.g., SES). In Exhibit 10-3, Intervention B is more efficacious among compliers (lower mortality 0.05/0.10 vs. 0.10/0.20), yet its low compliance (30% vs. 70% for A) gives B a higher overall mortality (37.85% vs. 28.30%), making A 25.2% more effective overall. Sensitivity analysis tests how this conclusion shifts if key assumptions—such as increasing Intervention B’s compliance to 50%—vary across realistic ranges.',
      rubric: [
        'Distinguishes efficacy (among compliers / ideal) vs. effectiveness (real-world overall population)',
        'Correctly references A vs. B compliance trade-off (A: 28.30% vs. B: 37.85%, 25.2% effectiveness)',
        'Explains sensitivity analysis varies parameters (e.g., compliance) to test robustness of model output'
      ],
      slide: 'Slides 22–28'
    },
    {
      id: 'w12-sa5',
      question: 'Define Publication Bias, explain its consequences for Meta-Analysis, and describe how a Funnel Plot detects it.',
      modelAnswer: 'Publication bias occurs when published studies do not represent an unbiased sample of all conducted studies—typically because studies with "positive" statistically significant findings and English-language papers are preferentially submitted and accepted. In meta-analysis, this produces biased (exaggerated) apparent consistency and an inflated pooled effect estimate. A funnel plot graphs each study’s effect estimate (log OR) against its precision ($1/SE$). In the absence of bias, points form a symmetric inverted funnel around the pooled effect; clear asymmetry—with low-precision studies skewed away from the null and small null/negative studies missing—signals likely publication bias.',
      rubric: [
        'Defines publication bias (unrepresentative published sample; positive-result & English-language bias)',
        'States impact: biased consistency and biased pooled meta-analytic estimate',
        'Describes funnel plot axes (log OR vs. precision $1/SE$) and symmetric vs. asymmetric interpretation'
      ],
      slide: 'Slides 30–34'
    },
    {
      id: 'w12-sa6',
      question: 'Describe the ideal evidence-to-policy sequence for public health decision makers and explain the role of Translational Epidemiology.',
      modelAnswer: 'The ideal sequence is: [Meta-analysis] (synthesizing the totality of quantitative evidence) → [Decision analysis] (modeling real-world effectiveness via decision trees and sensitivity analyses) → [Cost-effectiveness analysis] (evaluating economic value with health economists). Epidemiology is primarily responsible for the first two steps. Translational Epidemiology encompasses the effective transfer of this epidemiologic knowledge into population-wide and individual-level disease control programs and clinical/public health guidelines (such as updating ACS PSA screening guidelines based on evolving certainty of benefits and harms).',
      rubric: [
        'Correct 3-step sequence: Meta-analysis → Decision analysis → Cost-effectiveness analysis',
        'Identifies epidemiology’s role (first two steps) vs. health economists (cost-effectiveness)',
        'Defines Translational Epidemiology and connects to policy/guideline implementation'
      ],
      slide: 'Slides 29, 35–39'
    },
    {
      id: 'w12-sa7',
      question: '[Ch. 10 Homework] Explain Hill’s six guidelines for causality covered in Chapter 10 using concrete epidemiologic examples and key caveats.',
      modelAnswer: '1. Experimental evidence: Randomized trials best control confounding/bias, though often unethical or infeasible (e.g., social class); e.g., the Finnish smokers trial showed beta-carotene/alpha-tocopherol pills did not prevent lung cancer, highlighting caution against overgeneralizing pill trials to whole diets.\n2. Temporality: Exposure must precede disease—the ONLY strictly necessary criterion; hard to establish in long subclinical diseases due to reverse causality (e.g., undiagnosed chronic disease causing appetite loss and diet change).\n3. Strength of association: Larger RRs are harder to explain by confounding (e.g., active smoking → lung cancer vs. passive smoking → CHD, RR=1.1–1.5), though weak associations can still be causal and have substantial PAF if prevalent (passive smoking ~13% PAF).\n4. Dose-response: Graded risk across exposure levels—monotonic (smoking→lung cancer; birth weight→childhood leukemia across 8 studies), J-shaped (alcohol→CVD mortality), or threshold (Framingham relative weight→brain infarction in men 50–59); caveat: confounding/misclassification can mimic a gradient.\n5. Biologic plausibility: Consistency with biological laws (e.g., J-shaped alcohol–CVD explained by HDL, coagulation, BP), but limited by current knowledge (John Snow’s cholera lacked plausibility before germ theory).\n6. Consistency: Replicability across diverse studies strengthens inference (basis for meta-analysis), though shared bias/publication bias can create false consistency, and lack of consistency does not disprove causality.',
      rubric: [
        'Explains all 6 guidelines: Experimental evidence, Temporality, Strength, Dose-response, Biologic plausibility, Consistency',
        'Identifies Temporality as the only strictly necessary criterion (and notes reverse causality)',
        'Provides concrete examples for each guideline (e.g., Finnish trial, smoking/passive smoking, birth weight/alcohol/Framingham, John Snow)',
        'Notes key caveats (weak RR high PAF; confounded dose-response; Snow/plausibility limit; shared bias/publication bias in consistency)'
      ],
      slide: 'Slides 15–20, 40'
    },
    {
      id: 'w12-sa8',
      question: '[Ch. 10 Homework] Explain the seven reasons why truly causal associations may NOT appear consistent across epidemiologic studies, giving an example for each.',
      modelAnswer: '1. Differences in specific circumstances of exposure (duration/intensity): Earlier studies of estrogen replacement therapy and breast cancer failed to capture duration accurately.\n2. Differences in timing relative to latency/incubation period (Fig. 10-8): Studies conducted before minimum latency passes cannot detect the effect (e.g., WHI trial saw no estrogen+progestin–breast cancer link in the first 3 years).\n3. Differences in design and analytic strategies: Confounders adjusted, accuracy of definitions, study power, follow-up length, or coarse categories (e.g., binary smoking "yes/no" hiding intensity differences).\n4. Differences in distribution of a component cause / effect modifier (Fig. 10-9, "drowning of susceptibles"): Varying prevalence of an effect modifier changes the pooled main-effect RR (e.g., smoking→cirrhosis in HBV carriers has RR=9.0 in drinkers vs. 1.9 in nondrinkers; education→hs-cTnT seen in Black but not White participants).\n5. Differences in stage of natural history of disease (Figs. 10-10/11): Risk factors act differently across disease stages (e.g., Seven Countries Study: smoking strongly linked to CHD in Northern Europe [late plaques] but barely in former Yugoslavia [early lesions]; WHI older women vs. younger observational hormone-therapy users).\n6. Differences in intervention effectiveness (context-specific): Real-world field effectiveness varies with compliance/logistics (e.g., Montreal needle exchange program showed paradoxical negative effectiveness for HIV due to high-risk selection and inadequate needle supply).\n7. Differences in variability of the risk factor (Fig. 10-12): Narrow within-population exposure range hides causal effects (salt intake & hypertension inconsistent in individual single-country studies, but strongly correlated across countries in ecological studies).',
      rubric: [
        '1. Exposure circumstances (duration/level — e.g., estrogen therapy duration)',
        '2. Latency/incubation period timing (e.g., WHI first 3 yrs, atomic bomb leukemia)',
        '3. Design & analytic strategies (confounders, definitions, power, follow-up, broad yes/no categories)',
        '4. Component cause / effect modifier distribution ("drowning of susceptibles" — e.g., HBV+alcohol+smoking or gene Z)',
        '5. Stage of natural history (e.g., Seven Countries Northern Europe vs. Yugoslavia; WHI vs. observational HRT)',
        '6. Intervention effectiveness / context specificity (e.g., Montreal needle exchange program or vaccine cold chain)',
        '7. Within-population risk-factor variability (e.g., salt intake & BP individual vs. ecological cross-country)'
      ],
      slide: 'Slides 21, 40 & Ch. 10 §10.2.4'
    }
  ],
  calculations: [
    {
      id: 'w12-calc1',
      title: 'Two-Stage Screening Program Net Sensitivity & Specificity (Slide 13)',
      prompt: 'A two-stage public health screening program has Stage 1 Sensitivity = $0.54$, Specificity = $0.53$, and Stage 2 Sensitivity = $0.93$, Specificity = $0.99$. Using the sequential program formulas from Slide 13, calculate the program’s Net Specificity (as a decimal rounded to 3 decimal places).',
      unit: 'proportion',
      expectedNumeric: 0.995,
      tolerance: 0.002,
      steps: [
        'Program Net Sensitivity $= 0.54 \\times 0.93 = 0.502 \\approx 0.50$ ($75/150$).',
        'Program Net Specificity $= 1 - (1 - 0.53) \\times (1 - 0.99) = 1 - (0.47 \\times 0.01) = 1 - 0.0047 = \\mathbf{0.995}$ (matches $(46{,}930 + 52{,}391)/99{,}850 = 0.995$).'
      ],
      slide: 'Slide 13'
    },
    {
      id: 'w12-calc2',
      title: 'Decision Tree Calculation (Exercise 10-7, Slide 27)',
      prompt: 'From Exercise 10-7: Intervention A has Compliance Yes=0.95 (High SES 0.20 → mortality 0.10; Low SES 0.80 → mortality 0.20) and No=0.05 (High SES 0.10 → mortality 0.40; Low SES 0.90 → mortality 0.60). Intervention B has Compliance Yes=0.50 (High SES 0.20 → 0.05; Low SES 0.80 → 0.10) and No=0.50 (High SES 0.10 → 0.40; Low SES 0.90 → 0.60). Calculate the overall mortality of Intervention A (%). Round to 2 decimal places.',
      unit: '%',
      expectedNumeric: 20.0,
      tolerance: 0.2,
      steps: [
        'Compute joint branch mortalities for Intervention A:',
        'Yes & High SES: $0.95 \\times 0.20 \\times 0.10 = 0.0190$',
        'Yes & Low SES: $0.95 \\times 0.80 \\times 0.20 = 0.1520$',
        'No & High SES: $0.05 \\times 0.10 \\times 0.40 = 0.0020$',
        'No & Low SES: $0.05 \\times 0.90 \\times 0.60 = 0.0270$',
        'Total Mortality A $= 0.0190 + 0.1520 + 0.0020 + 0.0270 = 0.2000 = \\mathbf{20.00\\%}$.',
        '<em>(Nodes: 1 decision node; 6 chance nodes [2 compliance + 4 SES]. For B: $0.50(0.20\\times 0.05 + 0.80\\times 0.10) + 0.50(0.10\\times 0.40 + 0.90\\times 0.60) = 0.045 + 0.290 = 33.50\\%$. Effectiveness of A vs. B = $(33.50 - 20.00)/33.50 \\times 100 = 40.3\\%$.)</em>'
      ],
      slide: 'Slide 27'
    },
    {
      id: 'w12-calc3',
      title: 'Decision Tree Sensitivity Analysis (Exercise 10-8, Slide 28)',
      prompt: 'Using Exhibit 10-3 (Slide 25): Intervention A overall mortality is $28.30\\%$. For Intervention B, High SES = 0.10 and Low SES = 0.90; among compliers mortality is 0.05 (High SES) and 0.10 (Low SES); among non-compliers mortality is 0.50 (both High and Low SES). Perform a sensitivity analysis assuming compliance with B increases from 30% to 50%. What is the new overall mortality of Intervention B (%)? Round to 2 decimal places.',
      unit: '%',
      expectedNumeric: 29.75,
      tolerance: 0.1,
      steps: [
        'Compliers (50%): High SES $= 0.50 \\times 0.10 \\times 0.05 = 0.0025$; Low SES $= 0.50 \\times 0.90 \\times 0.10 = 0.0450$ (subtotal $= 0.0475$).',
        'Non-compliers (50%): High SES $= 0.50 \\times 0.10 \\times 0.50 = 0.0250$; Low SES $= 0.50 \\times 0.90 \\times 0.50 = 0.2250$ (subtotal $= 0.2500$).',
        'New Total Mortality B $= 0.0475 + 0.2500 = 0.2975 = \\mathbf{29.75\\%}$ (down sharply from 37.85%!).',
        'New Effectiveness of A vs. B $= [(29.75 - 28.30) / 29.75] \\times 100 = 4.9\\%$ (advantage of A shrinks from 25.2% to just 4.9% once B’s compliance reaches 50%!).'
      ],
      slide: 'Slides 25, 28'
    },
    {
      id: 'w12-calc4',
      title: 'Drug Acceptance Effectiveness (Slide 26)',
      prompt: 'In Slide 26, disease incidence is $10.4\\%$ when the drug is NOT accepted and $6.9\\%$ when the drug IS accepted. Calculate the effectiveness (%) associated with drug acceptance. Round to 1 decimal place.',
      unit: '%',
      expectedNumeric: 33.7,
      tolerance: 0.2,
      steps: [
        'Use the comparative effectiveness formula: $\\frac{\\text{Incidence}(\\text{No}) - \\text{Incidence}(\\text{Yes})}{\\text{Incidence}(\\text{No})} \\times 100$.',
        '$[(10.4 - 6.9) / 10.4] \\times 100 = (3.5 / 10.4) \\times 100 = \\mathbf{33.7\\%}$.'
      ],
      slide: 'Slide 26'
    }
  ]
};
