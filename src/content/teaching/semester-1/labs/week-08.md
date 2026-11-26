---
week: 8
title: A bank campaign, from charter to baseline
dataset: UCI Bank Marketing (45,211 rows, CC BY 4.0)
time: 3 hours
---

## Goal

Run the first lap of the lifecycle on a real project. Write a charter, find the leak, build a baseline, and compare three model families fairly.

## Data

Phone marketing campaigns by a Portuguese bank. The target, `y`, is whether the client subscribed to a term deposit. About 11.7% did.

```python
import pandas as pd

bank = pd.read_csv("https://archive.ics.uci.edu/static/public/222/data.csv")
bank["y"].value_counts(normalize=True)
```

## Tasks

1. Write a one-page project charter (Procedure 10.1). The bank wants to decide whom to call next quarter.
2. Read the column descriptions on the [dataset page](https://archive.ics.uci.edu/dataset/222/bank+marketing). One column is only known after the call ends. Find it. Explain why it must not be a feature (Procedure 2.5).
3. Note how missing values and "never contacted" are coded in `pdays`, `poutcome` and `contact`. Decide how to handle each.
4. Hold out a stratified test set of 20%. Don't look at it again until task 7.
5. Build a `Pipeline` with a `ColumnTransformer`: scale the numeric columns, one-hot the categorical ones.
6. Compare four models under identical conditions (Procedure 11.2): a dummy baseline that always says "no", logistic regression, a decision tree, and k-nearest neighbours. Use 5-fold stratified CV and report ROC-AUC and recall.
7. Score the best model once on the test set. Compare its train and test scores (Procedure 11.4). Is it overfitting?
8. Refit the best model with the leaky column included. Report how much the score jumps. That jump is what a leak looks like.

## Deliverable

The charter, a results table for task 6, the test score, and a paragraph on the leak.

## Done when

- The leaky column is out of every model except task 8.
- All four models use the same pipeline and the same folds.
- The test set is used once.

## Capstone

Your capstone data report is due this week. See the [capstone brief](/teaching/semester-1/capstone).
