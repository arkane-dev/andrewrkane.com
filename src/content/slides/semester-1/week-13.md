---
week: 13
title: Hyperparameter optimisation and regularisation
---

# Chapter 17: Hyperparameter optimisation

A search you can evaluate but can't differentiate.

---

## Parameters and hyperparameters

- **Parameters** are learned during training: weights, split thresholds.
- **Hyperparameters** are set before training: learning rate, `n_estimators`, `max_depth`.
- They can't be solved for. They have to be **searched**.
- Every candidate costs a full train and validate.

---

## Grid search

- Try every combination on a grid.
- 5 values for 4 hyperparameters: $5^4 = 625$ runs.
- Add a fifth: 3,125.

The curse of dimensionality, applied to tuning.

---

## Why random search wins

- In most problems, a few hyperparameters matter and most barely do.
- A grid spends trials covering the ones that don't matter.
- Random search tries a new value of **every** hyperparameter on every trial.

Same budget, more distinct values of the ones that count (Bergstra and Bengio, 2012).

---

## Bayesian optimisation

- Build a cheap model of score versus hyperparameters from past trials.
- Use it to pick the next most promising trial.
- **Optuna's TPE** sampler does this, and can prune bad trials early.

Worth it when each trial is expensive.

---

## The validation set is sacred

- During tuning, the validation score is part of the search.
- The best score after tuning is **biased upward**. You picked the winner on it.
- Report the final number from an untouched test set, or nested CV.

---

## Which strategy?

| Strategy | Use when |
|---|---|
| Grid | Up to ~3 hyperparameters, fast model |
| Random | Most situations. The default |
| Bayesian (Optuna) | Expensive trials, many hyperparameters |

Search learning rates and `C` on a log scale.

---

## Worked example: three searches, same budget

Six XGBoost hyperparameters, 64 trials each, on noisy, overlapping data.

| Strategy | CV AUC | Test AUC | Wall time |
|---|---|---|---|
| Grid | 0.9185 | 0.8933 | 55.5 s |
| Random | 0.9198 | 0.8942 | 18.5 s |
| Optuna (TPE) | **0.9225** | **0.8949** | 171.5 s |

---

## Worked example: what the numbers mean

- With two values per dimension, every grid point is a **corner**. It never tries the interior.
- Optuna's wall time is mostly lost parallelism: each trial waits for the one before.
- Optuna matched random search's final score after **5 trials**, in 5.7 seconds.

Its advantage is fewer evaluations, not faster ones.

---

## Mental model

Tuning is wine tasting without tasting every bottle.

- **Grid** works through the menu in order.
- **Random** grabs bottles at random.
- **Bayesian** asks the sommelier, based on what you liked.

The sommelier helps when the menu is long and each tasting is expensive.

---

# Chapter 18: Regularisation

Among models that fit equally well, prefer the simpler one.

---

## Constrain the memorising

- With enough freedom, a model memorises any training set.
- More data helps, but often isn't available.
- **Regularisation** adds a cost for complexity to the objective.
- Penalties, dropout, depth limits and early stopping are all forms of it.

It trades a little more bias for a lot less variance.

---

## Learning curves

Train on growing subsets. Plot training and validation error.

| Pattern | Diagnosis | Action |
|---|---|---|
| Both high, close together | High bias | More capacity, less regularisation |
| Large gap between them | High variance | Regularise, or get more data |
| Both low, close together | Good fit | Stop |

---

## Reading learning curves

![Two plots of RMSE against training set size, from about 30 to 320 samples. Left, linear regression: training error climbs from 2.01 to about 2.2, and validation error stays near 2.22. The two lines meet early and stay together, both high. Right, unconstrained decision tree: training error stays at 0 throughout. Validation error falls from about 0.94 to about 0.71, then levels off near 0.75. The wide gap between the two lines never closes.](/books/classical-data-science/images/ch18/learning-curves-bias-variance.png)

Left: both errors high and close, so high bias. Right: a wide gap, so high variance.

Note: Chapter 18. Ask for the diagnosis in words before revealing it.

---

## Ridge (L2)

$$\text{Loss}_{\text{ridge}} = \text{Loss}(y,\hat y) + \alpha \sum w_i^2$$

- Shrinks every weight towards zero.
- Keeps every feature.
- Right when most features help but are noisy.

---

## Lasso (L1)

$$\text{Loss}_{\text{lasso}} = \text{Loss}(y,\hat y) + \alpha \sum |w_i|$$

- The L1 constraint region has corners on the axes.
- Solutions land on corners, so some weights become **exactly zero**.
- Built-in feature selection.

---

## Elastic net

$$\alpha\left(\rho \sum |w_i| + \tfrac{1}{2}(1-\rho)\sum w_i^2\right)$$

- Lasso's sparsity, with Ridge's handling of correlated features.
- Lasso picks one of a correlated group almost arbitrarily. Elastic net shares weight across the group.

Note: sklearn scales the data-fit term by 1/(2n) for Lasso and Elastic Net but not Ridge, so the same alpha is a different strength in each. Always tune alpha by cross-validation.

---

## Beyond linear models

- **Dropout:** randomly zero neurons during training, so none can rely on a fixed partner.
- **Early stopping:** stop when validation loss stops improving for a set patience.
- **Trees:** limit depth, require minimum samples per leaf.
- **Probabilistic view:** L2 is a Gaussian prior on the weights, L1 a Laplace prior.

---

## Worked example: a degree-15 polynomial

60 noisy points from a simple quadratic.

| Model | Train RMSE | Test RMSE |
|---|---|---|
| No regularisation | 1.412 | 1.912 |
| Ridge ($\alpha = 2.48$) | 1.819 | 1.461 |
| Lasso ($\alpha = 0.076$) | 1.793 | **1.455** |

Lasso also zeroes **11 of the 15** coefficients.

---

## Worked example: what changed

- Both regularised models fit the training data **worse**.
- Both predict the test data **better**.
- Ridge even scores better on test than on train.

A deliberate increase in bias, for a bigger cut in variance.

---

## Mental model

> Regularisation is Occam's razor with a dial.

- $\alpha$ sets how strongly simplicity beats fit.
- Too low: the model memorises noise.
- Too high: it can't see the signal.

---

## Check yourself

1. Why does a coarse grid miss good hyperparameters?
2. Your tuned CV score is 0.93 and the test score 0.90. Is something broken?
3. You expect only a handful of 200 features to matter. Ridge or Lasso?
4. Training and validation error are both high and close. Regularise more or less?

Note: Answers: it only samples the corners of the space; no, tuned CV scores are optimistic; Lasso; less, the model is underfitting.
