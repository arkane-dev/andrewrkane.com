---
week: 11
title: Feature engineering and feature selection
---

# Chapter 14: Feature engineering

What information is hiding in this column that the model can't see?

---

## What a feature is

- A measurable property of an observation that a model uses to predict.
- Feature engineering makes patterns easier to learn.
- A datetime hides day of week, hour, holidays and recency.
- An address hides a city, a region, a distance.

The model can only use what you make visible.

---

## Numeric transformations

| Transform | When |
|---|---|
| `StandardScaler` | Linear and distance-based models. The default |
| `MinMaxScaler` | Bounded inputs, e.g. neural networks |
| `RobustScaler` | Real outliers present |
| Log | Right-skewed values: income, fares, counts |
| Binning, polynomials | Thresholds, curves for linear models |

Trees split on thresholds. They need no scaling.

---

## A log transform

![Two histograms of the same incomes. Left, raw income: a tall peak below 50,000 and a long right tail that reaches past 350,000. The mean line sits to the right of the median line. Right, log1p of income: a roughly symmetric bell shape between about 8.5 and 13. The mean and median lines overlap at about 10.5.](/books/classical-data-science/images/ch14/log-transform.png)

A long right tail becomes close to symmetric. Linear models fit it better.

Note: Chapter 14. Use log1p when the column can be zero.

---

## Encoding categories

| Encoding | Use for | Watch out |
|---|---|---|
| One-hot | Nominal, under ~20 values | Width explodes with cardinality |
| Ordinal | Real order: poor < fair < good | False order misleads linear models |
| Target | High cardinality | Leaks the label unless done per fold |
| Frequency | High cardinality, no target needed | Ties between equal counts |

---

## Datetimes and cycles

- Extract hour, day of week, month, weekend, holiday, days since.
- Raw hours get distance wrong: 23 and 0 are one hour apart, not 23.
- Map cycles onto a circle:

$$x_{\sin} = \sin\left(\frac{2\pi h}{24}\right) \qquad x_{\cos} = \cos\left(\frac{2\pi h}{24}\right)$$

---

## Hours on a circle

![Two plots of the 24 hours of the day. Left, raw hour: the points sit in a straight row from 0 to 23, so 23 and 0 are at opposite ends. Right, hour_cos against hour_sin: the points form a circle like a clock face, and 23 sits next to 0.](/books/classical-data-science/images/ch14/cyclical-encoding.png)

As raw numbers, 23 and 0 sit at opposite ends. As sine and cosine, they sit side by side.

Note: Chapter 14. The week 11 lab asks learners to check this, not assume it.

---

## Interactions and domain features

- **Interactions:** products and ratios. A big house in an expensive area is worth more than the two premiums added.
- **Domain features** beat generic ones. For churn, **RFM**: recency, frequency, monetary value.

The best feature engineers talk to domain experts before they write code.

---

## Leakage-safe pipelines

- Every transform that learns from data (scalers, imputers, encoders) must be fit on training folds only.
- Wrap them in a `ColumnTransformer` inside a `Pipeline`.
- Validate every new feature with cross-validation. More features means more room to overfit.

---

## Worked example: target-encoding a customer ID

4,000 orders. Encode `customer_id` two ways.

| Encoding | CV $R^2$ | Test $R^2$ |
|---|---|---|
| Leaky: mean over all data | 0.872 | 0.870 |
| Safe: fold-holdout | 0.870 | 0.867 |
| Dropped entirely | 0.870 | 0.867 |

The leak inflates scores in the predicted direction. Here the gap is small, because the ID carries little signal.

Note: Leakage's damage scales with how strongly the leaked column relates to the target. Measure the gap, don't assume its size.

---

## Mental model

> Features are the vocabulary a model uses to describe an observation.

Feature engineering is translation: from raw measurements into the numbers that carry signal.

---

# Chapter 15: Feature selection and dimensionality reduction

Generate too much, then prune.

---

## Why prune?

- Chapter 14 deliberately makes more columns than a model needs.
- Hundreds of redundant or irrelevant features don't just slow training. They give the model more noise to fit.
- Goal: the smallest feature set that keeps everything useful.
- **Select** existing features, or **extract** new compact ones.

---

## The curse of dimensionality

As features grow:

- **Distances stop meaning much.** Nearest and farthest neighbours end up almost equally far.
- **Data gets sparse.** Keeping density needs exponentially more rows.
- **Overfitting gets easier.** More dimensions, more room for noise.

KNN and k-means suffer first.

---

## Three ways to select

| Family | How | Example |
|---|---|---|
| **Filter** | Score each feature alone, keep the best | Variance threshold, correlation, mutual information |
| **Wrapper** | Search subsets with a real model | Recursive feature elimination (RFE) |
| **Embedded** | Selection happens during training | Lasso, tree importance |

---

## PCA: build new features

- Find the direction of greatest variance: the first principal component.
- Then the next, orthogonal to it. And so on.
- The components are eigenvectors of the covariance matrix:

$$\Sigma v = \lambda v$$

- Keep enough components to explain, say, 95% of the variance.

Kernel PCA handles non-linear structure. It's a different tool, not an upgrade.

---

## t-SNE and UMAP

- Non-linear, for **visualisation** in 2 or 3 dimensions.
- Preserve local neighbourhoods, so clusters show up.
- Cluster sizes and gaps between clusters can mislead.
- Don't use them as model inputs.

---

## PCA and UMAP on the same data

![Two scatter plots of three coloured clusters. Left, PCA, silhouette 0.007: one cluster sits apart at the bottom, but the other two overlap in a single cloud at the top. Right, UMAP, silhouette 0.077: the points spread into thin curved strands. Each strand is mostly one colour, but strands from all three clusters wind around each other.](/books/classical-data-science/images/ch15/pca-vs-umap-smear.png)

One noisy column dominates the variance. PCA chases it and merges two of the three clusters. UMAP recovers part of the structure, not all of it.

Note: Chapter 15. Silhouette 0.007 for PCA, 0.077 for UMAP: better, but partial. Default t-SNE scores 0.003, worse than PCA. With perplexity 12 it reaches 0.107. Settings matter as much as the method.

---

## Selection or extraction?

- **Selection** keeps meaning: "we use income and tenure."
- **Extraction** removes more redundancy but loses interpretability.
- Tree ensembles already cope well with irrelevant features. Check you need this at all.

---

## Worked example: 50 features, 10 real

10 informative, 10 redundant, 30 noise. Random forest on each set:

| Method | Features | Test accuracy |
|---|---|---|
| Wrapper: RFECV | 26 | **0.928** |
| Embedded: RF importance | 25 | 0.922 |
| Baseline: all features | 50 | 0.912 |
| Filter: mutual information | 15 | 0.884 |
| Extraction: PCA | 37 | 0.868 |

Selection with a real model beats using everything, with half the columns.

---

## Worked example: why PCA struggled

- It needed **37 components** to reach 95% variance.
- After scaling, every column has equal variance. The 30 noise columns hold about 60% of it.
- PCA ranks directions by variance alone. It can't tell noise from signal.

Note: Good discussion point: PCA is unsupervised. It never looks at the target, so it can't prefer informative directions.

---

## Next week: the research challenge

- In pairs, pick one metric the book doesn't cover. Each metric goes once.
- Build it from scratch, find where it misleads, write a one-page card.
- Teach it to the class in five minutes, in week 12.

The menu and the checklist are on the [research challenge](/teaching/semester-1/research-challenge) page.

Note: Have pairs claim metrics before they leave, on a shared list. Fourteen metrics are on the menu. If there are more pairs than metrics, let two pairs take the same metric on different data, or split the talks over two rooms.

---

## Mental model

- Feature engineering fills the toolbox.
- **Selection** removes tools you won't use.
- **Extraction** welds overlapping tools into one.
- An overflowing toolbox slows everything down.

---

## Check yourself

1. Why does one-hot encoding suit a linear model better than ordinal encoding for colours?
2. How do you target-encode without leaking?
3. Why might PCA throw away the most useful direction?
4. Can you use a t-SNE plot to justify a claim about cluster sizes?

Note: Answers: ordinal imposes a false order; fit the encoding out-of-fold inside the pipeline; it maximises variance, and a low-variance direction can carry the signal; no, t-SNE distorts sizes and distances.
