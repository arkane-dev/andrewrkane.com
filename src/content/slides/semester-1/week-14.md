---
week: 14
title: Unsupervised learning
---

# Chapter 19: Unsupervised learning

No labels. What does "similar" mean here?

---

## Two tasks

- **Clustering:** group similar things without being told the groups. Customer segments, document groups.
- **Anomaly detection:** find what doesn't fit. Fraud on new accounts, intrusions, manufacturing defects.

Both depend on how you define distance or density.

---

## K-means

1. Place $K$ centroids at random.
2. Assign each point to its nearest centroid.
3. Move each centroid to the mean of its points.
4. Repeat until nothing moves.

- Fast and simple. You choose $K$.
- Assumes compact, convex, similar-sized clusters.
- Use k-means++ initialisation and scale features first.

---

## Gaussian mixture models

- Model the data as a mix of Gaussians, each with its own mean and covariance.
- Fit with expectation-maximisation.
- **Soft** assignments: each point gets a probability per cluster.
- Clusters can be elliptical, not only round.

---

## DBSCAN

- No $K$ needed. Clusters are dense regions separated by sparse ones.
- `eps`: the neighbourhood radius. `min_samples`: neighbours needed to be a core point.
- Points that belong nowhere are labelled noise (`-1`). Free outlier detection.
- Finds clusters of any shape. Struggles when densities differ.

---

## Hierarchical clustering

- Merge the closest clusters step by step. The result is a **dendrogram**.
- Cut it at any height for any number of clusters.
- Good for exploring when $K$ is unknown.
- Cost grows at least quadratically. Impractical beyond ~10,000 rows.

---

## Isolation forest

- Anomalies are few and different, so they're easy to isolate.
- Build trees that split on random features at random values.
- An anomaly ends up alone after only a few splits.
- Score: the average path length to isolation. Shorter means more anomalous.

---

## Judging clusters without labels

- There's no ground truth to check against.
- **Silhouette score** and similar metrics measure compactness and separation.
- They don't measure business usefulness.
- Choose $K$ with the elbow method and silhouette, then check the clusters make sense to someone who knows the domain.

---

## Choosing an algorithm

| Situation | Reach for |
|---|---|
| Round clusters, known $K$, large data | K-means |
| Overlapping or elliptical clusters | Gaussian mixture |
| Odd shapes, noise, unknown $K$ | DBSCAN |
| Exploring structure, smaller data | Hierarchical |
| Finding outliers | Isolation forest |

---

## Worked example: two crescents

300 points in two interleaved moons. Adjusted Rand Index (1 = perfect):

| Algorithm | ARI |
|---|---|
| K-means | 0.479 |
| Gaussian mixture | 0.479 |
| DBSCAN (`eps` = 0.3) | **0.987** |

K-means and GMM both assume each cluster is one convex blob. Crescents aren't.

Note: The GMM result is the interesting one: more flexible than k-means, same score. The problem isn't roundness, it's convexity.

---

## Worked example: finding anomalies

500 normal points plus 25 scattered outliers. Isolation forest, `contamination` = 0.05:

- Flags 27 points.
- Catches **23 of 25** real anomalies: recall 0.92.
- Precision 0.85. A few normal points sit far out by chance.

A realistic result, not a perfect one.

---

## Mental model

> Clustering is map-making. The map isn't the territory.

- There's no single correct clustering, only useful ones.
- Each algorithm draws a different map by definition.
- When the map's assumptions don't match the data's shape, you get the moons result.

---

## Check yourself

1. Why must you scale features before k-means?
2. What does DBSCAN label `-1`, and why is that useful?
3. A high silhouette score: does that make the clusters useful?
4. Which algorithm would you try on GPS points of delivery stops, with noise?

Note: Answers: distances are dominated by large-scale features; noise points, a built-in outlier list; not necessarily, it measures geometry, not business value; DBSCAN, irregular shapes and noise.
