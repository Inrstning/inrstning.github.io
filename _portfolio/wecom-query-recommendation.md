---
title: "WeCom Smart Sheets — Proactive Analysis Query Recommendation"
excerpt: "Semantic-schema input cuts tokens **10,819 → 1,306 (−87.9%)**; load testing finds a **400K TPM / 47.8 QPM / P99 20.4s** operating point; revision-keyed caching cuts cache-miss load P50 to **6.21s (−32.1%)**."
collection: portfolio
date: 2026-09-01
---

**Role:** Recommendation strategy & service orchestration lead · **Org:** Tencent / WeCom (企业微信) · **Timeline:** 2026.07 – 2026.09

## Strategy and input ablation

- For the empty-input cold start, a single independent fast path recommends **0–4 analysis topics** from the table schema, field profiles, and sample rows.
- A 30-case × 7-arm ablation selected a semantic-schema input: average input **10,819 → 1,306 tokens (−87.9%)**, inference P95 **1.29s**, with character-budget tiers for very large tables.

## Capacity testing and admission control

- Nine-level concurrency test on 102 frozen real inputs with prefix caching disabled.
- Found that gateway overload truncated responses *without* returning 429, inflating measured throughput **5×**; defined a "successful request" metric and a caller-side concurrency gate.
- Measured the best interactive operating point: **400K TPM / 47.8 QPM / P99 20.4s**.

## Caching and pipeline optimization

- In the Node orchestration service, invalidated cache entries by change type and revision, and blocked stale write-backs with generation checks.
- Trimmed redundant data loading: cache-miss load **P50 6.21s (−32.1%)**, SQL RPCs **−48.5%**; three-stage tracing; cache-hit P50 **146 ms**.
