---
week: 5
title: The Python stack and cleaning data
---

# Chapter 6: The Python data science ecosystem

Know which layer a problem lives in.

---

## Why the layers matter

- Every later chapter assumes this stack.
- The goal isn't memorised syntax. It's knowing which library to reach for, and why.
- A slow loop over a NumPy array is suspect on sight.
- A sklearn shape warning traces straight to array shape.

---

## The layered stack

| Layer | Library | Role |
|---|---|---|
| ML algorithms | scikit-learn, XGBoost, statsmodels | Models, preprocessing, metrics |
| Tables | pandas | Labelled tabular data |
| Charts | matplotlib, seaborn | Drawing and exploring |
| Science | scipy | Tests, optimisation |
| Arrays | NumPy | Fast numerical arrays |

Each layer builds on the one below.

---

## NumPy: fast arrays

- Python loops check types and allocate objects on every step.
- NumPy stores one type in one contiguous block, and loops in C.
- **Broadcasting** applies an operation across compatible shapes with no explicit loop.

```python
import numpy as np
x = np.arange(1_000_000)
y = x * 2          # one call, no Python loop
```

---

## pandas: labelled tables

- A **Series** is one labelled column. A **DataFrame** is a labelled table, with a type per column.
- The **index** labels every row. pandas aligns data on it automatically.
- Built on NumPy, so column operations stay vectorised.

---

## Charts: matplotlib and seaborn

- **matplotlib** draws. Precise control, every element spelled out.
- **seaborn** explores. DataFrame-aware, good defaults, statistical chart types.
- Start EDA in seaborn. Drop to matplotlib when you need a detail seaborn doesn't expose.

---

## scikit-learn: one API for everything

| Method | Does |
|---|---|
| `.fit(X, y)` | Learn from data |
| `.predict(X)` | Predict |
| `.transform(X)` | Transform, for preprocessing |
| `.score(X, y)` | Evaluate |

Learn `LogisticRegression` and you already know `RandomForestClassifier`.

---

## Worked example: the speed gap

Double one million numbers.

| Method | Time |
|---|---|
| Python list comprehension | 27.7 ms |
| NumPy | 0.24 ms |

**117 times faster**, and the gap grows with size.

---

## Worked example: Titanic in one line

Survival rate by class and sex:

| Class | Women | Men |
|---|---|---|
| First | 97% | 37% |
| Third | 50% | 14% |

Survivors paid £48.40 on average, non-survivors £22.12. A t-test gives $p \approx 6 \times 10^{-15}$.

Note: Point out that the fare gap is the class effect showing up again. A significant p-value says the difference is unlikely to be chance, not what causes it.

---

## Mental model

- **NumPy** is the raw material.
- **pandas** is the workbench.
- **matplotlib and seaborn** are the drafting table.
- **scikit-learn** is the instrument kit.

You'll use pandas and scikit-learn in nearly every project.

---

# Chapter 7: Data cleaning and wrangling

A model faithfully learns whatever corruption you give it.

---

## Why cleaning takes so long

- Surveys put cleaning at 40–80% of a data scientist's time.
- A model survives a poor hyperparameter. It doesn't survive corrupted labels.
- The fix is a repeatable loop: **find, understand, decide, validate**.

It's Boyd's OODA loop applied to data. Never treat a value before you understand why it's there.

---

## Missing values: the mechanism matters

| Mechanism | Missingness depends on | Risk |
|---|---|---|
| MCAR | Nothing | Safe to drop or impute |
| MAR | Other observed columns | Impute using those columns |
| MNAR | The missing value itself | Naive imputation is biased |

High earners skipping the income question is MNAR. Filling with the mean underestimates income.

---

## Treatments for missing data

| Strategy | When |
|---|---|
| Drop rows | Under ~5% missing, MCAR |
| Median fill | Numeric and skewed |
| Mode fill | Categorical |
| Forward fill | Time series, short gaps |
| KNN or model-based | Other columns predict the missing one |

Fit imputers on training data only, or you leak.

---

## Outliers: informative or harmful?

$$\text{IQR fence: } [\,Q_1 - 1.5\,\mathrm{IQR},\ Q_3 + 1.5\,\mathrm{IQR}\,] \qquad \text{z-score: } |z| > 3$$

- A CEO's salary is a real outlier. Removing it discards signal.
- An age of 312 is an error.
- Options: remove, cap (winsorise), transform, or flag and keep.

---

## The quiet problems

- **Duplicates:** copies in both train and test inflate accuracy.
- **Wrong types:** one `'unknown'` makes a number column text. `'10' > '9'` is `False`.
- **Encoding errors:** `São Paulo` read with the wrong encoding becomes `SÃ£o Paulo`.
- **Inconsistent categories:** `'F'`, `'female'` and `'FEMALE'` are three categories to a model.
- **Schema violations:** a negative age, `'not a date'` in a date column.

---

## Worked example: a planted mess

505 synthetic employee rows, with known defects:

- 5 exact duplicates
- `age` missing in 39 rows, with one age of 312
- 10 spellings of two gender values
- `years_exp` loaded as text
- 2 invalid dates
- 8 city names hit by an encoding error

---

## Worked example: cleaning in order

Duplicates → types → categories → encoding → outliers → missing values → validation.

- Deduplication: 505 → 500 rows.
- Encoding repair: all 7 visibly mangled cities restored.
- IQR flags only the 312. A domain cap of 16–90 states what a valid age is.
- Result: **498 clean rows** and no silent errors.

Note: The eighth encoding error landed on a plain-ASCII city name, so it was invisible. That's why understanding the cause matters more than scanning for symptoms.

---

## Cleaning is a loop

![A ring of four segments joined by arrows, running clockwise: Find, Understand, Decide, Validate. An arrow leads from Validate back to Find.](/books/classical-data-science/images/ch07/cleaning-loop.png)

Find, understand, decide, validate. Then go round again: each fix can expose the next problem.

Note: Chapter 7. Ties to the week 5 lab: the clean() function is one pass round this loop, written down.

---

## Mental model

> Data cleaning is defensive programming for a dataset.

- Every unchecked assumption is a bug waiting to surface in predictions.
- The goal isn't a perfect dataset.
- It's one where every anomaly was noticed, understood and handled on purpose.

---

## Check yourself

1. A sensor drops readings when it overheats, which happens on hot days. Which mechanism is that?
2. Why remove duplicates before splitting train and test?
3. When would you cap an outlier rather than remove it?
4. Your number column has dtype `object`. What's the likely cause?

Note: Answers: MNAR if the missing value is the high temperature itself, MAR if a recorded temperature column predicts it; duplicates across the split inflate test scores; when it's real but extreme; one non-numeric entry.
