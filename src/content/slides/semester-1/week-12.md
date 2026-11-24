---
week: 12
title: Model evaluation
---

# Chapter 16: Model evaluation

Every metric is a choice about what to care about.

---

## The metric that answered the wrong question

- Fraud is 0.1% of transactions.
- A model that says "not fraud" every time scores **99.9% accuracy**.
- It catches zero fraud.

The metric didn't lie. It answered a question nobody asked.

---

## The confusion matrix

| | Predicted positive | Predicted negative |
|---|---|---|
| **Actually positive** | TP | FN: missed it |
| **Actually negative** | FP: false alarm | TN |

- False positive: Type I error. False negative: Type II.
- Which costs more depends on the domain. In cancer screening, a miss is catastrophic.

Every metric is a formula on this table.

---

## Classification metrics

| Metric | Formula | Use when |
|---|---|---|
| Accuracy | $\frac{TP+TN}{\text{all}}$ | Balanced classes, equal error costs |
| Precision | $\frac{TP}{TP+FP}$ | False positives are costly |
| Recall | $\frac{TP}{TP+FN}$ | False negatives are costly |
| F1 | $\frac{2PR}{P+R}$ | Both matter, classes imbalanced |

---

## Ranking metrics and log loss

- **ROC-AUC:** how well the model ranks positives above negatives, across all thresholds. 0.5 is random.
- **PR-AUC:** the same idea for precision and recall. Better for rare events, where ROC-AUC looks flattering.
- **Log loss:** scores the probabilities themselves. Lower is better.

---

## ROC and precision-recall curves

![Two plots. Left, ROC curve: the line climbs straight up to a true positive rate of about 0.8, steps right a little, rises to 1.0, then runs flat along the top. The diagonal line for a random classifier sits far below it. Right, precision-recall curve: precision stays at 1.0 until recall reaches about 0.8, dips slightly to about 0.98, then drops straight down at recall 1.0 to the no-skill baseline of 0.63.](/books/classical-data-science/images/ch16/roc-pr-curves.png)

The same model, two views. The PR curve shows the cost of finding the last positives.

Note: Chapter 16. On rare events the ROC curve looks flattering. The PR curve does not.

---

## The threshold, again

- A classifier outputs a probability. A threshold turns it into a decision.
- Lower it: more recall, less precision.
- Raise it: the reverse.
- 0.5 is a default, not an answer. Choose it from the costs (Chapter 2).

---

## Regression metrics

| Metric | Sensitive to outliers? |
|---|---|
| MSE | Yes. Used in training: smooth and differentiable |
| RMSE | Yes. Same units as the target |
| MAE | Less |
| MAPE | Less. Breaks near zero |
| $R^2$ | Moderately |

RMSE more than about twice MAE? Outliers are driving it.

---

## Calibration

- When the model says 70%, is it right 70% of the time?
- High ROC-AUC doesn't mean good calibration.
- It matters when the probability itself drives a decision: pricing, risk, triage.

| Curve shape | Fix |
|---|---|
| S-curve (common in random forests) | Isotonic or Platt scaling |
| Off the diagonal | Isotonic or Platt scaling |

---

## The business metric gap

- An ML metric isn't a business metric.
- Lower RMSE on a demand forecast doesn't maximise profit. Over-stocking and under-stocking cost different amounts.
- Ask: what does one unit of improvement in this metric get the business?

---

## Choosing a metric

| Context | Metric |
|---|---|
| Balanced, symmetric errors | Accuracy or F1 |
| Imbalanced classes | F1, PR-AUC |
| False positives expensive (spam) | Precision |
| False negatives expensive (cancer, fraud) | Recall |
| Probabilities drive decisions | Log loss + calibration |
| Rare events | PR-AUC |

---

## Worked example: breast cancer

Logistic regression, 114 test tumours.

- TN 41, FP 1, FN 1, TP 71.
- Accuracy 0.983, precision 0.986, recall 0.986, F1 0.986.
- ROC-AUC 0.995, PR-AUC 0.997, log loss 0.078.

Classes are only mildly imbalanced (37/63), so accuracy and F1 agree. That's when accuracy is acceptable.

---

## Worked example: moving the threshold

- Sweep thresholds to maximise F1.
- Best threshold: **0.366**, not 0.5.
- F1 rises from 0.9861 to 0.9931.

Even on easy data, the default isn't automatically optimal.

---

## Beyond the book: other questions, other metrics

| Question | Metrics |
|---|---|
| Has the data drifted? | PSI, KL, Jensen-Shannon, Wasserstein |
| How good is a language model? | Perplexity |
| What breaks when we swap models? | Flip rate, negative flip rate |
| Better than accuracy and F1? | MCC, Cohen's kappa, calibration error |
| Rankings and intervals? | NDCG, pinball loss, coverage |
| Is it fair across groups? | Demographic parity, equalised odds |

Note: Chapter 16 grades one classifier against known labels. Use this as the frame for the talks. Each row is a question a stakeholder might ask that precision and recall can't answer. Point out the links back: perplexity is exp(cross-entropy) from Chapter 5, and the fairness gaps are this chapter's rates computed per group.

---

## Research challenge talks

- Five minutes per pair. Three or four slides.
- What the metric is for, the demo, the failure case.
- End with when to use it instead of a Chapter 16 metric.

Listen for one thing: when would **your** capstone need this metric?

Note: Keep time strictly. A visible timer helps. After each talk, ask the class one question: "When would you use this instead of F1 or ROC-AUC?" Mark each pair done or not yet against the checklist on the challenge page.

---

## Mental model

> The confusion matrix is the ground truth. Every metric is a question asked of it.

Before choosing a metric, write down what a false positive and a false negative cost. The right metric usually becomes obvious.

---

## Check yourself

1. A spam filter's users hate losing real email. Precision or recall?
2. Why can ROC-AUC flatter a model on rare events?
3. A model has ROC-AUC 0.95 but its 80% predictions come true 50% of the time. What's wrong, and how do you fix it?
4. RMSE is 40, MAE is 12. What does that suggest?

Note: Answers: precision, false positives are the costly error; true negatives dominate the false positive rate, so the curve stays high; poor calibration, apply isotonic or Platt scaling on held-out data; a few large errors, outliers.
