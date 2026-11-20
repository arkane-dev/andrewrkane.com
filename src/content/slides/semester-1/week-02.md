---
week: 2
title: Probability, statistics and linear algebra
---

# Chapter 3: Maths foundations

Every dataset is a matrix. Every model is maths applied to it.

---

## Why this chapter matters

- **Probability** is the calculus of uncertainty.
- **Statistics** summarises data and draws defensible inferences.
- **Linear algebra** represents and transforms data at scale.

Most classifiers compute a probability underneath. Most EDA is applied statistics. Skipping the maths only means meeting it later, inside a library, without the words to reason about it.

---

# Probability

---

## Probability and conditional probability

- $P(A)$ is a number from 0 to 1. $P(A) = 0.3$ means 30% of the time, in the long run.
- $P(A \mid B)$ is the probability of $A$ **given** that $B$ is true.
- "Given these features, how likely is this outcome?" is a conditional probability question.

That's what every classifier answers, from logistic regression to a large transformer.

---

## Bayes' theorem

$$P(A \mid B) = \frac{P(B \mid A)\, P(A)}{P(B)}$$

| Term | Meaning |
|---|---|
| $P(A)$ prior | Belief before the evidence. The base rate |
| $P(B \mid A)$ likelihood | How likely the evidence is if $A$ is true |
| $P(A \mid B)$ posterior | Updated belief after the evidence |

---

## Worked example: a positive test

- A disease affects 1% of people.
- The test catches 99% of cases and has a 5% false positive rate.
- Someone tests positive. How likely are they to have it?

$$P(\text{disease} \mid +) = \frac{0.99 \times 0.01}{(0.99 \times 0.01) + (0.05 \times 0.99)} \approx 0.167$$

**Only 16.7%.** The base rate dominates.

Note: Ask the room to guess first. Most people say around 95%. The gap between the guess and 16.7% is the lesson: ignoring the prior is the most common reasoning error in classification.

---

## Distributions you'll meet constantly

| Distribution | Describes | Use when |
|---|---|---|
| Gaussian | Symmetric, bell-shaped values | Measurement error, residuals |
| Bernoulli | One yes/no outcome | Every binary label |
| Binomial | Successes in $n$ trials | Conversion counts |
| Poisson | Rare events in an interval | Tickets per day, failures per hour |

The Central Limit Theorem explains why so much is roughly Gaussian.

---

## The Gaussian

$$f(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)$$

- Two parameters: mean $\mu$ and standard deviation $\sigma$.
- Linear regression's maximum-likelihood derivation assumes Gaussian residuals.

---

## The bell curve

![A smooth, symmetric bell curve. It peaks in the middle and falls away evenly on both sides, to near zero in the tails.](/books/classical-data-science/images/ch03/gaussian.png)

Symmetric, set by its mean and standard deviation. Sums of many small effects end up here.

Note: Chapter 3. Ask the room for something they measure that is not bell-shaped: incomes, waiting times, counts.

---

# Statistics

---

## Describing data

- **Mean:** the average. Pulled by outliers.
- **Median:** the middle value. Robust to outliers.
- **Variance and standard deviation:** how spread out values are.
- **Covariance and correlation:** how two variables move together.

$$r = \frac{\operatorname{Cov}(X, Y)}{\sigma_X \sigma_Y} \in [-1, 1]$$

Correlation measures **linear** association only.

---

## Hypothesis tests and the p-value

- A p-value is the probability, if the null hypothesis were true, of data at least as extreme as yours.
- It is **not** the probability that the null is true.
- Statistical significance is not practical importance. Report an **effect size** too.

Treating $p < 0.05$ as a finish line is one of the most common mistakes in industry data science.

Note: Mention p-hacking: test enough things and something will cross 0.05 by chance.

---

# Linear algebra

---

## Vectors and matrices

- A **vector** is an ordered list of numbers. One customer with seven features is a point in $\mathbb{R}^7$.
- A **matrix** stacks vectors. A dataset with $n$ rows and $d$ features is an $n \times d$ matrix.
- In code, both are numpy arrays.

---

## The operations that matter

- **Dot product:** a weighted sum. The core of every linear model.
- **Matrix multiplication:** rows times columns.
- **Transpose** and **inverse:** flipping and undoing.
- **Eigenvectors:** directions a matrix only stretches. PCA in Chapter 15 is built on them.

$$\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix} = \begin{pmatrix} 19 & 22 \\ 43 & 50 \end{pmatrix}$$

---

## Where all three meet: linear regression

Predictions are a matrix product:

$$\hat{y} = X w$$

The least-squares weights have a closed form, the **normal equations**:

$$w = (X^\top X)^{-1} X^\top y$$

Not an approximation. The exact minimiser. sklearn returns the same answer with a more stable solver.

---

## Worked example, part 1: coins and Bayes

- Simulate 10,000 fair coin flips.
- The running share of heads converges on 0.5. After 10,000 flips: **0.4924**.
- The gap shrinks roughly as $1/\sqrt{n}$. That's the law of large numbers.
- The disease example, computed in code, gives the same 16.7%.

---

## Worked example, part 2: iris statistics

- Petal length: mean **3.758** cm, median **4.350** cm.
- The gap is the biggest of the four features. Three species mix into a bimodal shape.
- Strongest correlation: petal length and petal width, **r = 0.963**.

A mean far from the median is a flag to plot the distribution.

---

## Worked example, part 3: regression by hand

Predict petal width from petal length with the normal equations.

- numpy: `w = [-0.3631, 0.4158]`
- sklearn: intercept `-0.363076`, coefficient `0.415755`
- They agree to six decimal places.
- $R^2 = 0.9271$, RMSE = 0.2051 cm.

Note: The point is that the library and the equation are the same computation. Students should leave able to read the normal equations without flinching.

---

## Mental model

- A dataset is a matrix.
- A model is a function that turns the matrix into predictions.
- A training objective measures how wrong those predictions are.
- Probability is the language that objective is written in.
- Statistics says how confident to be in the result.

You don't need to be a mathematician. You need to read these equations without flinching.

---

## Check yourself

1. Why is a 99%-accurate test only 16.7% reliable here?
2. When would you report the median instead of the mean?
3. What does $r = 0$ tell you, and what doesn't it?
4. What does $p = 0.03$ mean, in one sentence?
5. What shape is $X^\top X$ if $X$ is $n \times d$?

Note: Answers: base rate dominates; skewed data or outliers; no linear association, but there may be a non-linear one; the probability of data this extreme if the null were true; d by d.
