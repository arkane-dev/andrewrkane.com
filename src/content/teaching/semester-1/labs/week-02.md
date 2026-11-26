---
week: 2
title: Penguins by the numbers
dataset: Palmer penguins (344 rows, CC0)
time: 2 to 3 hours
---

## Goal

Use descriptive statistics, Bayes' rule, and matrix algebra on a small real dataset. Check each result against what the chapter says it should show.

## Data

Measurements of three penguin species from Palmer Station, Antarctica. Published by Horst, Hill, and Gorman under CC0.

```python
import pandas as pd

penguins = pd.read_csv("https://raw.githubusercontent.com/mwaskom/seaborn-data/master/penguins.csv")
penguins = penguins.dropna()  # 11 rows have gaps. Week 5 deals with missing data properly.
penguins.head()
```

## Tasks

1. Compute the mean, median, and standard deviation of body mass for each species (Procedure 3.5). Which species is heaviest? Which varies most?
2. Compute the correlation between bill length and bill depth for all penguins. Then compute it within each species (Procedure 3.1). Explain why the sign changes.
3. Test whether flipper length is normal within one species (Procedure 3.2). Report the p-value and say what it does and does not tell you (Procedure 3.4).
4. Bayes' rule: a penguin has a flipper over 205 mm. Estimate P(Gentoo | flipper > 205 mm) from the data in two ways. First count directly. Then use Bayes' rule with P(flipper > 205 mm | Gentoo), P(Gentoo) and P(flipper > 205 mm). Check that the two agree.
5. Build the design matrix X for body mass from flipper length and bill length, with a column of ones. Solve the normal equations $\hat\beta = (X^\top X)^{-1} X^\top y$ with NumPy (Procedure 3.3). Compare with `np.linalg.lstsq` and with scikit-learn's `LinearRegression`.

## Deliverable

A notebook with the five answers. Each numeric answer gets one sentence saying what it means.

## Done when

- Task 2 shows the overall and per-species correlations side by side, with an explanation.
- Task 4's two answers match to three decimal places.
- Task 5's three methods give the same coefficients.

## Stretch

Explain why `np.linalg.lstsq` is preferred over inverting $X^\top X$ in practice. Build a case where the inverse fails: add a column equal to twice another.
