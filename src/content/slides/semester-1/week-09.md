---
week: 9
title: Ensemble methods
---

# Chapter 12: Ensemble methods

Many models, making different mistakes.

---

## The wisdom of crowds

- 1906: Galton collects about 800 guesses of an ox's weight at a county fair.
- The median guess lands within 1% of the truth. Closer than most individual guesses.
- Individual errors cancel out.

It only works if the models make **different** errors. Diversity is the whole trick.

---

## Two ways to get diversity

| Strategy | Trains | Mainly reduces |
|---|---|---|
| **Bagging** | Many models in parallel, on resampled data | Variance |
| **Boosting** | Models in sequence, each fixing the last | Bias |

---

## Bagging

**B**ootstrap **agg**regat**ing**:

1. Sample $n$ rows with replacement. Some repeat, some are left out.
2. Train a model on that sample.
3. Repeat $B$ times.
4. Average the predictions, or take a majority vote.

Works best on high-variance learners, such as deep trees.

---

## Random forests

Bagging, plus feature randomness:

- At each split, consider only a random subset of features. About $\sqrt{p}$ for classification.
- Without it, every tree picks the same dominant feature at the root. Correlated trees don't cancel errors.
- Feature randomness decorrelates the trees.

Note: sklearn's `RandomForestRegressor` uses all features by default, which makes it plain bagging unless you set `max_features`.

---

## Boosting

- Train a weak learner, often a one-split "stump".
- Upweight the examples it got wrong.
- Train the next learner on the reweighted data.
- Combine them as a weighted sum.

That's AdaBoost. Mostly reduces bias.

---

## Gradient boosting

Gradient descent, but in function space (Friedman, 2001).

- Each new tree predicts the **residuals** of the ensemble so far.
- Add it, scaled by a learning rate.
- For other losses, fit the negative gradient instead of the residual.

Each tree is a small step towards lower loss.

---

## XGBoost and LightGBM

- **XGBoost** (2016): L1/L2 regularisation on leaves, pruning, native missing values, subsampling, parallel splits. Used by 17 of 29 winning Kaggle solutions published in 2015.
- **LightGBM** (2017): grows leaf-wise and uses sampling and feature bundling tricks. Much faster on large data.

---

## Stacking

1. Train $K$ base models with cross-validation.
2. Use their out-of-fold predictions as features.
3. Train a **meta-learner**, often logistic or ridge regression, on those.

It learns which model to trust. It can't fix a weak set of models.

---

## Feature importance, three ways

| Type | Strength | Weakness |
|---|---|---|
| Impurity | Fast, built in | Biased towards high-cardinality features |
| Permutation | No cardinality bias | Slower, misleads on correlated features |
| SHAP | Per-prediction explanations | Extra library, more compute |

---

## Worked example: house prices

2,000 houses, 14 features.

| Model | RMSE | R² | Train time |
|---|---|---|---|
| Random forest | \$45,502 | 0.845 | 0.15 s |
| Gradient boosting | \$28,595 | 0.939 | 0.47 s |
| XGBoost | \$28,873 | 0.938 | 0.68 s |
| LightGBM | **\$28,323** | **0.940** | **0.06 s** |

Boosting beats bagging by about \$17,000 here. LightGBM is fastest and best.

---

## Worked example: how they converge

- LightGBM: \$87,831 at 5 trees, \$28,323 at 200.
- Random forest: within a few thousand dollars of its best by 25 trees.

Bagging's variance reduction saturates fast. Boosting needs rounds to wear down bias.

---

## Worked example: stacking loses

- Random forest + LightGBM, with a ridge meta-learner: **\$29,535**.
- Worse than LightGBM alone (\$28,323).
- Ridge gives LightGBM a weight of 1.209 and random forest **−0.184**. It learned to subtract the weaker model.

Adding a much weaker model cost more than it gave.

Note: Also point out importance vs formula weight: sqft dominates at 0.551, but n_rooms and school_dist outrank condition even though the generator weights them differently.

---

## Choosing

- **Random forest:** robust baseline, little tuning, hard to break.
- **Boosted trees:** usually more accurate on tabular data. Need tuning: learning rate, depth, rounds.
- Start with LightGBM when data is large or time is short.
- Stack only when the last fraction of a percent matters.

---

## Mental model

- A **random forest** asks what a hundred independent experts think.
- **Gradient boosting** asks for the smallest correction to the current best guess.
- **Stacking** asks which expert is right when, but it's stuck with the experts it invited.

---

## Check yourself

1. Why does a random forest restrict features at each split?
2. Bagging or boosting for a model with high bias?
3. Why train stacking's meta-learner on out-of-fold predictions?
4. Your permutation importance says two features matter little, but they're highly correlated. What's going on?

Note: Answers: to decorrelate trees so errors cancel; boosting; in-fold predictions would leak and overfit the meta-learner; shuffling one leaves the other carrying the same signal, so each looks unimportant.
