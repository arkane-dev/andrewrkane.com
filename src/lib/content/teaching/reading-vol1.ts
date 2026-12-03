// Extended reading for Semester 1 (Volume 1, Classical Data Science).
// Source draft: /development/Teaching_datascience/book/book1-reading-list-draft.md. Edit here now: this file is the live copy.
// cite: *asterisks* mark italics. chapters: the Volume 1 chapters an entry supports. url: only where a free or official copy exists.
import type { ReadingSection } from './types';

export const readingVol1: ReadingSection[] = [
	{
		id: 'core',
		title: 'Core texts',
		zh: '核心',
		intro:
			'Read these next. They cover the same ground as the book, at more depth or from another side. Start with An Introduction to Statistical Learning. Move to Murphy for the formal version.',
		groups: [
			{
				title: '',
				items: [
					{
						cite: 'James, Witten, Hastie, Tibshirani, and Taylor, *An Introduction to Statistical Learning, with Applications in Python* (Springer, 2023)',
						note: 'The closest match in level and scope. Python labs. Free online.',
						chapters: [3, 11, 12, 13, 14, 15, 16, 17, 18, 19],
						url: 'https://www.statlearning.com/',
						buy: 'https://link.amazon/B008ELz2F'
					},
					{
						cite: 'Murphy, *Probabilistic Machine Learning: An Introduction* (MIT Press, 2022)',
						note: "The formal companion. Almost every chapter's Further Reading points here. Free online.",
						chapters: [1, 3, 4, 5, 7, 11, 12, 13, 14, 15, 16, 17, 18, 19],
						url: 'https://probml.github.io/pml-book/book1.html',
						buy: 'https://link.amazon/B07mmcV6H'
					},
					{
						cite: "Géron, *Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow*, 3rd ed. (O'Reilly, 2022)",
						note: 'The code-first companion. Each method in the book, run end to end in Scikit-Learn.',
						chapters: [4, 7, 11, 12, 15, 16, 17, 18, 19],
						buy: 'https://link.amazon/B05eM8Jo6'
					},
					{
						cite: 'Burkov, *The Hundred-Page Machine Learning Book* (2019)',
						note: 'The short pass. Good for a second angle on any chapter in an evening.',
						chapters: [1, 2, 3, 4, 5, 7, 9, 10, 11, 12, 13, 15, 18, 19],
						buy: 'https://link.amazon/B0gDqNHLO'
					},
					{
						cite: 'Thakur, *Approaching (Almost) Any Machine Learning Problem* (2020)',
						note: "The practitioner's view. Cross-validation, encoding, and tuning as a Kaggle grandmaster does them. Free online from the author.",
						chapters: [2, 6, 7, 8, 9, 10, 12, 13, 14, 16, 17],
						url: 'https://github.com/abhishekkrthakur/approachingalmost',
						buy: 'https://link.amazon/B07JjUUdp'
					},
					{
						cite: 'Kuhn and Johnson, *Applied Predictive Modeling* (Springer, 2013)',
						note: 'The applied modelling book. Strong on preprocessing, resampling, and honest evaluation.',
						chapters: [7, 11, 12, 13, 14, 15, 16],
						buy: 'https://link.amazon/B0iI94SmS'
					},
					{
						cite: 'Kuhn and Johnson, *Feature Engineering and Selection* (CRC, 2019)',
						note: 'The full treatment of Chapters 14 and 15. Free online.',
						chapters: [7, 14, 15],
						url: 'https://www.feat.engineering/',
						buy: 'https://link.amazon/B0gjbVcW8'
					},
					{
						cite: "Provost and Fawcett, *Data Science for Business* (O'Reilly, 2013)",
						note: 'The business side. Framing, expected value, and evaluation in terms a sponsor cares about.',
						chapters: [2, 10, 16],
						buy: 'https://link.amazon/B0hfwPqyI'
					},
					{
						cite: "McKinney, *Python for Data Analysis*, 3rd ed. (O'Reilly, 2022)",
						note: 'pandas from its author. Free online.',
						chapters: [6, 7, 9],
						url: 'https://wesmckinney.com/book/',
						buy: 'https://link.amazon/B0bIUQQiU'
					},
					{
						cite: 'Hyndman and Athanasopoulos, *Forecasting: Principles and Practice*, 3rd ed. (OTexts, 2021)',
						note: 'The standard modern forecasting text. Free online.',
						chapters: [20],
						url: 'https://otexts.com/fpp3/',
						buy: 'https://link.amazon/A04Ly0WhV'
					}
				]
			},
			{
				title: 'Visual companions',
				items: [
					{
						cite: '3Blue1Brown, "Essence of Linear Algebra" (video series)',
						note: 'Geometric intuition for transposes, matrix products, and eigenvectors.',
						chapters: [3],
						url: 'https://www.3blue1brown.com/topics/linear-algebra'
					},
					{
						cite: '3Blue1Brown, "Backpropagation" (video)',
						note: 'The chain rule at work inside a neural network.',
						chapters: [4],
						url: 'https://www.3blue1brown.com/lessons/backpropagation'
					},
					{
						cite: 'Karpathy, "The spelled-out intro to neural networks and backpropagation: building micrograd" (video, 2022)',
						note: 'Chapter 4. Starts from rise over run to show what a derivative measures, then builds backpropagation from scratch in Python.',
						chapters: [4],
						url: 'https://www.youtube.com/watch?v=VMj-3S1tku0'
					},
					{
						cite: 'Goh, "Why Momentum Really Works", *Distill* (2017)',
						note: 'Chapter 4.',
						chapters: [4],
						url: 'https://distill.pub/2017/momentum/'
					},
					{
						cite: 'Olah, "Visual Information Theory", colah.github.io (2015)',
						note: 'Chapter 5.',
						chapters: [5],
						url: 'https://colah.github.io/posts/2015-09-Visual-Information/'
					},
					{
						cite: 'Wattenberg, Viégas, and Johnson, "How to Use t-SNE Effectively", *Distill* (2016)',
						note: 'Chapter 15. The book calls it essential before trusting a t-SNE plot.',
						chapters: [15],
						url: 'https://distill.pub/2016/misread-tsne/'
					}
				]
			}
		]
	},
	{
		id: 'deep',
		title: 'Deep dives',
		zh: '深入',
		intro: 'Grouped by area. Each one goes much deeper than the book does.',
		groups: [
			{
				title: 'Maths, statistics, and information theory',
				items: [
					{
						cite: 'Hastie, Tibshirani, and Friedman, *The Elements of Statistical Learning*, 2nd ed. (Springer, 2009)',
						note: 'The graduate version of the core texts. Chapters 3, 11–19. Free online.',
						chapters: [3, 11, 12, 13, 14, 15, 16, 17, 18, 19],
						url: 'https://hastie.su.domains/ElemStatLearn/',
						buy: 'https://link.amazon/B0eRaPZ5n'
					},
					{
						cite: 'Bishop, *Pattern Recognition and Machine Learning* (Springer, 2006)',
						note: 'The probabilistic view. Priors as regularisers (Chapter 18) start here.',
						chapters: [18],
						buy: 'https://link.amazon/B0gJ5g7le'
					},
					{
						cite: 'Murphy, *Probabilistic Machine Learning: Advanced Topics* (MIT Press, 2023)',
						note: 'State-space models under ARIMA and exponential smoothing (Chapter 20), and much more.',
						chapters: [20],
						url: 'https://probml.github.io/pml-book/book2.html',
						buy: 'https://link.amazon/B01iGxc0B'
					},
					{
						cite: 'Wasserman, *All of Statistics* (Springer, 2004)',
						note: 'Estimation, testing, and the bootstrap, fast and rigorous. Chapter 3.',
						chapters: [3],
						buy: 'https://link.amazon/B0cuvkdKB'
					},
					{
						cite: 'Strang, *Linear Algebra and Learning from Data* (Wellesley-Cambridge, 2019)',
						note: 'Linear algebra aimed at machine learning: SVD, PCA, least squares. Chapters 3, 15.',
						chapters: [3, 15],
						buy: 'https://link.amazon/B0fzlGAqb'
					},
					{
						cite: 'Humpherys, Jarvis, and Evans, *Foundations of Applied Mathematics, Volume 1* (SIAM, 2017)',
						note: "Vector spaces built from axioms. The contrast with Chapter 3's concrete start.",
						chapters: [3],
						buy: 'https://link.amazon/B04Vl6Epm'
					},
					{
						cite: 'Boyd and Vandenberghe, *Convex Optimization* (Cambridge, 2004)',
						note: 'The theory behind why some losses are easy to minimise. Chapters 4, 18. Free online.',
						chapters: [4, 18],
						url: 'https://web.stanford.edu/~boyd/cvxbook/',
						buy: 'https://link.amazon/B0iWiGCcF'
					},
					{
						cite: 'Cover and Thomas, *Elements of Information Theory*, 2nd ed. (Wiley, 2006)',
						note: 'The standard text. Entropy, KL divergence, and mutual information in full. Chapter 5.',
						chapters: [5],
						buy: 'https://link.amazon/B033hQIRN'
					},
					{
						cite: 'MacKay, *Information Theory, Inference, and Learning Algorithms* (Cambridge, 2003)',
						note: 'Information theory and inference in one book, with good exercises. Chapter 5. Free online.',
						chapters: [5],
						url: 'https://www.inference.org.uk/itila/',
						buy: 'https://link.amazon/B0dtDYLp5'
					},
					{
						cite: 'Shannon, "A Mathematical Theory of Communication", *Bell System Technical Journal* (1948)',
						note: 'The source of Chapter 5. Readable.',
						chapters: [5],
						url: 'https://doi.org/10.1002/j.1538-7305.1948.tb01338.x'
					},
					{
						cite: 'Kullback and Leibler, "On Information and Sufficiency", *Annals of Mathematical Statistics* (1951)',
						note: 'Where KL divergence comes from. Chapter 5.',
						chapters: [5],
						url: 'https://doi.org/10.1214/aoms/1177729694'
					}
				]
			},
			{
				title: 'Data, SQL, and exploration',
				items: [
					{
						cite: 'Wickham, "Tidy Data", *Journal of Statistical Software* 59(10) (2014)',
						note: "The shape that Chapter 7's cleaning aims for, named and defined.",
						chapters: [7],
						url: 'https://www.jstatsoft.org/article/view/v059i10'
					},
					{
						cite: 'Little and Rubin, *Statistical Analysis with Missing Data*, 3rd ed. (Wiley, 2019)',
						note: 'The source of MCAR, MAR, and MNAR. Chapter 7.',
						chapters: [7],
						buy: 'https://link.amazon/B0aOPubL0'
					},
					{
						cite: 'van Buuren, *Flexible Imputation of Missing Data*, 2nd ed. (CRC, 2018)',
						note: 'Multiple imputation in practice. Chapter 7. Free online.',
						chapters: [7],
						url: 'https://stefvanbuuren.name/fimd/',
						buy: 'https://link.amazon/B0aSzwVpW'
					},
					{
						cite: "Beaulieu, *Learning SQL*, 3rd ed. (O'Reilly, 2020)",
						note: 'The SQL-only reference. Chapter 8.',
						chapters: [8],
						buy: 'https://link.amazon/B09PM48j5'
					},
					{
						cite: 'Tukey, *Exploratory Data Analysis* (Addison-Wesley, 1977; Pearson classic reissue, 2019)',
						note: 'The book that named EDA. Chapter 9.',
						chapters: [9],
						url: 'https://archive.org/details/exploratorydataa0000tuke_7616/page/n5/mode/2up',
						buy: 'https://link.amazon/B04G7HCtW'
					},
					{
						cite: 'Anscombe, "Graphs in Statistical Analysis", *The American Statistician* 27(1) (1973)',
						note: 'Anscombe\'s quartet. Chapter 9\'s "always visualise" rule in four plots.',
						chapters: [9],
						url: 'https://doi.org/10.1080/00031305.1973.10478966'
					},
					{
						cite: 'Bickel, Hammel, and O\'Connell, "Sex Bias in Graduate Admissions: Data from Berkeley", *Science* (1975)',
						note: "The classic Simpson's paradox case. Chapter 9.",
						chapters: [9],
						url: 'https://doi.org/10.1126/science.187.4175.398'
					}
				]
			},
			{
				title: 'Framing and the lifecycle',
				items: [
					{
						cite: 'Robertson, Robertson, and Reed, *Mastering the Requirements Process*, 4th ed. (Addison-Wesley, 2024)',
						note: "Chapter 2's goal-writing method comes from requirements engineering. This is that field's standard reference.",
						chapters: [2],
						buy: 'https://link.amazon/B045a5UwZ'
					},
					{
						cite: 'Wirth and Hipp, "CRISP-DM: Towards a Standard Process Model for Data Mining" (2000)',
						note: 'The most cited process model. Chapter 10.',
						chapters: [10]
					},
					{
						cite: 'Data Science Process Alliance, "What is TDSP?"',
						note: "Microsoft's Team Data Science Process, explained. The closest published match to Chapter 10's stages.",
						chapters: [10],
						url: 'https://www.datascience-pm.com/tdsp/'
					},
					{
						cite: 'Kaufman, Rosset, Perlich, and Stitelman, "Leakage in Data Mining: Formulation, Detection, and Avoidance", *ACM TKDD* 6(4) (2012)',
						note: 'Leakage defined and sorted into types. Chapters 2, 7, 10, 14, 20 all warn about it.',
						chapters: [2, 7, 10, 14, 20],
						url: 'https://doi.org/10.1145/2382577.2382579'
					},
					{
						cite: 'Gama et al., "A Survey on Concept Drift Adaptation", *ACM Computing Surveys* (2014)',
						note: "What happens after Chapter 10's deployment stage. Also Chapter 20.",
						chapters: [10, 20],
						url: 'https://doi.org/10.1145/2523813'
					}
				]
			},
			{
				title: 'Models and ensembles',
				items: [
					{
						cite: 'Breiman, "Random Forests", *Machine Learning* 45 (2001)',
						note: 'The original paper. Chapter 12.',
						chapters: [12],
						url: 'https://doi.org/10.1023/A:1010933404324'
					},
					{
						cite: 'Friedman, "Greedy Function Approximation: A Gradient Boosting Machine", *Annals of Statistics* 29(5) (2001)',
						note: 'Where gradient boosting comes from. Chapter 12.',
						chapters: [12],
						url: 'https://doi.org/10.1214/aos/1013203451'
					},
					{
						cite: 'Chen and Guestrin, "XGBoost: A Scalable Tree Boosting System", KDD (2016)',
						note: 'The engineering behind the speed. Chapter 12.',
						chapters: [12],
						url: 'https://arxiv.org/abs/1603.02754'
					},
					{
						cite: 'Ke et al., "LightGBM: A Highly Efficient Gradient Boosting Decision Tree", NeurIPS (2017)',
						note: 'Chapter 12.',
						chapters: [12],
						url: 'https://proceedings.neurips.cc/paper/2017/hash/6449f44a102fde848669bdd9eb6b76fa-Abstract.html'
					},
					{
						cite: 'Prokhorenkova et al., "CatBoost: Unbiased Boosting with Categorical Features", NeurIPS (2018)',
						note: 'The third major library. Its handling of categories links Chapters 12 and 14.',
						chapters: [12, 14],
						url: 'https://arxiv.org/abs/1706.09516'
					},
					{
						cite: 'Wolpert, "Stacked Generalization", *Neural Networks* 5(2) (1992)',
						note: 'The stacking paper. Chapter 12.',
						chapters: [12],
						url: 'https://doi.org/10.1016/S0893-6080(05)80023-1'
					},
					{
						cite: 'Wolpert, "The Lack of A Priori Distinctions Between Learning Algorithms", *Neural Computation* 8(7) (1996), and Wolpert and Macready, "No Free Lunch Theorems for Optimization", *IEEE Transactions on Evolutionary Computation* 1(1) (1997)',
						note: 'Chapter 11 says to read them for how narrow the claim is.',
						chapters: [11],
						url: 'https://doi.org/10.1162/neco.1996.8.7.1341'
					},
					{
						cite: 'Grinsztajn, Oyallon, and Varoquaux, "Why Do Tree-Based Models Still Outperform Deep Learning on Typical Tabular Data?", NeurIPS Datasets and Benchmarks (2022)',
						note: "Evidence for the book's tabular-first stance. Chapters 11, 12.",
						chapters: [11, 12],
						url: 'https://arxiv.org/abs/2207.08815'
					},
					{
						cite: 'Lundberg and Lee, "A Unified Approach to Interpreting Model Predictions", NeurIPS (2017)',
						note: 'The SHAP paper. Chapter 12.',
						chapters: [12],
						url: 'https://arxiv.org/abs/1705.07874'
					},
					{
						cite: 'Molnar, *Interpretable Machine Learning*, 3rd ed. (2025)',
						note: 'Model explanation methods, one per chapter. Chapters 12, 16. Free online.',
						chapters: [12, 16],
						url: 'https://christophm.github.io/interpretable-ml-book/',
						buy: 'https://link.amazon/B00AKCSqE'
					}
				]
			},
			{
				title: 'Validation, evaluation, and tuning',
				items: [
					{
						cite: 'Varma and Simon, "Bias in Error Estimation When Using Cross-Validation for Model Selection", *BMC Bioinformatics* 7 (2006)',
						note: 'Why nested cross-validation exists. Chapter 13.',
						chapters: [13],
						url: 'https://doi.org/10.1186/1471-2105-7-91'
					},
					{
						cite: 'Cawley and Talbot, "On Over-fitting in Model Selection and Subsequent Selection Bias in Performance Evaluation", *JMLR* 11 (2010)',
						note: 'The same problem, measured. Chapters 13, 17.',
						chapters: [13, 17],
						url: 'https://jmlr.org/papers/v11/cawley10a.html'
					},
					{
						cite: 'Davis and Goadrich, "The Relationship Between Precision-Recall and ROC Curves", ICML (2006)',
						note: 'Chapter 16.',
						chapters: [16],
						url: 'https://doi.org/10.1145/1143844.1143874'
					},
					{
						cite: 'Saito and Rehmsmeier, "The Precision-Recall Plot Is More Informative than the ROC Plot When Evaluating Binary Classifiers on Imbalanced Datasets", *PLOS ONE* (2015)',
						note: 'The applied follow-up to Davis and Goadrich. Chapter 16.',
						chapters: [16],
						url: 'https://doi.org/10.1371/journal.pone.0118432'
					},
					{
						cite: 'Niculescu-Mizil and Caruana, "Predicting Good Probabilities with Supervised Learning", ICML (2005)',
						note: 'Calibration, Platt scaling, and isotonic regression compared. Chapter 16.',
						chapters: [16],
						url: 'https://doi.org/10.1145/1102351.1102430'
					},
					{
						cite: 'Bergstra and Bengio, "Random Search for Hyper-Parameter Optimization", *JMLR* 13 (2012)',
						note: "Chapter 17's default.",
						chapters: [17],
						url: 'https://jmlr.org/papers/v13/bergstra12a.html'
					},
					{
						cite: 'Snoek, Larochelle, and Adams, "Practical Bayesian Optimization of Machine Learning Algorithms", NeurIPS (2012)',
						note: 'The paper that made Bayesian optimisation practical. Chapter 17.',
						chapters: [17],
						url: 'https://arxiv.org/abs/1206.2944'
					},
					{
						cite: 'Li et al., "Hyperband: A Novel Bandit-Based Approach to Hyperparameter Optimization", *JMLR* 18 (2018)',
						note: 'Early stopping as a search strategy. Chapter 17.',
						chapters: [17],
						url: 'https://jmlr.org/papers/v18/16-558.html'
					},
					{
						cite: 'Akiba et al., "Optuna: A Next-generation Hyperparameter Optimization Framework", KDD (2019)',
						note: "The library Chapter 17's procedures build on. TPE and pruning come from here.",
						chapters: [17],
						url: 'https://arxiv.org/abs/1907.10902'
					}
				]
			},
			{
				title: 'Features and dimensionality',
				items: [
					{
						cite: "Zheng and Casari, *Feature Engineering for Machine Learning* (O'Reilly, 2018)",
						note: 'A full book on Chapter 14.',
						chapters: [14],
						buy: 'https://link.amazon/B0fQXWOtx'
					},
					{
						cite: 'Hughes, *Strategic Database Marketing*, 4th ed. (McGraw-Hill, 2012)',
						note: 'The source of RFM features, first published in 1994. Chapter 14.',
						chapters: [14],
						buy: 'https://link.amazon/B06hyDpCg'
					},
					{
						cite: 'Guyon and Elisseeff, "An Introduction to Variable and Feature Selection", *JMLR* 3 (2003)',
						note: 'Filters, wrappers, and embedded methods, from the people who set the terms. Chapter 15.',
						chapters: [15],
						url: 'https://jmlr.org/papers/v3/guyon03a.html'
					},
					{
						cite: 'van der Maaten and Hinton, "Visualizing Data using t-SNE", *JMLR* 9 (2008)',
						note: 'The t-SNE paper. Chapter 15.',
						chapters: [15],
						url: 'https://jmlr.org/papers/v9/vandermaaten08a.html'
					},
					{
						cite: 'McInnes, Healy, and Melville, "UMAP: Uniform Manifold Approximation and Projection for Dimension Reduction", arXiv:1802.03426 (2018)',
						note: 'The UMAP paper. Chapters 15, 19. The book also names the UMAP docs\' "How UMAP Works".',
						chapters: [15, 19],
						url: 'https://arxiv.org/abs/1802.03426'
					}
				]
			},
			{
				title: 'Regularisation',
				items: [
					{
						cite: 'Hoerl and Kennard, "Ridge Regression: Biased Estimation for Nonorthogonal Problems", *Technometrics* 12(1) (1970)',
						note: 'The ridge paper.',
						chapters: [18],
						url: 'https://doi.org/10.1080/00401706.1970.10488634'
					},
					{
						cite: 'Tibshirani, "Regression Shrinkage and Selection via the Lasso", *JRSS B* 58(1) (1996)',
						note: 'The lasso paper.',
						chapters: [18],
						url: 'https://doi.org/10.1111/j.2517-6161.1996.tb02080.x'
					},
					{
						cite: 'Zou and Hastie, "Regularization and Variable Selection via the Elastic Net", *JRSS B* 67(2) (2005)',
						note: 'The elastic net paper.',
						chapters: [18],
						url: 'https://doi.org/10.1111/j.1467-9868.2005.00503.x'
					},
					{
						cite: 'Hastie, Tibshirani, and Wainwright, *Statistical Learning with Sparsity* (CRC, 2015)',
						note: 'The lasso and its family in one book. Free online.',
						chapters: [18],
						url: 'https://hastie.su.domains/StatLearnSparsity/',
						buy: 'https://link.amazon/B0eJa6Kob'
					}
				]
			},
			{
				title: 'Unsupervised learning',
				items: [
					{
						cite: 'Arthur and Vassilvitskii, "k-means++: The Advantages of Careful Seeding", SODA (2007)',
						note: 'The default initialisation in Scikit-Learn.',
						chapters: [19],
						url: 'https://theory.stanford.edu/~sergei/papers/kMeansPP-soda.pdf'
					},
					{
						cite: 'Ester, Kriegel, Sander, and Xu, "A Density-Based Algorithm for Discovering Clusters in Large Spatial Databases with Noise", KDD (1996)',
						note: 'The DBSCAN paper.',
						chapters: [19],
						url: 'https://cdn.aaai.org/KDD/1996/KDD96-037.pdf'
					},
					{
						cite: 'Rousseeuw, "Silhouettes: A Graphical Aid to the Interpretation and Validation of Cluster Analysis", *Journal of Computational and Applied Mathematics* 20 (1987)',
						note: 'The silhouette score. Chapters 15, 19.',
						chapters: [15, 19],
						url: 'https://doi.org/10.1016/0377-0427(87)90125-7'
					},
					{
						cite: 'Liu, Ting, and Zhou, "Isolation Forest", ICDM (2008)',
						note: 'The full algorithm and its cost. Chapters 7, 19.',
						chapters: [7, 19],
						url: 'https://doi.org/10.1109/ICDM.2008.17'
					}
				]
			},
			{
				title: 'Time series',
				items: [
					{
						cite: 'Box, Jenkins, Reinsel, and Ljung, *Time Series Analysis: Forecasting and Control*, 5th ed. (Wiley, 2015)',
						note: 'The rigorous Box-Jenkins treatment.',
						chapters: [20],
						buy: 'https://link.amazon/B0dbXGf2e'
					},
					{
						cite: 'Holt, "Forecasting Seasonals and Trends by Exponentially Weighted Moving Averages" (1957), and Winters, "Forecasting Sales by Exponentially Weighted Moving Averages", *Management Science* (1960)',
						note: 'The two papers behind Holt-Winters.',
						chapters: [20],
						url: 'https://doi.org/10.1016/j.ijforecast.2003.09.015'
					},
					{
						cite: 'Cleveland, Cleveland, McRae, and Terpenning, "STL: A Seasonal-Trend Decomposition Procedure Based on Loess", *Journal of Official Statistics* 6(1) (1990)',
						note: 'The decomposition most tools use.',
						chapters: [20]
					},
					{
						cite: 'Hyndman and Koehler, "Another Look at Measures of Forecast Accuracy", *International Journal of Forecasting* 22(4) (2006)',
						note: 'Why MAPE misleads, and where MASE comes from.',
						chapters: [20],
						url: 'https://doi.org/10.1016/j.ijforecast.2006.03.001'
					},
					{
						cite: 'Bergmeir, Hyndman, and Koo, "A Note on the Validity of Cross-Validation for Evaluating Autoregressive Time Series Prediction", *Computational Statistics and Data Analysis* 120 (2018)',
						note: 'When ordinary k-fold is safe for time series. A useful counterpoint to Chapters 13 and 20.',
						chapters: [13, 20],
						url: 'https://doi.org/10.1016/j.csda.2017.11.003'
					},
					{
						cite: 'Makridakis, Spiliotis, and Assimakopoulos, "The M4 Competition: 100,000 Time Series and 61 Forecasting Methods", *International Journal of Forecasting* 36(1) (2020)',
						note: 'What wins at scale, statistical and ML methods side by side.',
						chapters: [20],
						url: 'https://doi.org/10.1016/j.ijforecast.2019.04.014'
					},
					{
						cite: 'Taylor and Letham, "Forecasting at Scale", *The American Statistician* 72(1) (2018)',
						note: 'The Prophet paper. Chapter 20 names Prophet.',
						chapters: [20],
						url: 'https://doi.org/10.1080/00031305.2017.1380080'
					}
				]
			}
		]
	},
	{
		id: 'general',
		title: 'General reading',
		zh: '博览',
		intro: 'Other views, other fields, and the wider picture.',
		groups: [
			{
				title: 'Other views on modelling',
				items: [
					{
						cite: 'Breiman, "Statistical Modeling: The Two Cultures", *Statistical Science* 16(3) (2001)',
						note: 'Prediction versus explanation, argued by the inventor of random forests. Read the replies too.',
						chapters: [],
						url: 'https://doi.org/10.1214/ss/1009213726'
					},
					{
						cite: 'Shmueli, "To Explain or to Predict?", *Statistical Science* 25(3) (2010)',
						note: 'The same split, made precise.',
						chapters: [],
						url: 'https://arxiv.org/abs/1101.0891'
					},
					{
						cite: 'Hand, "Classifier Technology and the Illusion of Progress", *Statistical Science* 21(1) (2006)',
						note: 'Why simple models often hold up as well as complex ones in practice.',
						chapters: [],
						url: 'https://arxiv.org/abs/math/0606441'
					},
					{
						cite: 'Domingos, "A Few Useful Things to Know About Machine Learning", *Communications of the ACM* (2012)',
						note: 'ML intuition in one essay. Chapter 1.',
						chapters: [1],
						url: 'https://doi.org/10.1145/2347736.2347755'
					},
					{
						cite: 'Wickham, Çetinkaya-Rundel, and Grolemund, "Introduction", *R for Data Science*, 2nd ed. (O\'Reilly, 2023)',
						note: "The data science process as a loop: import, tidy, explore, communicate. An iterative framing to read against Chapter 2's sequence. Free online.",
						chapters: [2],
						url: 'https://r4ds.hadley.nz/intro'
					},
					{
						cite: 'Pearl and Mackenzie, *The Book of Why* (Basic Books, 2018)',
						note: "Causation, which the book's predictive methods don't claim to give.",
						chapters: [],
						buy: 'https://link.amazon/B012hrj0m'
					},
					{
						cite: 'Sayama, *Introduction to the Modeling and Analysis of Complex Systems* (2024)',
						note: 'Machine learning placed inside the wider study of complex systems. Chapter 1.',
						chapters: [1],
						url: 'https://open.umn.edu/opentextbooks/textbooks/233',
						buy: 'https://link.amazon/B03nzL7Rx'
					}
				]
			},
			{
				title: 'Statistics, numbers, and judgement',
				items: [
					{
						cite: 'Spiegelhalter, *The Art of Statistics* (Pelican, 2019)',
						note: 'Statistical thinking without the formulas.',
						chapters: [],
						buy: 'https://link.amazon/B00UGjP2t'
					},
					{
						cite: 'Silver, *The Signal and the Noise* (Penguin, 2012)',
						note: 'Forecasting across fields, and why most of it fails.',
						chapters: [],
						buy: 'https://link.amazon/B0gMuUZqC'
					},
					{
						cite: 'Kahneman, *Thinking, Fast and Slow* (2011)',
						note: 'The biases that EDA and validation exist to catch.',
						chapters: [],
						buy: 'https://link.amazon/B03qv6bO3'
					},
					{
						cite: 'Huff, *How to Lie with Statistics* (1954)',
						note: 'Short and old, and still right.',
						chapters: [],
						buy: 'https://link.amazon/B0c5Wj9Zu'
					},
					{
						cite: 'Tufte, *The Visual Display of Quantitative Information*, 2nd ed. (Graphics Press, 2001)',
						note: 'The case for honest, dense charts. Chapter 9.',
						chapters: [9],
						buy: 'https://link.amazon/B0j3uixPy'
					},
					{
						cite: 'Muller, *The Tyranny of Metrics* (Princeton, 2018)',
						note: 'What happens when a metric becomes a target. Chapters 2, 16.',
						chapters: [2, 16],
						buy: 'https://link.amazon/B07zOyn0y'
					},
					{
						cite: 'Chu-Carroll, *Good Math* (Pragmatic, 2013)',
						note: 'A narrative tour of the maths under Chapter 3.',
						chapters: [3],
						buy: 'https://link.amazon/B0g2i2iJr'
					}
				]
			},
			{
				title: 'Production and systems',
				items: [
					{
						cite: 'Sculley et al., "Hidden Technical Debt in Machine Learning Systems", NeurIPS (2015)',
						note: 'Why the model is the small part. Chapter 10.',
						chapters: [10],
						url: 'https://proceedings.neurips.cc/paper/2015/hash/86df7dcfd896fcaf2674f757a2463eba-Abstract.html'
					},
					{
						cite: "Huyen, *Designing Machine Learning Systems* (O'Reilly, 2022)",
						note: "Chapter 10's later stages, in full.",
						chapters: [10],
						buy: 'https://link.amazon/B0edWZVl2'
					},
					{
						cite: 'Kohavi, Tang, and Xu, *Trustworthy Online Controlled Experiments* (Cambridge, 2020)',
						note: 'How to prove a model helped after it ships. Chapters 2, 10.',
						chapters: [2, 10],
						buy: 'https://link.amazon/B0eJpIoq8'
					},
					{
						cite: "Kleppmann and Riccomini, *Designing Data-Intensive Applications*, 2nd ed. (O'Reilly, 2026)",
						note: "The data systems under Chapter 8's queries.",
						chapters: [8],
						buy: 'https://link.amazon/B0054JyU0'
					},
					{
						cite: 'Mitchell et al., "Model Cards for Model Reporting", FAT* (2019)',
						note: 'How to write down what a model is for. Chapter 10.',
						chapters: [10],
						url: 'https://arxiv.org/abs/1810.03993'
					}
				]
			},
			{
				title: 'Responsible practice',
				items: [
					{
						cite: "O'Neil, *Weapons of Math Destruction* (Crown, 2016)",
						note: 'What goes wrong when models score people.',
						chapters: [],
						buy: 'https://link.amazon/B0aWJdSLB'
					},
					{
						cite: 'Barocas, Hardt, and Narayanan, *Fairness and Machine Learning* (MIT Press, 2023)',
						note: 'The standard text. Free online.',
						chapters: [],
						url: 'https://fairmlbook.org/',
						buy: 'https://link.amazon/B09HgxaLu'
					},
					{
						cite: 'Rudin, "Stop Explaining Black Box Machine Learning Models for High Stakes Decisions and Use Interpretable Models Instead", *Nature Machine Intelligence* (2019)',
						note: "A counterpoint to Chapter 12's SHAP section.",
						chapters: [12],
						url: 'https://arxiv.org/abs/1811.10154'
					}
				]
			},
			{
				title: 'History and context',
				items: [
					{
						cite: 'Vaswani et al., "Attention Is All You Need", NeurIPS (2017)',
						note: 'Where Volume 2 picks up. Chapter 1.',
						chapters: [1],
						url: 'https://arxiv.org/abs/1706.03762'
					},
					{
						cite: 'Royce, "Managing the Development of Large Software Systems" (1970)',
						note: 'Credited as the origin of "waterfall", a word Royce never used. Worth reading for what he warned about. Chapter 10.',
						chapters: [10]
					},
					{
						cite: 'The Agile Manifesto (2001)',
						note: 'Chapter 10.',
						chapters: [10],
						url: 'https://agilemanifesto.org/'
					}
				]
			},
			{
				title: 'Reference docs',
				items: [
					{
						cite: 'NumPy quickstart',
						note: 'Short and precise on broadcasting.',
						chapters: [6],
						url: 'https://numpy.org/doc/stable/user/quickstart.html'
					},
					{
						cite: 'pandas, "10 Minutes to pandas"',
						note: 'Short and precise on index alignment.',
						chapters: [6],
						url: 'https://pandas.pydata.org/docs/user_guide/10min.html'
					},
					{
						cite: 'DuckDB documentation',
						note: 'Chapter 8. The engine behind every listing.',
						chapters: [8],
						url: 'https://duckdb.org/docs/'
					},
					{
						cite: 'seaborn example gallery',
						note: 'Chapter 9 and Appendix A.',
						chapters: [9],
						url: 'https://seaborn.pydata.org/examples/index.html'
					},
					{
						cite: 'Procida, "Diataxis" (2020)',
						note: 'The documentation framework the chapter anatomy is adapted from. Preface.',
						chapters: [],
						url: 'https://diataxis.fr/'
					}
				]
			}
		]
	}
];
