---
week: 8
title: The lifecycle, and choosing a supervised model
---

# Chapter 10: The data science lifecycle

A loop walked many times, not a road walked once.

---

## Eight stages

| Stage | Where it lives |
|---|---|
| 1. Problem framing | Chapter 2 |
| 2. Data collection and understanding | Chapters 7–9 |
| 3. Data preparation | Chapters 7, 14 |
| 4. Modelling | Chapters 11–20 |
| 5. Evaluation | Chapters 13, 16 |
| 6. Deployment | Book 2 |
| 7. Monitoring | Book 2 |
| 8. Iteration | Back to stage 1 |

---

## Two frameworks

- **CRISP-DM:** business understanding, data understanding, preparation, modelling, evaluation, deployment. The most cited.
- **TDSP**, Microsoft's Team Data Science Process: adds deployment, monitoring and governance as first-class stages.

This series follows TDSP's operational emphasis. That's where a solutions architect adds the most.

---

## Why the textbook diagram lies

- Every diagram is a left-to-right pipeline with one arrow back.
- In practice, EDA breaks the problem statement: the label doesn't exist, or the class balance makes the metric impossible.
- Evaluation sends you back to features. Monitoring sends you back to framing.

Loop-backs are the norm, not a failure.

---

## Where projects die

- **Deployment is the stage most projects never reach.**
- Most prototypes never make it to production.
- "It runs in a notebook" and "it's a reliable production system" are different bars.

---

## Process versus speed

- Formal frameworks help with stakeholders and audits.
- Too much upfront framing is its own failure mode.
- Robertson and Robertson size the process to the project: **rabbit, horse or elephant**. Horse is the default.

Note: Royce's 1970 paper is credited as the origin of "waterfall", but he never used the word and warned against doing it in one pass.

---

## The project charter

Procedure 10.1. A one-page companion to the Chapter 2 problem statement:

- an owner for each stage
- a **pre-mortem:** assume it failed, then list why
- **kill criteria:** when to stop, before sunk cost decides for you

---

## Worked example: churn, end to end

The Chapter 2 telco problem, through all eight stages.

- Target: precision ≥ 0.40 at recall ≥ 0.60.
- 8,000 synthetic customers, **7.0%** churn.
- Split first, then fit the scaler on training data only.
- Baseline "never churns": 93% accuracy, **zero** churners caught.

---

## Worked example: the model fails its contract

- Logistic regression with class weights: AUC ≈ 0.638.
- The threshold for recall ≥ 0.60 is ≈ 0.493.
- Precision there: **≈ 0.103**. Far short of 0.40.
- It flags 661 of 1,600 customers.

**The model doesn't meet the business contract.** Loop back to stage 3 for better features.

Note: This is the realistic outcome of a first pass. Celebrate the honesty: a good-looking AUC isn't the success criterion that was agreed.

---

## Mental model

- Know which stage you're really in, not which stage you think you're in.
- Great metrics nobody agreed on? You're still in stage 1.
- In production with nobody watching? You're not done. You just haven't noticed you're back at the start.

---

# Chapter 11: Supervised learning

Given this data and this constraint, what's the first thing worth trying?

---

## Inductive bias

Every algorithm family assumes a shape for the relationship.

- A line or hyperplane.
- A maximum-margin boundary.
- A set of if/else splits.
- A neighbourhood vote.
- A product of per-feature likelihoods.

Pick the family whose assumption matches your data.

---

## The bias-variance trade-off

$$\text{Expected test error} = \text{Bias}^2 + \text{Variance} + \text{Irreducible error}$$

- **Bias:** wrong assumptions. A line through a curve stays wrong with any amount of data.
- **Variance:** sensitivity to the sample. A memorising model changes with every new sample.
- **Irreducible error:** noise. No model removes it.

Simple models: high bias, low variance. Flexible ones: the reverse.

---

## Linear models and SVMs

- **Linear regression** fits a straight line.
- **Logistic regression** is a classifier. It outputs probabilities, often well calibrated.
- **SVMs** choose the separating hyperplane with the widest margin. Kernels bend the boundary.
- All need feature scaling.

---

## The sigmoid

![An S-shaped curve for z from minus 8 to 8. It sits near 0 on the left, rises steeply through 0.5 at z equals 0, and flattens near 1 on the right.](/books/classical-data-science/images/ch11/sigmoid-curve.png)

Logistic regression squeezes a linear score into a probability between 0 and 1.

Note: Chapter 11. At z = 0 the probability is 0.5. The threshold discussion in week 12 starts here.

---

## Trees, neighbours and Naive Bayes

- **Decision trees:** readable, no scaling needed, high variance when deep.
- **KNN:** no assumed shape. Slow to predict, and needs scaling. Suffers the curse of dimensionality.
- **Naive Bayes:** assumes independent features given the class. Rarely true, works anyway. Fast, a strong text baseline.

---

## No free lunch

- Averaged over **all possible** problems, no algorithm beats any other.
- That rules out a universal favourite.
- It doesn't stop some algorithms winning on the problems that come up in practice.
- On tabular data, gradient-boosted trees usually win. That's next week.

---

## Worked example: six classifiers

Breast cancer data: 569 tumours, 30 features.

| Algorithm | Test acc. | CV mean ± std | Predict time |
|---|---|---|---|
| Logistic regression | 0.982 | 0.980 ± 0.013 | 1.1 ms |
| SVM (RBF) | 0.982 | 0.971 ± 0.018 | 1.5 ms |
| KNN | 0.956 | 0.967 ± 0.021 | **35.4 ms** |
| Random forest | 0.956 | 0.954 ± 0.023 | 5.8 ms |
| Naive Bayes | 0.930 | 0.932 ± **0.004** | 0.6 ms |
| Decision tree | 0.912 | 0.910 ± 0.019 | 0.9 ms |

---

## Worked example: what to notice

- The linear models win. Thirty clean clinical features suit a hyperplane.
- KNN's prediction time is the $O(n)$ cost made visible.
- Naive Bayes has the most stable scores: low variance.
- Random forest misses 3 malignant tumours and wrongly flags 2 benign ones. The costlier error is the more common one.

Note: Bring the Chapter 2 framing back in: in medicine a missed malignancy costs far more, so the threshold should move.

---

## Mental model

> A supervised algorithm turns labelled examples into a decision rule.

The families differ only in the shape of rule they'll consider.

Ask what shape the real boundary is likely to take. That picks your first algorithm faster than any benchmark.

---

## Check yourself

1. Training accuracy 99%, test accuracy 70%. Bias or variance?
2. Why does KNN need feature scaling?
3. What does the No Free Lunch theorem not say?
4. Which model would you try first on 30 numeric clinical features, and why?

Note: Answers: variance, the model is overfitting; distances are dominated by large-scale features; that algorithms don't differ on real problems; logistic regression, a fast, calibrated, interpretable baseline that suits well-separated numeric features.
