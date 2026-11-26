// Semester 1 (Volume 1): learning outcomes per week and capstone milestones.
// Outcomes are testable: each names something a learner can do and someone could check.
import type { Assessment } from './types';

export const outcomesVol1: Record<number, string[]> = {
	1: [
		'Place a technique in the history of the field: rules, statistics, machine learning, deep learning.',
		'Turn a vague business ask into an ML problem statement with a target, a prediction point, and a decision.',
		'Write down the cost of a false positive and a false negative, and use them to set a success criterion.',
		'Set up Python, Jupyter, and the companion notebooks, and run one end to end.'
	],
	2: [
		'Compute and interpret mean, variance, and correlation, and say when correlation misleads.',
		"Apply Bayes' rule to a base-rate problem and explain the result in words.",
		'Express a linear model as matrix operations and solve least squares with NumPy.'
	],
	3: [
		'Compute a gradient by hand and with code for a small function.',
		'Implement gradient descent and diagnose a learning rate that is too large or too small.',
		'Explain what momentum and Adam change about a gradient step.'
	],
	4: [
		'Compute entropy, cross-entropy, and KL divergence for small discrete distributions.',
		'Explain why log loss is cross-entropy, and why it punishes confident wrong answers.',
		'Compute the information gain of a split.'
	],
	5: [
		'Load, reshape, and summarise a dataset with pandas, using vectorised operations.',
		'Find and handle missing values, sentinel codes, duplicates, and wrong types, and justify each choice.',
		'Build a cleaning step that can run again on new data without hand edits.'
	],
	6: [
		'Write analytical SQL with joins, CTEs, and aggregations in DuckDB.',
		'Use window functions for running totals, ranks, and period-over-period change.',
		'Answer a cohort question in SQL and check the answer against pandas.'
	],
	7: [
		'Run a structured EDA: shape, distributions, relationships, target, data quality.',
		'Spot a confounder or a Simpson-style reversal and show it with a grouped view.',
		'Choose a chart for a question and write the finding in one sentence.'
	],
	8: [
		'Name the stages of CRISP-DM and say what leaves each stage.',
		'Spot target leakage and train/serve skew in a feature list.',
		'Fit and compare linear, tree, and distance-based models against a baseline, inside a pipeline.'
	],
	9: [
		'Explain why bagging lowers variance and boosting lowers bias.',
		'Train and tune a random forest and a gradient-boosted model, and compare them with a single tree.',
		'Read feature importances and say what they do and do not show.'
	],
	10: [
		'Explain why one train/test split gives a noisy, sometimes optimistic score.',
		'Choose k-fold, stratified, grouped or time-series CV for a dataset, and justify it.',
		'Run nested CV and explain why a tuned CV score is optimistic.',
		'Write a capstone modelling plan: the CV scheme, the main metric, and the baseline, each with a reason.'
	],
	11: [
		'Engineer numeric, categorical, datetime, and cyclic features inside a leakage-safe pipeline.',
		'Target-encode a high-cardinality column without leaking the label.',
		'Compare filter, wrapper, and embedded selection, and PCA, on the same data.'
	],
	12: [
		'Compute precision, recall, F1, ROC-AUC, and PR-AUC from predictions, and choose one from error costs.',
		'Pick a decision threshold from a cost matrix instead of using 0.5.',
		'Check calibration and fix it with Platt or isotonic scaling.',
		'Research an evaluation metric beyond the chapter, build it from scratch, and show an input where it misleads.'
	],
	13: [
		'Run grid, random, and Bayesian (Optuna) searches on the same budget and compare them.',
		'Read a learning curve and say whether a model needs more or less capacity.',
		'Fit Ridge, Lasso, and Elastic Net, choose alpha by CV, and explain why Lasso zeroes weights.'
	],
	14: [
		'Cluster with k-means, Gaussian mixtures, DBSCAN, and hierarchical clustering, and say which assumptions each makes.',
		'Choose K with the elbow method and silhouette, and test whether the clusters are useful.',
		'Find anomalies with an isolation forest and report precision and recall where labels exist.'
	],
	15: [
		'Decompose a series into trend, seasonality, and residual, and test for stationarity.',
		'Fit exponential smoothing and ARIMA, and forecast with prediction intervals.',
		'Evaluate forecasts on a time-ordered split against a naive baseline, with MAE and MASE.'
	]
};

export const milestonesVol1: Record<number, string> = {
	4: 'Capstone proposal: problem statement, dataset, and success criteria',
	8: 'Capstone data report: cleaning, EDA, and a baseline',
	12: 'Capstone model report: validated models and the metric choice',
	15: 'Capstone final: notebook, report, and a five-minute talk'
};

export const assessmentVol1: Assessment = {
	quizPass: 80,
	examPass: 80,
	capstonePass: 'Meets the standard on every rubric criterion'
};
