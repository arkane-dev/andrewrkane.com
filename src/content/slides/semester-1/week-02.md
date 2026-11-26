---
week: 2
title: Probability, statistics, and linear algebra
---

# Chapter 3: Maths foundations

Every dataset is a matrix. Every model is maths applied to it.

Note: **Time:** 50 minutes for one chapter. About 15 on probability, 10 on statistics, 10 on linear algebra, 10 on the worked example, and 5 to check understanding.

**Say:** Tonight is the maths the rest of the course assumes. Not proofs. Fluency: reading an equation, and noticing when a model's assumptions don't match the data.

**Say:** One thread ties it together. Linear regression is a statistics problem, a matrix calculation, and the first model later chapters build on. We finish there.

**Next:** why this matters.

---

## Why this chapter matters

- **Probability** is the calculus of uncertainty.
- **Statistics** summarises data and draws defensible inferences.
- **Linear algebra** represents and transforms data at scale.

Most classifiers compute a probability underneath. Most EDA is applied statistics. Skipping the maths only means meeting it later, inside a library, without the words to reason about it.

Note: **Say:** Three fields. Probability is the calculus of uncertainty. Statistics summarises data and says how far to trust it. Linear algebra represents and transforms data at scale.

**Say:** Most classifiers compute a probability under the hood, even when the output is a label. Most exploratory analysis is applied statistics. Every dataset is a matrix.

**Key line:** skipping the maths doesn't remove it. You meet it later, inside a library, without the words to reason about it.

**Ask:** "Who feels rusty on maths?" Reassure them. The goal is literacy, not expertise.

**Next:** probability.

---

# Probability

Note: **Time:** about 15 minutes, through the bell curve.

**Say:** Probability is how we talk about uncertainty. Every classifier answers a probability question, so this is where we start.

**Next:** conditional probability.

---

## Probability and conditional probability

- $P(A)$ is a number from 0 to 1. $P(A) = 0.3$ means 30% of the time, in the long run.
- $P(A \mid B)$ is the probability of $A$ **given** that $B$ is true.
- "Given these features, how likely is this outcome?" is a conditional probability question.

That's what every classifier answers, from logistic regression to a large transformer.

Note: **Say:** A probability runs from 0 to 1. 0.3 means 30% of the time over many repeats. The one that matters for ML is conditional probability: the chance of A once you know B is true.

**Say:** "Given these features, how likely is this outcome?" That's a conditional probability. Logistic regression answers it. So does a large transformer.

**Ask:** "What's the probability a random email is spam? What about given it contains 'winner'?" *Listen for:* the second is higher. The evidence changes the probability.

**Next:** the rule that links them.

---

## Bayes' theorem

$$P(A \mid B) = \frac{P(B \mid A)\, P(A)}{P(B)}$$

| Term | Meaning |
|---|---|
| $P(A)$ prior | Belief before the evidence. The base rate |
| $P(B \mid A)$ likelihood | How likely the evidence is if $A$ is true |
| $P(A \mid B)$ posterior | Updated belief after the evidence |

Note: **Say:** Bayes' theorem turns one conditional probability into the other. In ML terms, B is the evidence, the features, and A is the label.

**Say:** Walk the table. The prior is what you believed before the evidence: the base rate. The likelihood is how probable the evidence is if A is true. The posterior is what you want: the updated belief.

**Key line:** the posterior depends on the prior. Ignore the base rate and you get the wrong answer.

**Next:** a worked example that shows how wrong.

---

## Worked example: a positive test

- A disease affects 1% of people.
- The test catches 99% of cases and has a 5% false positive rate.
- Someone tests positive. How likely are they to have it?

$$P(\text{disease} \mid +) = \frac{0.99 \times 0.01}{(0.99 \times 0.01) + (0.05 \times 0.99)} \approx 0.167$$

**Only 16.7%.** The base rate dominates.

Note: **Do:** read the setup, then ask the room to guess before you show the answer. Most people say about 95%. Work it on the board.

**Say:** Picture 10,000 people. 100 have the disease, and 99 of them test positive. 9,900 are healthy, and 5% of them, 495, also test positive. So 99 of 594 positives are real. That's 16.7%.

**Key line:** the healthy majority is so large that a small false positive rate swamps the true positives.

**Say:** This is the same trap as last week's 95%-accurate fraud model. Rare classes make every evaluation a Bayes calculation.

**Next:** the shapes randomness takes.

---

## Distributions you'll meet constantly

| Distribution | Describes | Use when |
|---|---|---|
| Gaussian | Symmetric, bell-shaped values | Measurement error, residuals |
| Bernoulli | One yes/no outcome | Every binary label |
| Binomial | Successes in $n$ trials | Conversion counts |
| Poisson | Rare events in an interval | Tickets per day, failures per hour |

The Central Limit Theorem explains why so much is roughly Gaussian.

Note: **Say:** A distribution describes which values are likely and how spread out they are. Four come up constantly. Gaussian for measurement error and residuals. Bernoulli for one yes or no: every binary label. Binomial for successes in n tries. Poisson for counts of rare events in an interval.

**Ask:** "Which fits: tickets per hour, whether one email is spam, heads in 50 flips?" *Listen for:* Poisson, Bernoulli, Binomial.

**Say:** Picking the wrong one is a common modelling error, such as ordinary regression on skewed counts.

**Next:** the Gaussian in detail.

---

## The Gaussian

$$f(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)$$

- Two parameters: mean $\mu$ and standard deviation $\sigma$.
- Linear regression's maximum-likelihood derivation assumes Gaussian residuals.

Note: **Say:** Don't memorise the formula. Notice it has two knobs: the mean sets the centre, the standard deviation sets the width. The squared distance from the mean in the exponent is why values far out get rare fast.

**Say:** It appears when many small, independent effects add up. That's the Central Limit Theorem. It's why linear regression assumes Gaussian residuals.

**Say:** De Moivre showed in 1733 that a Binomial looks Gaussian once there are enough trials. One of the oldest results still in daily use.

**Next:** what it looks like.

---

## The bell curve

![A smooth, symmetric bell curve. It peaks in the middle and falls away evenly on both sides, to near zero in the tails.](/books/classical-data-science/images/ch03/gaussian.png)

Symmetric, set by its mean and standard deviation. Sums of many small effects end up here.

Note: **Say:** Symmetric around the mean. Most values sit near the middle, and the tails thin out fast.

**Ask:** "Name something you measure that is not bell-shaped." *Listen for:* incomes, waiting times, counts, anything with a long right tail.

**Key line:** the distribution is a claim about how the data was made. The model inherits that claim, right or wrong.

**Next:** statistics.

---

# Statistics

Note: **Time:** about 10 minutes, through the p-value.

**Say:** Statistics does two jobs. Describe the data you have. Then judge whether a pattern is real or chance.

**Next:** describing data.

---

## Describing data

- **Mean:** the average. Pulled by outliers.
- **Median:** the middle value. Robust to outliers.
- **Variance and standard deviation:** how spread out values are.
- **Covariance and correlation:** how two variables move together.

$$r = \frac{\operatorname{Cov}(X, Y)}{\sigma_X \sigma_Y} \in [-1, 1]$$

Correlation measures **linear** association only.

Note: **Say:** The mean is pulled by outliers. The median isn't. When they differ a lot, the data is skewed or mixed. Standard deviation is spread in the original units. Correlation rescales covariance to between −1 and 1, so you can compare across units.

**Say:** Correlation only measures straight-line association. A strong curved relationship can have r near zero. Always plot the scatter.

**Ask:** "House prices in a city. Mean or median?" *Listen for:* median, because a few very expensive houses pull the mean up.

**Say:** This week's lab hides a trap here. Let them find it.

**Next:** is a pattern real?

---

## Hypothesis tests and the p-value

- A p-value is the probability, if the null hypothesis were true, of data at least as extreme as yours.
- It is **not** the probability that the null is true.
- Statistical significance is not practical importance. Report an **effect size** too.

Treating $p < 0.05$ as a finish line is one of the most common mistakes in industry data science.

Note: **Say:** Assume no effect. Ask how surprising the data would be if that were true. That's the p-value. It is not the probability that the null is true.

**Say:** Test enough things and something crosses 0.05 by chance. That's p-hacking, and it's usually not deliberate. In 2015, a replication of 100 psychology studies found only 36% significant again.

**Key line:** significant is not the same as important. With enough data, 0.9000 to 0.9001 accuracy can be "significant". Always report an effect size.

**Next:** linear algebra.

---

# Linear algebra

Note: **Time:** about 10 minutes, through regression.

**Say:** Linear algebra is the language data is stored and transformed in. Every model, from regression to a large neural network, is a chain of matrix operations.

**Next:** vectors and matrices.

---

## Vectors and matrices

- A **vector** is an ordered list of numbers. One customer with seven features is a point in $\mathbb{R}^7$.
- A **matrix** stacks vectors. A dataset with $n$ rows and $d$ features is an $n \times d$ matrix.
- In code, both are numpy arrays.

Note: **Say:** A vector is an ordered list of numbers. One customer with seven features is one point in seven dimensions. A matrix stacks those rows. A dataset with n rows and d features is an n by d matrix.

**Say:** In code they're numpy arrays. A Python list is not a vector. Adding two lists joins them end to end. Adding two arrays adds element by element. Mixing them up gives silent, wrong-shaped bugs.

**Ask:** "A dataset has 500 customers and 12 features. What shape is X?" *Listen for:* 500 by 12.

**Next:** the operations models use.

---

## The operations that matter

- **Dot product:** a weighted sum. The core of every linear model.
- **Matrix multiplication:** rows times columns.
- **Transpose** and **inverse:** flipping and undoing.
- **Eigenvectors:** directions a matrix only stretches. PCA in Chapter 15 is built on them.

$$\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix} = \begin{pmatrix} 19 & 22 \\ 43 & 50 \end{pmatrix}$$

Note: **Say:** A dot product multiplies matching elements and adds. A linear model's prediction is the dot product of features and weights. Matrix multiplication is many dot products at once: row of the first times column of the second. Work the top-left entry: 1×5 + 2×7 = 19.

**Say:** Eigenvectors are directions a matrix only stretches. PCA in Chapter 15 uses them.

**Say:** In numpy, `*` multiplies element by element. `@` is matrix multiplication. On square matrices both run without error, and only one is right.

**Next:** where all three meet.

---

## Where all three meet: linear regression

Predictions are a matrix product:

$$\hat{y} = X w$$

The least-squares weights have a closed form, the **normal equations**:

$$w = (X^\top X)^{-1} X^\top y$$

Not an approximation. The exact minimiser. sklearn returns the same answer with a more stable solver.

Note: **Say:** Predictions are X times w: one dot product per row. Learning means finding the w that minimises squared error, a statistics objective. That minimum has an exact formula, the normal equations.

**Say:** It's not an approximation or an iteration. It's the exact answer. sklearn gets the same answer with a more stable method than inverting X-transpose-X.

**Ask:** "If X is n by d, what shape is X-transpose-X?" *Listen for:* d by d. Small, however many rows.

**Say:** Next week covers what to do when no formula like this exists: gradient descent.

**Next:** the worked example.

---

## Worked example, part 1: coins and Bayes

- Simulate 10,000 fair coin flips.
- The running share of heads converges on 0.5. After 10,000 flips: **0.4924**.
- The gap shrinks roughly as $1/\sqrt{n}$. That's the law of large numbers.
- The disease example, computed in code, gives the same 16.7%.

Note: **Say:** The notebook checks claims by computing them. Flip a fair coin 10,000 times and the share of heads ends at 0.4924. Closer to 0.5 than after a handful of flips. The gap shrinks roughly as one over the square root of n.

**Say:** It also computes the disease example in code and gets the same 16.7%. Then it simulates 100,000 people and counts the positives directly. Three routes, one answer.

**Key line:** when you're unsure of the algebra, simulate it.

**Next:** describing a real dataset.

---

## Worked example, part 2: iris statistics

- Petal length: mean **3.758** cm, median **4.350** cm.
- The gap is the biggest of the four features. Three species mix into a bimodal shape.
- Strongest correlation: petal length and petal width, **r = 0.963**.

A mean far from the median is a flag to plot the distribution.

Note: **Say:** Iris has 150 flowers from three species. Petal length has mean 3.758 cm and median 4.350 cm. The biggest gap of the four features. Not because of outliers. Three species cluster in different ranges, so the overall shape has two humps.

**Say:** Petal length and petal width correlate at 0.963. The strongest pair.

**Key line:** a mean far from the median is a signal to plot the distribution before you summarise it.

**Ask:** "What would you check next?" *Listen for:* plot by species.

**Next:** regression by hand.

---

## Worked example, part 3: regression by hand

Predict petal width from petal length with the normal equations.

- numpy: `w = [-0.3631, 0.4158]`
- sklearn: intercept `-0.363076`, coefficient `0.415755`
- They agree to six decimal places.
- $R^2 = 0.9271$, RMSE = 0.2051 cm.

Note: **Say:** Predict petal width from petal length with the normal equations in numpy. Then fit sklearn's LinearRegression. They agree to six decimal places. The library and the equation are the same computation.

**Say:** R² is 0.9271. Petal length explains about 93% of the variance in petal width, with errors around 2 mm. For one feature, R² is exactly r squared: 0.963² ≈ 0.927.

**Key line:** leave able to read the normal equations without flinching.

**Next:** the chapter in one idea.

---

## Mental model

- A dataset is a matrix.
- A model is a function that turns the matrix into predictions.
- A training objective measures how wrong those predictions are.
- Probability is the language that objective is written in.
- Statistics says how confident to be in the result.

You don't need to be a mathematician. You need to read these equations without flinching.

Note: **Say:** A dataset is a matrix. A model turns it into predictions. An objective measures how wrong they are. Probability is the language of that objective. Statistics says how confident to be.

**Say:** You don't need to be a mathematician. You need to read these equations and reason about what changing an input does to the output.

**Next:** check yourself.

---

## Check yourself

1. Why is a 99%-accurate test only 16.7% reliable here?
2. When would you report the median instead of the mean?
3. What does $r = 0$ tell you, and what doesn't it?
4. What does $p = 0.03$ mean, in one sentence?
5. What shape is $X^\top X$ if $X$ is $n \times d$?

Note: **Do:** give pairs three minutes, then take answers.

**Answers:** 1. The base rate dominates: healthy people far outnumber sick ones, so false positives swamp true ones. 2. When the data is skewed or has outliers. 3. No straight-line association. There may still be a curved one. 4. The probability of data at least this extreme if the null were true. 5. d by d.

**Lab:** the penguins lab hides Simpson's paradox. A correlation flips sign within each species. Let learners find it before you explain it.
