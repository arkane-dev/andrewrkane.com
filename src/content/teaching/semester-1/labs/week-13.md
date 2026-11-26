---
week: 13
title: Tune and regularise
dataset: UCI Wine Quality (6,497 rows, CC BY 4.0)
time: 3 hours
---

## Goal

Compare grid, random, and Bayesian search on a fixed budget. Then use regularisation to tame a model that overfits, and read the learning curves.

## Data

Physicochemical tests on Portuguese red and white wines, with a quality score from 3 to 9.

```python
import pandas as pd

wine = pd.read_csv("https://archive.ics.uci.edu/static/public/186/data.csv")
wine["is_red"] = (wine["color"] == "red").astype(int)
X = wine.drop(columns=["quality", "color"])
y = wine["quality"]
```

## Tasks

1. Treat quality as a number and fit gradient boosting with default settings. Record CV RMSE. This is the baseline.
2. Define a search space for four hyperparameters (Procedure 17.1). Use log scales where they belong.
3. Run grid search, random search, and an Optuna study, each with 40 trials (Procedures 17.2 to 17.4). Record the best CV score and the wall time for each.
4. Plot best-score-so-far against trial number for all three. When does each one reach within 1% of its final score?
5. Score the winner once on a held-out test set. Compare with its CV score. Explain the gap.
6. Expand the features with degree-3 polynomials and fit plain linear regression. Compare train and test RMSE.
7. Fit Ridge, Lasso, and Elastic Net with alpha chosen by CV (Procedures 18.1 to 18.3). How many coefficients does Lasso set to zero?
8. Plot learning curves for the unregularised and best regularised models (Procedure 18.5). Diagnose each one: high bias, high variance, or a good fit?

## Deliverable

A notebook with the search comparison table, the best-so-far plot, the regularisation table, and both learning curves, each with its diagnosis.

## Done when

- All three searches use the same budget and the same folds.
- The test set is used once, after tuning.
- Each learning curve has a one-line diagnosis.

## Stretch

Treat quality as a class and use regularised logistic regression (Procedure 18.4). Is quality better framed as regression or classification? Argue from the error costs.
