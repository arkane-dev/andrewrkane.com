---
week: 1
title: Where data science came from, and framing the problem
---

# Course introduction

Four semesters. One book each. We start with the foundations.

Note: Welcome everyone. Cover how the course runs before any content. Leave time for setup questions at the end.

---

## What this course is

- Four semesters, 15 weeks each.
- One volume of the Field Guide per semester.
- **Semester 1:** classical data science. Framing, maths, Python and SQL, then the classical ML toolkit.
- Later semesters: modern AI, systems and performance, then applied AI domains.

Note: The book is the core text. These slides follow it closely, so missing a lecture is recoverable.

---

## How each week runs

1. **Read** the week's chapters. Online or the PDF, both free.
2. **Lecture:** these slides.
3. **Quiz:** one per chapter. Every answer is explained.
4. **Notebooks:** run the companion notebook for each chapter.
5. **Further reading:** optional, listed on the weekly plan.

---

## How you're assessed

| What | Role |
|---|---|
| Chapter quizzes | Knowledge checks and exams |
| Capstone project | Coursework |
| Book exercises | Practice. Answers are in Appendix B |

Note: Encourage students to try the exercises before looking at Appendix B. The quizzes can be retaken, so use them to find gaps.

---

## Setup

Python 3.10 or later. Then:

```bash
git clone https://github.com/arkane-dev/book-companion-notebooks
cd book-companion-notebooks
pip install -r requirements.txt
jupyter lab
```

The requirements cover the whole semester: pandas, scikit-learn, DuckDB, XGBoost, LightGBM, Optuna and more.

Note: Recommend a virtual environment (venv, uv or conda). Check everyone can open book1/ch01 before next week.

---

## The semester at a glance

| Weeks | Theme | Chapters |
|---|---|---|
| 1–4 | Framing and the maths | 1–5 |
| 5–7 | Working with data | 6–9 |
| 8–13 | Building and judging models | 10–18 |
| 14–15 | Beyond labels and over time | 19–20 |

---

# Chapter 1: History and landscape

Almost every technique in this book has a simpler ancestor.

---

## Three old fields, one new combination

- **Statistics:** inference from data under uncertainty. Since at least 1662, when Graunt and Petty studied London's mortality rolls.
- **Computer science:** systems that process information. Since Turing's 1936 machine.
- **Domain expertise:** knowing which questions matter.

What's new is all three at scale, at once, with cheap compute.

---

## Three eras

| Era | Rough dates | Core idea | Still used? |
|---|---|---|---|
| Rules and expert systems | 1950s–1980s | Hand-coded logic | Rarely |
| Statistical ML | 1980s–2010s | Learn patterns from labelled data | Dominates tabular data |
| Deep learning and foundation models | 2012–now | Scale neural nets on huge data | Dominates unstructured data |

Note: The expert-system era failed on knowledge acquisition: writing the rules by hand did not scale.

---

## Milestones worth knowing

| Year | Event | Why it matters |
|---|---|---|
| 1986 | Backpropagation popularised | Multi-layer networks become trainable |
| 2001 | Random forests | Still a strong tabular baseline |
| 2012 | AlexNet | Deep learning goes mainstream |
| 2017 | The transformer | The basis of modern LLMs |
| 2022 | ChatGPT | Conversational AI reaches everyone |

---

## The landscape today

| Role | Spends most time on |
|---|---|
| Data analyst | Describing what happened |
| Data engineer | Moving and storing data |
| Data scientist | Building predictive models |
| ML engineer | Making models work in production |
| Solutions architect | Designing systems that connect all of these |

Note: The book's reader is a generalist. The goal is to understand each area well enough to connect them, not to be the best at one.

---

## Which approach, when

| Situation | Reach for |
|---|---|
| Tabular data, clear features | XGBoost, LightGBM, random forest |
| Tabular data, decisions must be explained | Logistic regression |
| Images, audio, video | CNN or vision transformer |
| Text generation, chat, summaries | A foundation model |
| Small data, simple relationship | Linear or logistic regression |

---

## The most common mistake

Reaching for the biggest solution when a simpler one works.

- A foundation model, where a tuned XGBoost model would be cheaper, faster, more accurate and easier to explain.
- Deep learning wins on unstructured data and when the useful features aren't known in advance.
- Each approach has a ceiling. For deep learning it's compute and data.

---

## Worked example: research trends

The chapter notebook counts ML papers by year.

- Deep learning overtakes classical ML in **2015**: 933 papers to 794.
- That's three years after AlexNet.
- By 2020 it's more than 5 to 1. In 2024, 4.8 to 1.

Note: The notebook only uses Procedures 1.1–1.5: load, filter, group, derive a column, plot. A gentle start in pandas.

---

## Mental model

> Data science is applied statistics with better compute and worse theory.

- Machine learning fits functions to data.
- Deep learning is what happens when those functions get very large.
- Foundation models go further: general enough for many tasks.
- The rest is engineering.

---

# Chapter 2: Business problem framing

Write the contract before building anything.

---

## From "we want AI" to an ML task

Three steps, before touching data:

1. Understand the business goal.
2. Define the ML problem.
3. Define success in measurable terms.

Most projects skip or rush all three.

---

## Who you're working for

- **The sponsor** pays and owns the business outcome.
- **The customer** accepts the deliverable and judges it.
- **The users** touch the model's output every day.

The stated ask is almost never the right ML problem. This is a translation problem. Requirements engineering solved a version of it decades ago.

---

## Write the goal in three parts

- **Purpose:** what the project does, in plain language. "Find customers at risk of cancelling, early enough for an agent to step in."
- **Advantage:** the benefit, tied to money or a tracked metric.
- **Measurement:** a number. "1,500 prevented cancellations a month" is a measurement. "Improved retention" is not.

If nobody can state a number, the goal isn't defined yet.

---

## Five questions to define the ML problem

1. **What is the label?** Specific, measurable, tied to a real event.
2. **What is the unit of analysis?** What one row represents.
3. **What features exist at prediction time?**
4. **What is the prediction horizon?** 30 days ahead is a different problem from 3.
5. **Is ML the right tool?** Often a simple rule is enough.

---

## Accuracy misleads

95% of transactions are legitimate. A model that says "legitimate" every time:

- scores **95% accuracy**
- catches **zero fraud**

Success metrics should tie model output to business outcomes. For example: catch 80% of fraud while reviewing at most 2% of transactions.

---

## The threshold is a business decision

$$\text{Precision} = \frac{TP}{TP + FP} \qquad \text{Recall} = \frac{TP}{TP + FN}$$

- Lower the threshold: catch more, with more false alarms.
- Raise it: fewer false alarms, more misses.
- The right point depends on what each mistake costs.

---

## Problem types

| Type | Label | Use when |
|---|---|---|
| Binary classification | 0 or 1 | Predict a yes/no event |
| Regression | A number | Predict a quantity |
| Ranking | Relative order | Order items for a user |
| Clustering | None | Discover groups |
| Anomaly detection | Rare or none | Find unusual cases |
| Forecasting | Future values | Predict the next N values |

Note: Picking the wrong type builds the wrong thing. "Customer segments" sounds like clustering, but if churn labels exist, supervised classification finds segments that differ in churn rate.

---

## Three ways framing fails

- **The label problem:** the model predicts engagement. The business needed renewals. Six months, no return.
- **The leakage problem:** 99% accuracy in testing, 60% in production. A feature only existed after the customer churned.
- **The horizon problem:** churn predicted 3 days ahead. The intervention takes 5.

None of these is a modelling failure.

---

## Worked example: picking a churn threshold

- A false alarm costs \$5. A missed churner costs \$200.
- At a threshold of 0.3, the model flags nearly everyone and catches all 131 churners.
- A full sweep finds the cheapest point at **0.345**: \$9,185.
- At 0.7 it misses 123 of the 131 churners.

Note: Use this to show that the "best" threshold falls out of the cost of each error, not out of the model.

---

## Mental model

> The ML problem statement is a contract.

It fixes the target, the unit of analysis, the features available at prediction time, the horizon and the success metrics.

If any one of them is vague, the project fails. Not from bad algorithms. From misaligned expectations.

---

## Try it

A retailer says: *"We want AI to reduce stock-outs."*

In pairs, write the contract:

- the label and its horizon
- one row of data
- features you'd have at prediction time
- the success metric, as a number

Note: Ten minutes. Collect two or three versions and compare the labels people chose. Different labels mean different projects.
