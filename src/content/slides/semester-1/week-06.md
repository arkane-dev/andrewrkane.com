---
week: 6
title: SQL for data science
---

# Chapter 8: SQL for data science

From "I can write a WHERE clause" to "I can answer the business question".

---

## Operational SQL and analytical SQL

- Operational SQL looks things up.
- Analytical SQL answers questions over many rows: totals, ranks, growth, cohorts.
- SQL is declarative. You describe the result. The query planner decides how.
- The shift that unlocks it: think in **aggregations over groups**.

---

## GROUP BY and HAVING

```sql
SELECT category,
       SUM(amount)  AS revenue,
       AVG(amount)  AS avg_order
FROM orders
WHERE status = 'completed'
GROUP BY category
HAVING SUM(amount) > 100000;
```

- `GROUP BY` collapses each group to one row.
- `HAVING` filters after aggregating. `WHERE` filters before.

---

## CTEs: name each step

```sql
WITH completed AS (
  SELECT * FROM orders WHERE status = 'completed'
),
customer_value AS (
  SELECT customer_id, SUM(amount) AS ltv
  FROM completed GROUP BY customer_id
)
SELECT * FROM customer_value ORDER BY ltv DESC;
```

For readability, not speed. Each CTE should do one thing.

---

## Window functions

A window function keeps every row and adds a computed column.

```sql
SUM(amount) OVER (PARTITION BY customer_id ORDER BY order_date)
```

- `GROUP BY`: one row per group.
- Window function: every row, with the group's value alongside.

---

## The three families

| Family | Functions | Use for |
|---|---|---|
| Ranking | `ROW_NUMBER`, `RANK`, `DENSE_RANK`, `NTILE` | Top-N per group, quartiles |
| Offset | `LAG`, `LEAD` | Period-over-period change |
| Aggregate | `SUM`, `AVG`, `COUNT` with `OVER` | Running totals, shares of a total |

`RANK` gives 1, 1, 3. `DENSE_RANK` gives 1, 1, 2. `ROW_NUMBER` never ties.

---

## Joins for analysis

| Join | Keeps |
|---|---|
| `INNER` | Rows matching in both |
| `LEFT` | Every left row, `NULL` where no match |
| `FULL OUTER` | Every row from both sides |

`LEFT JOIN` dominates: enrich a **fact** table (orders) with **dimension** data (customers, products) without losing facts.

---

## SQL at scale

The same query that runs on a thousand rows can fail on a billion.

- **Filter early.**
- **Select only the columns you need.** Columnar stores reward this.
- **Know what drives the join.** Check the plan with `EXPLAIN`.
- Watch for a full table scan where an index scan was expected.

---

## SQL or pandas?

- **SQL** when the data lives in a database, the query joins several tables, or the data won't fit in memory.
- **pandas** for in-memory work, reshaping and plotting.
- DuckDB runs SQL directly on DataFrames. You don't have to pick one.

---

## Worked example: an e-commerce database

DuckDB, in memory: 200 customers, 50 products, 3,000 orders.

| Category | Revenue | Average order |
|---|---|---|
| Sports | \$630,003 | \$833 |
| Clothing | \$553,493 | **\$1,035** |
| Home | \$408,763 | |
| Electronics | \$344,965 | |
| Books | \$179,920 | |

Total revenue and average order value answer different questions. Pull both.

---

## Worked example: the Pareto question

What share of revenue comes from the top customers?

- A running `SUM` over customers, ordered by value, divided by `SUM(...) OVER ()`.
- 80% of revenue takes **138 of 200** customers.
- Much flatter than the classic 80/20.

Why? The synthetic data draws spend from uniform distributions. Real purchasing is heavy-tailed.

---

## Worked example: a 90-day cohort

Of customers whose first order was in Q1 2022, how many ordered again within 90 days?

- 128 of 156: **82.1%**.
- Suspiciously high. Orders were spread at random over two years.

A correct query on unrealistic data still gives a meaningless number.

Note: Make the point that the query being right is necessary, not sufficient. Always ask how the data was generated.

---

## Mental model

> SQL asks questions of sets.

1. Partition the rows into groups.
2. Optionally order within each group.
3. Then either collapse each group (`GROUP BY`) or attach a value to every row (a window).

Window functions are `GROUP BY` that keeps your rows.

---

## Check yourself

1. You need each customer's first order date on every order row. `GROUP BY` or window?
2. Why does `HAVING` exist when `WHERE` does?
3. Write the expression for month-over-month revenue change.
4. A join turns 3,000 orders into 4,200 rows. What went wrong?

Note: Answers: window, FIRST_VALUE or MIN OVER PARTITION BY customer; WHERE runs before aggregation; revenue - LAG(revenue) OVER (ORDER BY month); the dimension table has duplicate keys.
