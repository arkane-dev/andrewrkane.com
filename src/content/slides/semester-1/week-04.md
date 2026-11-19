---
week: 4
title: Information theory
---

# Chapter 5: Information theory

One idea, four angles: how surprising is an event?

---

## Surprise, measured

Shannon, 1948. The information content of an event with probability $p$:

$$I(p) = -\log_2(p)$$

- Rare events are surprising: high information.
- Expected events carry little.
- Natural log gives **nats**. Base 2 gives **bits**.

---

## Entropy: how uncertain is a distribution?

$$H(P) = -\sum_{x} P(x) \log P(x)$$

- The average surprise over a distribution.
- Highest when every outcome is equally likely.
- Zero when one outcome is certain.
- Decision trees use it to choose splits: **information gain**.

---

## Entropy or Gini?

$$\text{Gini}(P) = 1 - \sum_x P(x)^2$$

- Both measure how mixed a tree node is.
- In practice they choose nearly identical splits.
- Gini is a little cheaper: no logarithm.

---

## Cross-entropy: the cost of being wrong

$$H(P, Q) = -\sum_{x} P(x) \log Q(x)$$

- How well a predicted distribution $Q$ matches the truth $P$.
- For one binary label it's the familiar loss:

$$L = -\big[y \log(\hat y) + (1 - y) \log(1 - \hat y)\big]$$

---

## Why not MSE for classification?

- Cross-entropy falls straight out of the likelihood of a Bernoulli or categorical distribution.
- It punishes confident mistakes hard.
- MSE barely notices the difference between "wrong" and "confidently wrong".

---

## KL divergence: how far is Q from P?

$$\mathrm{KL}(P \,\|\, Q) = \sum_{x} P(x) \log \frac{P(x)}{Q(x)}$$

- Always $\geq 0$. Zero only when $Q = P$.
- **Asymmetric:** $\mathrm{KL}(P\|Q) \neq \mathrm{KL}(Q\|P)$. Each direction answers a different question.
- Used for drift detection, VAEs, knowledge distillation and the RLHF penalty.

---

## The identity that ties them together

$$H(P, Q) = H(P) + \mathrm{KL}(P \,\|\, Q)$$

- $H(P)$ is fixed by the data.
- So minimising cross-entropy is minimising KL divergence.
- When the loss reaches $H(P)$, there's nothing left to learn.

---

## Mutual information

$$I(X; Y) = H(Y) - H(Y \mid X)$$

- How much knowing $X$ reduces uncertainty about $Y$.
- Zero only if they're independent.
- Catches any relationship, linear or not. Correlation only sees linear ones.
- Used to rank features: Chapter 15 returns to it.

---

## How the four fit together

| Quantity | Question |
|---|---|
| $H(P)$ | How hard is the problem? |
| $H(P, Q)$ | How is the model scoring? |
| $\mathrm{KL}(P\|Q)$ | How far from optimal is it? |
| $I(X;Y)$ | What does one variable tell you about another? |

---

## Worked example: entropy of a die

| Four-sided die | Entropy |
|---|---|
| Fair | 2.0000 bits, the maximum: $\log_2 4$ |
| Biased | 1.3568 bits |
| Always lands on one face | 0 bits |

---

## Worked example: the cost of confidence

True label $y = 1$.

| Prediction $\hat y$ | Loss |
|---|---|
| 0.99, confident and right | 0.0101 nats |
| 0.5, unsure | 0.6931 nats |
| 0.01, confident and wrong | 4.6052 nats |

Confidently wrong costs **458 times** confidently right.

---

## Worked example: the identity holds

$P = [0.50, 0.30, 0.15, 0.05]$, $Q = [0.30, 0.30, 0.20, 0.20]$

- $\mathrm{KL}(P\|Q) = 0.2062$ bits. $\mathrm{KL}(Q\|P) = 0.2619$ bits. Asymmetric.
- $H(P) + \mathrm{KL}(P\|Q) = 1.8540$ bits $= H(P, Q)$. Exactly.

---

## Worked example: correlation's blind spot

| Feature | Correlation | Mutual information |
|---|---|---|
| Spread depends on the label | 0.0161 | **0.3377** |
| Mean depends on the label | 0.7047 | 0.3303 |
| Pure noise | 0.0075 | 0.0430 |

Correlation calls the first feature noise. Mutual information ranks it most informative.

Note: The first feature's mean doesn't move with the label, only its variance does. Pearson correlation can't see that by construction.

---

## Mental model

- **Entropy** is the baseline: how hard is the problem before any model?
- **Cross-entropy** is the scorecard.
- **KL divergence** is the gap between the two.
- **Mutual information** asks the same question of two variables.

When a classifier's loss converges to $H(P)$, it has learned everything the data holds.

---

## Check yourself

1. A fair coin has 1 bit of entropy. What about a coin that lands heads 99% of the time: more or less?
2. Why does a confidently wrong prediction cost so much more?
3. Is $\mathrm{KL}(P\|Q)$ a distance? Why or why not?
4. When would you rank features by mutual information instead of correlation?

Note: Answers: much less, about 0.08 bits; the log of a small probability is a large negative number; no, it's asymmetric and fails the triangle inequality; when relationships may be non-linear.
