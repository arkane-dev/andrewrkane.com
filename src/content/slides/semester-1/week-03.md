---
week: 3
title: Calculus and optimisation
---

# Chapter 4: Calculus and optimisation

Training a model is a search for the bottom of a valley.

---

## Training is optimisation

- A **loss function** measures how wrong the predictions are.
- Over all parameter values, the loss forms a surface. With two weights, picture terrain.
- Training searches for the lowest point.
- **Gradient descent** does the search: find the steepest way down, step, repeat.

It scales from one parameter to hundreds of billions.

---

## Derivatives and gradients

- A **derivative** is a rate of change. Velocity is the derivative of position.
- With many parameters, the **gradient** collects every partial derivative:

$$\nabla f(\mathbf{w}) = \left[ \frac{\partial f}{\partial w_1}, \frac{\partial f}{\partial w_2}, \ldots, \frac{\partial f}{\partial w_n} \right]$$

- It points uphill, in the direction of steepest ascent. So we step the other way.

---

## The update rule

$$\mathbf{w} \leftarrow \mathbf{w} - \alpha \, \nabla f(\mathbf{w})$$

- $\alpha$ is the **learning rate**: the step size.
- Repeat until the loss stops falling.

---

## The learning rate trade-off

| $\alpha$ | What happens |
|---|---|
| Too large | Overshoots. The loss oscillates or diverges |
| Too small | Converges, eventually. Wastes compute |
| Just right | Falls fast, then settles |

There's no universal right value. Read the loss curve.

---

## Loss functions define "good"

| Loss | Formula | Use for |
|---|---|---|
| MSE | $\frac{1}{N}\sum(\hat{y}-y)^2$ | Regression |
| MAE | $\frac{1}{N}\sum\lvert\hat{y}-y\rvert$ | Regression with outliers |
| Binary cross-entropy | $-[y\log\hat{y}+(1-y)\log(1-\hat{y})]$ | Binary classification |

Choosing the loss is a modelling decision, made when you design the solution.

---

## The chain rule and backpropagation

$$\frac{d}{dx}\big[f(g(x))\big] = f'(g(x)) \cdot g'(x)$$

- A neural network is functions inside functions.
- The chain rule, applied layer by layer, gives the gradient for every weight.
- That's **backpropagation**.

---

## How much data per step?

| Variant | Batch | Trade-off |
|---|---|---|
| Batch GD | All $N$ rows | Exact gradient, slow for large $N$ |
| Stochastic GD | 1 row | Fast and noisy |
| Mini-batch GD | 32–256 rows | The standard in practice |

---

## Momentum and Adam

- Plain gradient descent has no memory. It crawls across flat areas and zig-zags in narrow valleys.
- **Momentum** keeps a running velocity:

$$\mathbf{v} \leftarrow \beta \mathbf{v} + (1-\beta)\nabla f(\mathbf{w}), \qquad \mathbf{w} \leftarrow \mathbf{w} - \alpha \mathbf{v}$$

- **Adam** also scales each parameter's step by how steep that direction has been. It's the default for neural networks.

---

## When to use scipy instead

- For small, smooth problems on the full dataset, `scipy.optimize.minimize` is faster and more reliable than a hand-written loop.
- Its L-BFGS-B solver uses curvature, not only slope.
- It doesn't replace mini-batch gradient descent for neural networks. It needs exact, low-noise gradients.

---

## Convex and non-convex

- **Convex:** one bowl, one lowest point. Gradient descent with a small enough step reaches it. Logistic regression is convex.
- **Non-convex:** several valleys. Gradient descent can stop in a shallow one and think it's done.
- For large neural networks, the minima found this way tend to generalise well anyway. That's an observation, not a guarantee.

---

## A loss surface with two dips

![A 3D surface shaped like a bowl with two dips in its floor. The deeper dip is on the left. A shallower dip sits to its right, with a low ridge between them.](/books/classical-data-science/images/ch04/loss-surface-nonconvex.png)

Gradient descent rolls into the dip nearest its start. On a non-convex surface, the start decides the answer.

Note: Chapter 4. This is why random restarts and momentum exist.

---

## Worked example, stage 1: a parabola

$f(x) = x^2$, starting at $x = 3$, with $\alpha = 0.2$.

| Step | $x$ | $f(x)$ |
|---|---|---|
| 0 | 3.000 | 9.0 |
| 3 | 0.648 | 0.42 |
| 7 | 0.084 | 0.0071 |
| 20 | 0.00011 | $1.2 \times 10^{-8}$ |

Each step multiplies the distance to the minimum by $1 - 2\alpha = 0.6$.

---

## Worked example, stage 2: real regression

- 200 rows, one feature, full-batch gradient descent at $\alpha = 0.1$.
- The loss falls from 6934.10 to **406.52** by epoch 40.
- Gradient descent, the normal equations and sklearn all give $\mathbf{w} = [-0.690, 80.790]$.

Iterative search and closed-form algebra find the same optimum. Convexity guarantees it.

---

## Worked example, stage 3: three learning rates

| $\alpha$ | After 100 epochs |
|---|---|
| 0.001 | 4797.88. Nowhere near 406.52 |
| 0.1 | 406.53 by epoch 30 |
| 1.5 | Past $10^8$ by epoch 10. Diverged |

scipy's L-BFGS-B reaches the same answer in **2 iterations**.

Note: "Too small" is not a safety net. It's just slow. The scipy comparison shows why Procedure 4.3 exists.

---

## Mental model

Training is hiking downhill in the dark.

- You only know which way is down from where you stand.
- Gradient descent takes a step that way.
- The learning rate is the step size.
- Adam adapts each direction's step to how steep it has been.
- The chain rule works out "which way is down" through many layers.

---

## Check yourself

1. Your loss goes up every epoch. What do you change first?
2. Why is MSE a poor loss for classification?
3. What does backpropagation compute?
4. When would you use `scipy.optimize` over gradient descent?

Note: Answers: lower the learning rate; cross-entropy matches the Bernoulli likelihood and penalises confident mistakes hard (next week); the gradient of the loss for every weight, via the chain rule; small smooth problems that fit in memory.
