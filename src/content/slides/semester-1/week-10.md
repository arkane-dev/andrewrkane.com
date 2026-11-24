---
week: 10
title: Cross-validation and model selection
---

# Chapter 13: Cross-validation and model selection

Data used to make a decision can't also judge it.

---

## The basic rule

- Choosing hyperparameters, features or algorithms on the test set uses it up.
- After that it no longer estimates performance on unseen data.
- Cross-validation splits the data many ways and averages.

There's no single best split. There's a distribution of performance.

---

## One split isn't enough

- 80/20 on 569 rows leaves 114 to test on.
- Which 114 land in the test set moves the score a lot.
- A model can look best or worst purely by chance.

---

## k-fold cross-validation

1. Split the data into $k$ equal folds.
2. Train on $k - 1$ folds, validate on the last.
3. Rotate until each fold has been the validation set.
4. Report the mean **and** the spread.

$k = 5$ is the usual default.

---

## Pick the split to match the data

| Situation | Strategy |
|---|---|
| Classification | Stratified k-fold: same class ratio in every fold |
| Regression | k-fold |
| Time-ordered data | `TimeSeriesSplit`: validate only on the future |
| Same subject in many rows | `GroupKFold` |
| Fewer than ~50 rows | Leave-one-out |

---

## Time series: never shuffle

- Training on next week to predict this week leaks the future.
- The score looks great, then collapses in production.
- `TimeSeriesSplit` keeps every validation fold after its training data.

---

## Overfitting the test set

- Train fifty models.
- Score each on the same test set.
- Report the best one's score.

That number is optimistic. You selected on noise.

---

## Nested cross-validation

Two loops, two jobs:

- **Inner loop** (e.g. 3-fold): pick hyperparameters.
- **Outer loop** (e.g. 5-fold): estimate how well the whole procedure generalises.

Selection never sees the data it's judged on.

---

## The most common leak

Fitting a scaler or imputer on all the data, then cross-validating.

```python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score

pipe = make_pipeline(StandardScaler(), LogisticRegression())
scores = cross_val_score(pipe, X, y, cv=5)
```

A `Pipeline` refits preprocessing inside every fold.

---

## How many folds?

| Rows | Folds |
|---|---|
| Under 50 | Leave-one-out |
| 50–500 | 10 |
| 500–10,000 | 5 |
| Over 10,000 | 3, or a single split |

sklearn's regression scorers are negated, because it maximises. Flip the sign.

---

## Worked example: ten seeds

Same pipeline, same data, ten random 80/20 splits:

- Accuracy from **0.965 to 1.000**.
- Each would look like a clean, confident result on its own.

5-fold stratified CV instead: folds of 0.982, 0.982, 0.974, 0.974, 0.991.

**Mean 0.981, std 0.007.** One number with an honest error bar.

---

## Worked example: nested CV

Tune a random forest with a 3-fold inner search inside a 5-fold outer loop.

- Non-nested estimate: 0.9543.
- Nested estimate: 0.9543.

No gap here. On easier data with a small search, the bias can be tiny. The only way to know is to run it.

Note: Use this to push back on "nested is always much lower". The size of the gap depends on how separable the data is and how much was searched.

---

## Capstone: your modelling plan

The last 45 minutes are for your capstone. Write one page:

1. **CV scheme.** Stratified, grouped or time-based? What could leak?
2. **Main metric.** From your error costs. Plus one to report alongside.
3. **Baseline.** The dummy score and your rule. What must a model beat?
4. **Models.** Three families, and what you'll tune in each.

Give a reason for each. The model report is due in week 12.

Note: Walk the room. The common gaps: a random split on data with repeat customers or dates, and a metric picked from habit (F1, accuracy) instead of the costs. Ask each pair "what would leak if you split at random?" The plan isn't marked. It becomes the opening of the model report.

---

## Mental model

> Cross-validation is an estimation technique, not a selection technique.

- CV says how well a model **type** generalises.
- The test set says how well **this fitted model** does.
- Use CV during development.
- Touch the test set once, at the end. Never let it take part in a decision.

---

## Check yourself

1. Why stratify folds for an imbalanced classifier?
2. You scaled the whole dataset, then ran CV. What's wrong?
3. What does the outer loop of nested CV estimate?
4. Why is random k-fold wrong for daily sales data?

Note: Answers: so every fold has comparable class ratios and scores; test-fold statistics leaked into training; the performance of the whole tuning procedure; it trains on the future to predict the past.
