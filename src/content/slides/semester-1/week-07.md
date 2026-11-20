---
week: 7
title: Exploratory data analysis
---

# Chapter 9: Exploratory data analysis

A structured conversation with a dataset.

---

## Five questions, in order

1. **What do I have?** Shape, types, nulls, duplicates.
2. **What does each variable look like?** Distributions, outliers, skew.
3. **How do variables relate?** Correlations, conditional distributions.
4. **How do they relate to the target?** The most useful for modelling.
5. **What surprised me?** Asked last, once there's context to recognise a surprise.

There's no fixed script. The data decides the next step.

---

## Univariate: one variable at a time

- **Central tendency:** mean and median. If they differ, it's skewed.
- **Spread:** standard deviation and IQR. Near zero means near constant.
- **Shape:** bell, skewed, bimodal or uniform.
- **Outliers:** errors, or rare informative cases.

For categories: frequencies, cardinality and rare levels.

---

## Bivariate: pick the chart by type

| Variables | Chart | Summary |
|---|---|---|
| Numeric vs numeric | Scatter | Pearson or Spearman |
| Numeric vs category | Box or violin | Group means |
| Category vs category | Cross-tab, stacked bars | Proportions |

Always plot every variable against the target.

---

## Multivariate

- **Pairplot:** every pair of numeric variables at once, coloured by a category.
- **Correlation heatmap:** all pairwise correlations at a glance.
- Holding one variable fixed can reveal effects the marginal view hides.

---

## Same statistics, different data

Four datasets built to share:

- mean $x \approx 11.07$, mean $y \approx 9.69$
- standard deviations 5.35 and 3.70
- correlation $r \approx 0.73$

Plotted, they look nothing alike. That's Anscombe's point, rebuilt from scratch. **Always visualise.**

Note: Show the figure from the chapter here if presenting live. A summary table would report the same four numbers for every dataset.

---

## Four datasets, one set of statistics

![Four scatter plots, labelled A to D. Each has the same fitted straight line, rising from about 4 to about 20. A, linear: the points scatter loosely around the line. B, curved: the points rise, then bend back down in an arch the line can't follow. C, linear plus outlier: the points sit almost exactly on a line, except one point far above it. D, high-leverage point: all points but one sit in a vertical column at x of about 10. A single point far to the right, near x of 30, sets the slope on its own.](/books/classical-data-science/images/ch09/matched-stats-quartet.png)

Same means, variances, correlation and fitted line. Only the plot shows the difference.

Note: Chapter 9. Cover the plots and show only the summary table first. Ask which dataset suits a linear model.

---

## How much EDA is enough?

Enough to answer:

- Are there quality problems to clean?
- Which features look promising?
- Are there feature engineering opportunities?
- Does the target behave as expected?

Going further risks **data snooping**: tuning your choices to data the model should never see. Split before deep EDA.

---

## The output is a list, not a chart

The most valuable result of EDA is a written list of:

- hypotheses
- surprises
- leads to follow up
- modelling decisions the data suggests

---

## Worked example: Titanic, inspection

891 passengers.

- `age` missing for **19.9%**. Needs imputing.
- `deck` missing for **77.2%**. Close to unusable raw.
- `embarked` missing in 2 rows. Safe to drop.
- Only **38.4%** survived. Moderate imbalance, so accuracy alone misleads.

---

## Worked example: Titanic, signals

- `fare` is heavily right-skewed (skewness 4.79). A log transform is coming in Chapter 14.
- Women survived at **74.2%**, men at **18.9%**. The strongest single predictor.
- Survival by class: **63.0%**, **47.3%**, **24.2%**.
- `age` correlates with survival at only −0.08.

---

## Worked example: the hidden effect

- Age looks weak on its own.
- Split age by class and survival, and a "children first" effect appears in first and second class.
- It's invisible in the marginal correlation.

That's what multivariate analysis is for.

---

## Worked example: the write-up

The notebook ends with five points, not a chart. Among them:

- Target imbalance needs imbalance-aware metrics.
- Sex is the strongest predictor.
- Class interacts with sex. They don't act independently.

---

## Mental model

> EDA is journalism for datasets.

- Gather evidence. Follow leads. Be surprised.
- Then write it up so someone can make a decision.
- That someone is often future you, building the model.

---

## Check yourself

1. Mean income is far above the median. What does that tell you, and what would you plot?
2. Why split before doing detailed EDA?
3. Two variables have correlation 0. Can they still be related?
4. What should an EDA session produce?

Note: Answers: right skew, plot a histogram, maybe on a log scale; to avoid data snooping on the test set; yes, non-linearly; a written list of findings, hypotheses and decisions.
