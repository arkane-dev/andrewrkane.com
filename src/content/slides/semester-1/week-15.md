---
week: 15
title: Time series analysis
---

# Chapter 20: Time series analysis

Extrapolate the patterns, and be honest about the uncertainty.

---

## Three components

- **Trend:** the long-run direction.
- **Seasonality:** a pattern that repeats at a fixed period.
- **Residual:** what's left.

$$y = \text{trend} + \text{seasonal} + \text{residual}$$

Use a multiplicative form when the seasonal swing grows with the level.

---

## Stationarity

- A stationary series has a constant mean, variance and autocorrelation over time.
- ARIMA and its relatives assume it.
- Most real series trend, so they aren't.
- **Differencing** usually fixes it: model $y_t - y_{t-1}$ instead of $y_t$.
- Test with the augmented Dickey-Fuller (ADF) test.

---

## ACF and PACF

- **Autocorrelation (ACF)** at lag $k$: how similar $y_t$ is to $y_{t-k}$.
- **Partial autocorrelation (PACF):** the same, with shorter lags removed. The direct link only.
- They're how you choose ARIMA's orders.

---

## ARIMA($p, d, q$)

| Part | Meaning |
|---|---|
| AR($p$) | Today depends on the last $p$ values. Momentum |
| I($d$) | Difference $d$ times to make it stationary |
| MA($q$) | Today depends on the last $q$ forecast errors. Shocks that fade |

SARIMA adds the same three for the seasonal period.

---

## Exponential smoothing

- Forecast with a weighted average of the past. Weights decay exponentially.
- **Holt** adds a trend. **Holt-Winters** adds seasonality.
- Simpler than ARIMA, less tuning, often just as accurate.

---

## Forecasting as regression

- Build lag features ($y_{t-1}$, $y_{t-7}$, $y_{t-30}$) and rolling statistics.
- Fit gradient-boosted trees to predict $y_t$.
- Adds external drivers: price, weather, promotions.
- Loses ARIMA's built-in uncertainty intervals.

---

## Splitting and evaluating

- Never shuffle. Train on the past, test on the future.
- Use `TimeSeriesSplit` for cross-validation (Chapter 13).
- **Always compare with a naive baseline:** repeat the last value, or last season's value.
- MAPE breaks near zero. MASE scales errors by the naive forecast's.

---

## Worked example: stationarity

Two years of daily data: slow trend, annual season, noise.

- Raw series, ADF test: $p = 0.682$. Not stationary.
- First differences: $p \approx 3 \times 10^{-27}$. Stationary.
- Decomposition recovers the trend (about 109 → 127) and a seasonal swing of about 16.

---

## Worked example: the baseline wins

Forecast the last 28 days.

| Model | MAE | RMSE |
|---|---|---|
| ARIMA(2,1,2) | 7.228 | 8.664 |
| Naive: repeat the last value | **4.602** | **5.713** |

Over 28 days, against a yearly season and a slow trend, the series barely moves. ARIMA's extra flexibility fits noise it can't predict.

Note: Without the baseline, a plausible-looking ARIMA fit with fine diagnostics would have shipped while being worse than doing nothing. That's why Procedure 20.4 insists on it every time.

---

## Choosing a method

| Situation | Reach for |
|---|---|
| One series, clear trend and season | Exponential smoothing |
| Autocorrelation structure to exploit | ARIMA / SARIMA |
| External drivers matter | Gradient boosting on lag features |
| Many related series | A global model across all of them |
| Always | A naive baseline |

---

## Mental model

> A time series model is a weather forecaster.

- It extrapolates the patterns visible in the past.
- It should be less certain the further out it looks.
- Stationarity assumes the weather changes but the rules don't.
- A regime shift breaks the rules. Then every classical model needs refitting.

---

## The semester in one slide

- **Frame** the problem before touching data.
- **Understand and clean** the data before modelling it.
- **Validate** honestly: split first, pipelines always, test set once.
- **Choose metrics** from what each mistake costs.
- **Prefer simple** until the data proves you need more.

Next semester: modern AI.

Note: Use this to close the semester. Remind students about the capstone deadline and that every chapter quiz stays open for revision.

---

## Check yourself

1. Why does random k-fold give a misleading score on time series?
2. The ADF test gives $p = 0.4$. What do you do next?
3. Your ARIMA loses to "repeat last value". Is the model broken?
4. When would you forecast with gradient boosting instead of ARIMA?

Note: Answers: it trains on the future; difference the series and test again; not necessarily, at short horizons on slow series the naive forecast is hard to beat, so keep the baseline; when external features like price or weather drive the series.
