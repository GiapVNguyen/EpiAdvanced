// Week 6: Interaction (Source: Interaction2.pdf)
export const week6 = {
  id: 'week6',
  weekLabel: 'Week 6',
  shortTitle: 'Interaction',
  title: 'Interaction (Effect Modification)',
  lecturer: 'Yoon-Jung Choi',
  date: 'October 26, 2026',
  pdfUrl: '/pdfs/week6.pdf',
  pdfName: 'Interaction2.pdf',
  accent: '#0f766e',
  overview:
    'Interaction (effect modification) occurs when the effect of an exposure (A) on an outcome (D) differs across levels of a third variable (Z, the effect modifier), or equivalently when the observed joint effect of A and Z departs from the expected joint effect under an additive or multiplicative model.',
  learningObjectives: [
    'Define interaction using both the homogeneity-of-effects and observed-vs-expected joint-effects frameworks.',
    'Distinguish additive interaction (based on attributable risk / absolute risk difference) from multiplicative interaction (based on relative risk / odds ratio).',
    'Assess interaction in cohort studies and identify what can and cannot be evaluated in case-control studies.',
    'Compute and interpret RERI (Relative Excess Risk due to Interaction) and RRR / ROR (Ratio of Relative Risks / Odds Ratios).',
    'Explain why additive interaction is critical for public health practice and high-risk subgroup targeting even when multiplicative interaction is absent.'
  ],
  sections: [
    {
      heading: '1. Two Equivalent Definitions of Interaction',
      bullets: [
        '<strong>Homogeneity / Heterogeneity of Effects:</strong> If the effect of exposure A on outcome Y is not constant across strata of a third variable Z (e.g., sex, genotype such as <em>APOE</em> ε4), then Z is an <strong>effect modifier</strong> and interaction is present. Non-modifiable factors (sex, genes) are classically treated as effect modifiers.',
        '<strong>Observed vs. Expected Joint Effects:</strong> If the observed joint effect of A and Z (e.g., diabetes + hypertension) differs from the expected joint effect calculated from their independent effects alone, interaction is present.',
        '<strong>Why evaluate interaction?</strong> (1) Identify subgroups who respond more effectively or suffer greater harm from a drug/intervention; (2) Provide mechanistic insight into causal pathways (e.g., two factors acting together to produce disease).'
      ]
    },
    {
      heading: '2. Additive vs. Multiplicative Models',
      table: {
        caption: 'Comparison of Additive and Multiplicative Interaction Models',
        headers: ['Feature', 'Additive Model', 'Multiplicative Model'],
        rows: [
          ['Effect measure (Homogeneity strategy)', 'Attributable Risk (Absolute Risk Difference): $AR = I_{A+} - I_{A-}$', 'Relative Risk (or OR): $RR = I_{A+} / I_{A-}$'],
          ['No interaction (Homogeneity)', '$AR_{Z+} = AR_{Z-}$ (equal absolute differences)', '$RR_{Z+} = RR_{Z-}$ (equal relative risks)'],
          ['Expected Joint Incidence ($I_{A+Z+}$)', '$I_{A-Z-} + (I_{A+Z-} - I_{A-Z-}) + (I_{A-Z+} - I_{A-Z-})$', '$I_{A-Z-} \\times RR_{A+Z-} \\times RR_{A-Z+}$'],
          ['Expected Joint RR / OR ($RR_{11}$)', '$RR_{10} + RR_{01} - 1$ (or $OR_{10} + OR_{01} - 1$)', '$RR_{10} \\times RR_{01}$ (or $OR_{10} \\times OR_{01}$)'],
          ['Quantitative extent index', '$RERI = RR_{11} - RR_{10} - RR_{01} + 1$ ($>0$ super-additive)', '$RRR = \\frac{RR_{11}}{RR_{10} \\times RR_{01}} = \\frac{p_{11} p_{00}}{p_{10} p_{01}}$ ($>1$ positive, $<1$ negative)'],
          ['Primary relevance', 'Public health impact, preventive targeting of high-risk groups', 'Statistical modeling (logistic/Cox regression default scale)']
        ]
      }
    },
    {
      heading: '3. Cohort vs. Case-Control Studies',
      bullets: [
        '<strong>Cohort Studies:</strong> Direct incidence rates/risks are available, so both additive and multiplicative interaction can be evaluated via either the homogeneity strategy or observed-vs-expected joint effects.',
        '<strong>Case-Control Studies (Homogeneity Strategy):</strong> Absolute measures of disease risk are usually unavailable, so you <strong>cannot</strong> assess additive interaction via homogeneity of stratum-specific attributable risks; only <strong>multiplicative interaction</strong> can be checked via homogeneity of stratum-specific ORs.',
        '<strong>Case-Control Studies (Joint Effects Strategy):</strong> You <strong>can</strong> evaluate <strong>both</strong> additive and multiplicative interaction using odds ratios with a single common reference group ($A^-Z^-$, $OR_{00}=1$): Expected Additive $OR_{11} = OR_{10} + OR_{01} - 1$; Expected Multiplicative $OR_{11} = OR_{10} \\times OR_{01}$.'
      ]
    },
    {
      heading: '4. Public Health Relevance & Key Exam Traps',
      bullets: [
        '<strong>No strict "correct" model:</strong> Choosing additive vs. multiplicative is pragmatic, depending on statistical modeling vs. public health/clinical application.',
        '<strong>Public health priority = Additive interaction:</strong> Positive additive interaction matters for public health even when multiplicative interaction is absent or even <em>negative</em>! Example from lecture: Smoking × Family History has homogeneous RRs (no multiplicative interaction), yet AR is 20/100 in Family History(+) vs. 5/100 in Family History(−), identifying Family History(+) as the priority group for preventive action.',
        '<strong>VanderWeele & Knol (2014) example:</strong> Non-smokers $p_{00}=0.0011, p_{01}=0.0067$; Smokers $p_{10}=0.0095, p_{11}=0.0450$. Here additive excess $p_{11}-p_{10}-p_{01}+p_{00} = 0.0299 > 0$ (<strong>super-additive</strong>), while $RR_{\\text{smk}}=4.74 < RR_{\\text{non-smk}}=6.09$ and $p_{11}/\\text{Expected}_{\\text{mult}} = 0.0450/0.0579 = 0.78 < 1$ (<strong>negative multiplicative</strong>).',
        '<strong>Interaction vs. Confounding:</strong> Never adjust away an effect modifier! Report stratum-specific estimates instead.'
      ]
    }
  ],
  formulas: [
    {
      name: 'Expected Joint Incidence (Additive)',
      latex: 'I_{\\text{exp}}(A^+Z^+) = I_{00} + (I_{10} - I_{00}) + (I_{01} - I_{00}) = I_{10} + I_{01} - I_{00}',
      note: 'Observed > Expected indicates positive (super-additive) interaction.'
    },
    {
      name: 'Expected Joint RR / OR (Additive)',
      latex: 'RR_{\\text{exp}}(11) = RR_{10} + RR_{01} - 1 \\quad\\text{(or } OR_{10} + OR_{01} - 1\\text{)}',
      note: 'Allows assessing additive interaction in case-control studies via a common reference cell.'
    },
    {
      name: 'Expected Joint RR / OR (Multiplicative)',
      latex: 'RR_{\\text{exp}}(11) = RR_{10} \\times RR_{01}',
      note: 'No multiplicative interaction when observed joint RR equals the product of individual RRs.'
    },
    {
      name: 'Relative Excess Risk due to Interaction (RERI)',
      latex: 'RERI = \\frac{p_{11} - p_{10} - p_{01} + p_{00}}{p_{00}} = RR_{11} - RR_{10} - RR_{01} + 1',
      note: 'RERI = 0: no additive interaction; RERI > 0: super-additive (synergism); RERI < 0: sub-additive.'
    },
    {
      name: 'Ratio of Relative Risks (RRR / ROR)',
      latex: 'RRR = \\frac{RR_{11}}{RR_{10} \\times RR_{01}} = \\frac{p_{11} \\cdot p_{00}}{p_{10} \\cdot p_{01}}',
      note: 'RRR = 1: no multiplicative interaction; RRR > 1: positive multiplicative; RRR < 1: negative multiplicative.'
    }
  ],
  flashcards: [
    {
      id: 'w6-fc1',
      front: 'What is interaction (effect modification) in epidemiology?',
      back: 'A phenomenon in which the effect of an exposure (A) on an outcome (Y) varies across levels of another variable (Z, the effect modifier), or equivalently when the observed joint effect of A and Z differs from the expected joint effect based on their independent effects.',
      slide: 'Slide 2'
    },
    {
      id: 'w6-fc2',
      front: 'What are the two main reasons epidemiologists evaluate interaction?',
      back: '1. To identify subgroups of people who respond more sensitively/effectively to a drug or to whom it may be harmful.\n2. To gain insight into biological mechanisms of action (e.g., two factors acting jointly to cause disease).',
      slide: 'Slide 3'
    },
    {
      id: 'w6-fc3',
      front: 'What are the two strategies to evaluate interaction?',
      back: '1. Assessment of Homogeneity of Effects across strata of Z.\n2. Comparison of Observed vs. Expected Joint Effects (using a common unexposed reference group A−Z−).',
      slide: 'Slides 4–17'
    },
    {
      id: 'w6-fc4',
      front: 'How do you check for additive interaction using the homogeneity strategy?',
      back: 'Calculate the Attributable Risk (absolute difference: $I_{A+} - I_{A-}$) separately when Z is absent and when Z is present. If the attributable risks differ across strata of Z, additive interaction is present.',
      slide: 'Slides 6–8, 12'
    },
    {
      id: 'w6-fc5',
      front: 'How do you check for multiplicative interaction using the homogeneity strategy?',
      back: 'Calculate the Relative Risk ($I_{A+} / I_{A-}$) or Odds Ratio separately when Z is absent and when Z is present. If the RRs (or ORs) differ across strata of Z, multiplicative interaction is present.',
      slide: 'Slides 9–12'
    },
    {
      id: 'w6-fc6',
      front: 'What is the formula for Expected Joint Incidence under an additive model?',
      back: '$I_{\\text{exp}}(A^+Z^+) = I_{A^-Z^-} + (I_{A^+Z^-} - I_{A^-Z^-}) + (I_{A^-Z^+} - I_{A^-Z^-}) = I_{A^+Z^-} + I_{A^-Z^+} - I_{A^-Z^-}$.',
      slide: 'Slides 14–15'
    },
    {
      id: 'w6-fc7',
      front: 'What is the formula for Expected Joint RR under a multiplicative model?',
      back: '$RR_{\\text{exp}}(A^+Z^+) = RR(A^+Z^-) \\times RR(A^-Z^+)$. If observed $RR(A^+Z^+) \\neq RR_{\\text{exp}}(A^+Z^+)$, multiplicative interaction is present.',
      slide: 'Slides 16–17'
    },
    {
      id: 'w6-fc8',
      front: 'Why can you NOT assess additive interaction in a case-control study via the homogeneity-of-effects strategy?',
      back: 'Because absolute measures of disease risk (incidence rates / attributable risks) are generally not available in case-control studies, so stratum-specific absolute risk differences cannot be computed.',
      slide: 'Slide 23'
    },
    {
      id: 'w6-fc9',
      front: 'How CAN you assess additive interaction in a case-control study?',
      back: 'By using the Observed vs. Expected Joint Effects strategy with a single common reference cell ($A^-Z^-$, $OR_{00}=1$). Expected joint OR under an additive model is $OR_{10} + OR_{01} - 1$.',
      slide: 'Slides 23, 25–27'
    },
    {
      id: 'w6-fc10',
      front: 'Why is additive interaction particularly important for public health practice?',
      back: 'Because additive interaction captures absolute excess cases (attributable risk difference), helping identify high-risk subgroups where preventive interventions will prevent the greatest absolute number of disease cases—even when multiplicative interaction is absent or negative.',
      slide: 'Slides 28–29'
    },
    {
      id: 'w6-fc11',
      front: 'Can positive additive interaction occur simultaneously with negative multiplicative interaction?',
      back: 'Yes! When baseline risk in the Z+ stratum is substantially elevated, the absolute risk difference (AR) can be much larger in Z+ (super-additive) even while the relative risk (RR) is smaller in Z+ than in Z− (negative multiplicative).',
      slide: 'Slides 29, 35–36'
    },
    {
      id: 'w6-fc12',
      front: 'Define RERI and give its formula and interpretation.',
      back: 'RERI = Relative Excess Risk due to Interaction.\n$RERI = RR_{11} - RR_{10} - RR_{01} + 1 = \\frac{p_{11} - p_{10} - p_{01} + p_{00}}{p_{00}}$.\n$RERI > 0$: positive (super-additive) interaction; $RERI = 0$: no additive interaction; $RERI < 0$: negative (sub-additive) interaction.',
      slide: 'Slide 36'
    },
    {
      id: 'w6-fc13',
      front: 'Define RRR (or ROR in case-control studies) and give its formula and interpretation.',
      back: 'RRR = Ratio of Relative Risks (ROR = Ratio of Odds Ratios).\n$RRR = \\frac{RR_{11}}{RR_{10} \\times RR_{01}} = \\frac{p_{11} \\cdot p_{00}}{p_{10} \\cdot p_{01}}$.\n$RRR > 1$: positive multiplicative interaction; $RRR = 1$: no multiplicative interaction; $RRR < 1$: negative multiplicative interaction.',
      slide: 'Slide 37'
    },
    {
      id: 'w6-fc14',
      front: 'Which type of variable is typically regarded as an effect modifier in epidemiology?',
      back: 'Usually a non-modifiable characteristic such as sex/gender or genetic profile (e.g., gender modifying diabetes→CHD risk; APOE ε4 allele modifying frequent drinking→dementia risk).',
      slide: 'Slide 5'
    }
  ],
  mcqs: [
    {
      id: 'w6-mcq1',
      question: 'In a cohort study, incidence rates per 1,000 are: $I_{A-Z-}=10$, $I_{A+Z-}=20$, $I_{A-Z+}=30$, $I_{A+Z+}=40$. Which statement is correct?',
      options: [
        'There is no additive interaction, because the attributable risk of A is 10/1,000 in both strata of Z.',
        'There is positive additive interaction, because incidence increases from 20 to 40 when Z is present.',
        'There is no multiplicative interaction, because the RR is 2.0 in both strata of Z.',
        'Both additive and multiplicative interaction are absent.'
      ],
      answer: 0,
      explanation: 'When Z is absent, $AR = 20 - 10 = 10/1,000$ ($RR = 2.0$). When Z is present, $AR = 40 - 30 = 10/1,000$ ($RR = 40/30 = 1.33$). Thus AR is homogeneous (no additive interaction), whereas RR differs (negative multiplicative interaction).',
      slide: 'Slide 7'
    },
    {
      id: 'w6-mcq2',
      question: 'In a case-control study with common reference $A^-Z^-$ ($OR = 1.0$), $OR(A^+Z^-) = 1.45$, $OR(A^-Z^+) = 5.81$, and observed $OR(A^+Z^+) = 21.1$. What are the expected joint ORs under additive and multiplicative models?',
      options: [
        'Additive = 7.26; Multiplicative = 8.42',
        'Additive = 6.26; Multiplicative = 8.42',
        'Additive = 6.26; Multiplicative = 7.26',
        'Additive = 8.42; Multiplicative = 6.26'
      ],
      answer: 1,
      explanation: 'Additive expected $OR_{11} = OR_{10} + OR_{01} - 1 = 1.45 + 5.81 - 1 = 6.26$. Multiplicative expected $OR_{11} = OR_{10} \\times OR_{01} = 1.45 \\times 5.81 = 8.42$. Since observed $OR = 21.1$ exceeds both, both additive and multiplicative positive interaction are present.',
      slide: 'Slide 27'
    },
    {
      id: 'w6-mcq3',
      question: 'Which interaction assessment is NOT directly possible in a standard case-control study?',
      options: [
        'Assessing multiplicative interaction via homogeneity of stratum-specific ORs',
        'Assessing multiplicative interaction via observed vs. expected joint ORs',
        'Assessing additive interaction via observed vs. expected joint ORs ($OR_{10} + OR_{01} - 1$)',
        'Assessing additive interaction via homogeneity of stratum-specific attributable risks (absolute risk differences)'
      ],
      answer: 3,
      explanation: 'Absolute disease risks/incidences are generally unavailable in case-control studies, making stratum-specific attributable risk comparisons impossible. However, additive interaction CAN still be assessed using joint ORs with a single reference cell.',
      slide: 'Slides 23–27'
    },
    {
      id: 'w6-mcq4',
      question: 'In the Eastern Finland prospective study cited in the lecture, how did APOE ε4 modify the relationship between frequent alcohol drinking and dementia?',
      options: [
        'A strong positive association was present only among carriers of the APOE ε4 allele.',
        'Frequent drinking protected APOE ε4 carriers against dementia.',
        'APOE ε4 confounded the association so it disappeared after adjustment.',
        'The relative risk was identical in carriers and non-carriers.'
      ],
      answer: 0,
      explanation: 'APOE ε4 acted as a non-modifiable genetic effect modifier: a strong positive association between frequent drinking and dementia was observed only among carriers of the ε4 allele.',
      slide: 'Slide 5'
    },
    {
      id: 'w6-mcq5',
      question: 'From the perspective of translating epidemiologic findings into public health prevention and targeting high-risk groups, which interaction scale is most relevant?',
      options: [
        'Multiplicative interaction only, because logistic regression is standard',
        'Additive interaction, even if multiplicative interaction is absent or negative',
        'Neither scale; only p-values matter for public health targeting',
        'Multiplicative interaction whenever the baseline risk is low'
      ],
      answer: 1,
      explanation: 'Additive interaction reflects absolute excess cases prevented by intervening in a subgroup. Even when RRs are homogeneous (no multiplicative interaction), a much larger attributable risk in one stratum (e.g., family history positive) identifies that group as the priority for preventive action.',
      slide: 'Slides 28–29'
    },
    {
      id: 'w6-mcq6',
      question: 'Using the stenting mortality example (Men: DM− 4.1, DM+ 6.1; Women: DM− 3.4, DM+ 10.3 per 100), what is the expected joint Attributable Risk (with Men DM− as reference) under an additive model?',
      options: [
        '1.3 per 100',
        '6.2 per 100',
        '8.9 per 100',
        '2.7 per 100'
      ],
      answer: 0,
      explanation: 'Expected joint AR = $(3.4 - 4.1) + (6.1 - 4.1) = -0.7 + 2.0 = 1.3$ per 100, compared with the observed joint AR of $10.3 - 4.1 = 6.2$ per 100 (strong positive additive interaction).',
      slide: 'Slide 20'
    },
    {
      id: 'w6-mcq7',
      question: 'Which formula correctly represents the Relative Excess Risk due to Interaction (RERI)?',
      options: [
        '$RR_{11} - RR_{10} - RR_{01} + 1$',
        '$RR_{11} / (RR_{10} \\times RR_{01})$',
        '$RR_{11} - (RR_{10} \\times RR_{01})$',
        '$(p_{11} - p_{00}) / p_{00}$'
      ],
      answer: 0,
      explanation: 'Dividing the additive excess risk $(p_{11} - p_{10} - p_{01} + p_{00})$ by baseline risk $p_{00}$ yields $RERI = RR_{11} - RR_{10} - RR_{01} + 1$.',
      slide: 'Slide 36'
    },
    {
      id: 'w6-mcq8',
      question: 'In a study with risks $p_{00}=0.0011$, $p_{01}=0.0067$, $p_{10}=0.0095$, $p_{11}=0.0450$, the ratio $p_{11} / \\text{Expected}_{\\text{mult}}$ equals $0.0450 / 0.0579 = 0.78$. What does this indicate?',
      options: [
        'Positive multiplicative interaction',
        'Negative multiplicative interaction',
        'No additive interaction',
        'Sub-additive interaction'
      ],
      answer: 1,
      explanation: 'Because $RRR = p_{11}/\\text{Expected}_{\\text{mult}} = 0.78 < 1$, there is negative multiplicative interaction (even though $p_{11} - p_{10} - p_{01} + p_{00} = 0.0299 > 0$ shows super-additive interaction).',
      slide: 'Slides 35–37'
    },
    {
      id: 'w6-mcq9',
      question: 'Under the homogeneity-of-effects strategy, if the incidence rate is 20/1,000 ($A^+Z^-$), 10/1,000 ($A^-Z^-$), 50/1,000 ($A^+Z^+$), and 25/1,000 ($A^-Z^+$), what is the conclusion?',
      options: [
        'No multiplicative interaction ($RR = 2$ in both strata), but positive additive interaction ($AR = 10$ vs. $25$ per 1,000).',
        'No additive interaction, but positive multiplicative interaction.',
        'Both additive and multiplicative interaction are present.',
        'Neither additive nor multiplicative interaction is present.'
      ],
      answer: 0,
      explanation: 'When Z−: $RR = 20/10 = 2$, $AR = 10/1,000$. When Z+: $RR = 50/25 = 2$, $AR = 25/1,000$. Thus RRs are homogeneous (no multiplicative interaction), while ARs are heterogeneous (positive additive interaction).',
      slide: 'Slide 10'
    },
    {
      id: 'w6-mcq10',
      question: 'Which expression is algebraically equivalent to the Ratio of Relative Risks (RRR) for measuring multiplicative interaction?',
      options: [
        '$\\frac{p_{11} \\cdot p_{00}}{p_{10} \\cdot p_{01}}$',
        '$\\frac{p_{11} + p_{00}}{p_{10} + p_{01}}$',
        '$\\frac{p_{11} - p_{10} - p_{01} + p_{00}}{p_{00}}$',
        '$\\frac{p_{11} - p_{00}}{p_{10} - p_{01}}$'
      ],
      answer: 0,
      explanation: 'Since $RR_{11}=p_{11}/p_{00}$, $RR_{10}=p_{10}/p_{00}$, and $RR_{01}=p_{01}/p_{00}$, we have $RRR = \\frac{RR_{11}}{RR_{10} \\times RR_{01}} = \\frac{p_{11} \\cdot p_{00}}{p_{10} \\cdot p_{01}}$.',
      slide: 'Slide 37'
    }
  ],
  shortAnswers: [
    {
      id: 'w6-sa1',
      question: 'Define interaction (effect modification) using the two complementary frameworks taught in Week 6, and explain why evaluating interaction is important in epidemiology.',
      modelAnswer: 'Interaction (effect modification) can be defined in two equivalent ways: (1) Homogeneity/heterogeneity of effects—the effect of an exposure A on outcome Y differs across strata of a third variable Z (the effect modifier); (2) Observed vs. expected joint effects—the observed joint effect of A and Z differs from the expected joint effect calculated from the independent effects of A and Z under an additive or multiplicative model. Evaluating interaction is important to: (a) identify subgroups who respond more effectively or are more vulnerable to harm from an exposure/drug, and (b) gain insight into biological mechanisms of action.',
      rubric: [
        'States homogeneity/heterogeneity of effects across strata of an effect modifier (Z)',
        'States departure of observed joint effect from expected joint effect of A and Z',
        'Mentions subgroup identification (differential efficacy or harm)',
        'Mentions insight into causal/biological mechanisms'
      ],
      slide: 'Slides 2–3'
    },
    {
      id: 'w6-sa2',
      question: 'Compare additive interaction and multiplicative interaction in terms of effect measures, expected joint effects, and quantitative indices (RERI vs. RRR).',
      modelAnswer: 'Additive interaction assesses heterogeneity of Attributable Risks (absolute risk differences, $I_{A+} - I_{A-}$), with expected joint incidence $I_{10} + I_{01} - I_{00}$ (or expected $RR_{11} = RR_{10} + RR_{01} - 1$), quantified by $RERI = RR_{11} - RR_{10} - RR_{01} + 1$ ($RERI > 0$ = super-additive). Multiplicative interaction assesses heterogeneity of Relative Risks or Odds Ratios ($I_{A+}/I_{A-}$), with expected joint $RR_{11} = RR_{10} \\times RR_{01}$, quantified by $RRR = RR_{11} / (RR_{10} \\times RR_{01}) = (p_{11} p_{00}) / (p_{10} p_{01})$ ($RRR > 1$ = positive, $RRR < 1$ = negative).',
      rubric: [
        'Additive = Attributable Risk / absolute difference; Multiplicative = Relative Risk / OR ratio',
        'Correct expected joint formulas for both models',
        'Correct RERI formula and null value (0)',
        'Correct RRR formula and null value (1)'
      ],
      slide: 'Slides 6–17, 36–37'
    },
    {
      id: 'w6-sa3',
      question: 'Explain the limitations and possibilities of evaluating additive and multiplicative interaction in case-control studies.',
      modelAnswer: 'In case-control studies, absolute measures of disease incidence are generally unavailable, so attributable risks cannot be calculated in strata of Z; therefore, the homogeneity-of-effects strategy can only evaluate multiplicative interaction (by comparing stratum-specific ORs). However, additive interaction CAN still be evaluated in case-control studies via the observed-vs-expected joint effects strategy using a single common unexposed reference cell ($A^-Z^-$, $OR_{00}=1$), comparing observed $OR_{11}$ to expected additive $OR_{10} + OR_{01} - 1$ (and multiplicative expected $OR_{10} \\times OR_{01}$).',
      rubric: [
        'Explains lack of absolute risk/incidence prevents homogeneity-of-AR assessment',
        'Notes homogeneity strategy in case-control only evaluates multiplicative interaction via ORs',
        'Explains that joint-effects strategy with common reference allows testing BOTH additive ($OR_{10}+OR_{01}-1$) and multiplicative ($OR_{10} \\times OR_{01}$) interaction'
      ],
      slide: 'Slides 23–27'
    },
    {
      id: 'w6-sa4',
      question: 'Why does the lecture emphasize that additive interaction is important for public health policy even if multiplicative interaction is absent (or negative)? Illustrate with an example.',
      modelAnswer: 'Public health interventions aim to maximize the absolute number of disease cases prevented. Additive interaction measures excess absolute risk when two factors co-occur. Even when relative risks are identical across strata (no multiplicative interaction)—as in the lecture example of smoking and family history—the attributable risk of smoking is 20/100 among those with a positive family history versus only 5/100 among those without. Therefore, targeting preventive action at the family history(+) subgroup yields a fourfold larger absolute reduction in cases.',
      rubric: [
        'Links additive interaction to absolute risk / number of cases prevented',
        'Explains that homogeneous RRs (no multiplicative interaction) can still have heterogeneous ARs',
        'Notes that positive additive interaction can coexist with negative multiplicative interaction',
        'Cites high-risk subgroup targeting (e.g., smoking × family history: AR 20/100 vs 5/100)'
      ],
      slide: 'Slides 28–29'
    },
    {
      id: 'w6-sa5',
      question: 'Show algebraically how RERI is derived from the excess joint risk $p_{11} - p_{10} - p_{01} + p_{00}$ and interpret $RERI > 0$, $RERI = 0$, and $RERI < 0$.',
      modelAnswer: 'The excess joint risk beyond the sum of independent effects is $(p_{11} - p_{00}) - [(p_{10} - p_{00}) + (p_{01} - p_{00})] = p_{11} - p_{10} - p_{01} + p_{00}$. Dividing every term by the baseline unexposed risk $p_{00}$ converts risks into relative risks: $\\frac{p_{11}}{p_{00}} - \\frac{p_{10}}{p_{00}} - \\frac{p_{01}}{p_{00}} + \\frac{p_{00}}{p_{00}} = RR_{11} - RR_{10} - RR_{01} + 1 = RERI$. $RERI > 0$ indicates positive (super-additive) interaction, $RERI = 0$ indicates exact additivity (no additive interaction), and $RERI < 0$ indicates negative (sub-additive) interaction.',
      rubric: [
        'Starts from $(p_{11}-p_{00}) - [(p_{10}-p_{00}) + (p_{01}-p_{00})]$',
        'Simplifies to $p_{11} - p_{10} - p_{01} + p_{00}$',
        'Divides by baseline risk $p_{00}$ to obtain $RR_{11} - RR_{10} - RR_{01} + 1$',
        'Correctly interprets $>0$, $=0$, and $<0$'
      ],
      slide: 'Slide 36'
    },
    {
      id: 'w6-sa6',
      question: 'Briefly demonstrate why the homogeneity-of-effects definition and the observed-vs-expected joint-effects definition of interaction are algebraically interchangeable.',
      modelAnswer: 'Under an additive model, homogeneity states $(I_{11} - I_{01}) = (I_{10} - I_{00})$. Rearranging gives $I_{11} = I_{10} + I_{01} - I_{00}$, which is exactly the expected joint incidence under additivity. Under a multiplicative model, homogeneity states $\\frac{I_{11}}{I_{01}} = \\frac{I_{10}}{I_{00}}$. Dividing both sides by $I_{00}$ or multiplying by $I_{01}/I_{00}$ gives $\\frac{I_{11}}{I_{00}} = \\frac{I_{10}}{I_{00}} \\times \\frac{I_{01}}{I_{00}}$, i.e., $RR_{11} = RR_{10} \\times RR_{01}$.',
      rubric: [
        'Writes additive homogeneity equation $I_{11} - I_{01} = I_{10} - I_{00}$ and rearranges to joint effect equation',
        'Writes multiplicative homogeneity equation $I_{11}/I_{01} = I_{10}/I_{00}$ and rearranges to $RR_{11} = RR_{10} \\times RR_{01}$'
      ],
      slide: 'Slide 32'
    }
  ],
  calculations: [
    {
      id: 'w6-calc1',
      title: 'Slide 33 Exercise: Expected Joint Incidence (Additive & Multiplicative)',
      prompt: 'Given a 2×2 risk table for Factor A and Factor B where incidence is: $I(A^-B^-) = 3$, $I(A^+B^-) = 7$, and $I(A^-B^+) = 8$. What is the expected incidence $I(A^+B^+)$ assuming (a) an additive model, and (b) a multiplicative model? Enter your answer for the multiplicative model (rounded to 2 decimal places).',
      unit: 'incidence units',
      expectedNumeric: 18.67,
      tolerance: 0.05,
      steps: [
        '<strong>(a) Additive model:</strong> $I_{\\text{exp}}(A^+B^+) = I_{00} + (I_{10} - I_{00}) + (I_{01} - I_{00}) = 3 + (7 - 3) + (8 - 3) = 3 + 4 + 5 = 12$. (In AR terms: $AR_{00}=0, AR_{10}=4, AR_{01}=5, AR_{11}=9$.)',
        '<strong>(b) Multiplicative model:</strong> First find individual RRs relative to $I_{00}=3$: $RR_{10} = 7/3 \\approx 2.333$, $RR_{01} = 8/3 \\approx 2.667$.',
        'Expected joint RR = $(7/3) \\times (8/3) = 56/9 \\approx 6.222$.',
        'Expected joint incidence = $I_{00} \\times RR_{\\text{exp}} = 3 \\times (56/9) = 56/3 \\approx \\mathbf{18.67}$.'
      ],
      slide: 'Slide 33'
    },
    {
      id: 'w6-calc2',
      title: 'Coronary Stenting Mortality: Homogeneity & Joint Effects',
      prompt: '1-year mortality rates per 100 patients after coronary stenting are: Men DM− = 4.1, Men DM+ = 6.1, Women DM− = 3.4, Women DM+ = 10.3. Using Men DM− as the reference, compute the Observed Joint RR ($RR_{11}$) and Expected Multiplicative Joint RR, then calculate the Ratio of Relative Risks (RRR). Enter RRR (rounded to 2 decimal places).',
      unit: 'RRR',
      expectedNumeric: 2.04,
      tolerance: 0.08,
      steps: [
        'Individual RRs vs. Men DM− (4.1): $RR_{\\text{DM+ in men}} = 6.1 / 4.1 = 1.488$; $RR_{\\text{Women DM-}} = 3.4 / 4.1 = 0.829$.',
        'Expected Multiplicative Joint $RR = 1.488 \\times 0.829 = 1.234$ (lecture approximates ~1.2).',
        'Observed Joint $RR = 10.3 / 4.1 = 2.512$ (lecture approximates ~2.5).',
        '$RRR = \\frac{RR_{11}}{RR_{10} \\times RR_{01}} = \\frac{2.512}{1.234} = \\mathbf{2.04}$ (or via strata: $RR_{\\text{women}}/RR_{\\text{men}} = (10.3/3.4)/(6.1/4.1) = 3.029/1.488 = 2.04 > 1$, indicating positive multiplicative interaction).'
      ],
      slide: 'Slides 18–20'
    },
    {
      id: 'w6-calc3',
      title: 'VanderWeele & Knol (2014): Computing RERI',
      prompt: 'Given probabilities of disease $p_{00} = 0.0011$ (non-smoker, E−), $p_{01} = 0.0067$ (non-smoker, E+), $p_{10} = 0.0095$ (smoker, E−), and $p_{11} = 0.0450$ (smoker, E+), calculate the Relative Excess Risk due to Interaction (RERI). Round to 2 decimal places.',
      unit: 'RERI',
      expectedNumeric: 27.18,
      tolerance: 0.15,
      steps: [
        'First compute the excess joint risk: $p_{11} - p_{10} - p_{01} + p_{00} = 0.0450 - 0.0095 - 0.0067 + 0.0011 = 0.0299$ (super-additive).',
        'Equivalently compute RRs: $RR_{11} = 0.0450/0.0011 = 40.91$; $RR_{10} = 0.0095/0.0011 = 8.64$; $RR_{01} = 0.0067/0.0011 = 6.09$.',
        '$RERI = \\frac{0.0299}{0.0011} = 40.91 - 8.64 - 6.09 + 1 = \\mathbf{27.18}$ ($> 0$, strong super-additive interaction).'
      ],
      slide: 'Slides 35–36'
    },
    {
      id: 'w6-calc4',
      title: 'Case-Control Joint OR Interaction (Additive & Multiplicative)',
      prompt: 'In a case-control study, $OR_{00}=1.0$, $OR_{10}=1.45$, $OR_{01}=5.81$, and $OR_{11}=21.1$. Calculate RERI (using ORs as approximations to RRs). Round to 2 decimal places.',
      unit: 'RERI',
      expectedNumeric: 14.84,
      tolerance: 0.05,
      steps: [
        'Expected additive joint OR = $OR_{10} + OR_{01} - 1 = 1.45 + 5.81 - 1 = 6.26$.',
        '$RERI = OR_{11} - OR_{10} - OR_{01} + 1 = 21.1 - 6.26 = \\mathbf{14.84}$ ($> 0$, strong positive additive interaction).',
        'For multiplicative scale: Expected $OR_{11} = 1.45 \\times 5.81 = 8.42$; $ROR = 21.1 / 8.42 = 2.51 > 1$ (positive multiplicative interaction as well).'
      ],
      slide: 'Slide 27'
    }
  ]
};
