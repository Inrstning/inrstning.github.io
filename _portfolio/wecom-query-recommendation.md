---
title: "WeCom Smart Sheets — Proactive Analysis Query Recommendation"
excerpt: "A semantic-schema input cuts tokens from 10,819 to 1,306 (−87.9%); load testing finds a 400K TPM / 47.8 QPM / P99 20.4s operating point; revision-keyed caching cuts cache-miss load P50 to 6.21s (−32.1%)."
date: 2026-09-01
featured: true
order: 2
org: tencent
org_label: { en: "Tencent · WeCom", zh: "腾讯 · 企业微信" }
when: "2026.07 – 2026.09"
role: { en: "Strategy & serving lead", zh: "推荐策略与服务编排负责人" }
card_title: { en: "Proactive analysis query recommendation", zh: "主动分析 Query 推荐" }
summary:
  en: "Cold-start recommendation of 0–4 analysis topics from table schema, field profiles, and sample rows. A 30-case × 7-arm ablation cut prompt input from 10,819 to 1,306 tokens (−87.9%, P95 1.29s); load tests caught silent overload truncation, set a 400K TPM operating point, and revision caching cut cache-miss load P50 to 6.21s (−32.1%)."
  zh: "空白输入冷启动时，结合表结构、字段画像与样例行推荐 0–4 条分析问题。经 30 案例 × 7 组输入消融将 Token 从 10,819 压至 1,306（−87.9%，推理 P95 1.29s）；9 档压测定位静默截断导致的吞吐虚高并定出 400K TPM 稳定水位，按 Revision 失效缓存使失效场景加载 P50 降至 6.21s（−32.1%）。"
metric: { num: "400K TPM", short: { en: "stable throughput", zh: "稳定吞吐" }, label: { en: "operating point · 47.8 QPM · P99 20.4s", zh: "稳定运行点 · 47.8 QPM · P99 20.4s" } }
chips: { en: [Cold Start, Ablation, Load Testing, Caching], zh: [冷启动推荐, 输入消融, 并发压测, 缓存] }
---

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
