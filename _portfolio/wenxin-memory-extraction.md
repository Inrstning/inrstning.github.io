---
title: "Wenxin App — User Memory Extraction & Retrieval System"
excerpt: "Two-level profile extraction, query rewriting (81.7% effective), and BM25 + Qwen3-Embedding + Reranker hybrid retrieval (Recall@5 67.25%). Rewriting and retrieval shipped to full traffic."
date: 2026-02-01
featured: true
order: 3
org: baidu
org_label: { en: "Baidu · Wenxin App", zh: "百度 · 文心 App" }
when: "2025.12 – 2026.02"
role: { en: "Algorithm lead · shipped to production", zh: "算法负责人 · 已全量上线" }
card_title: { en: "User memory extraction & hybrid retrieval", zh: "用户记忆抽取与混合检索" }
summary:
  en: "Two-level user profile extraction, profile-aware query rewriting (81.7% effective, distilled to Qwen3-4B and shipped), and BM25 + Qwen3-Embedding + Qwen3-Reranker hybrid retrieval with hard-negative tuning (Recall@5 67.25%, shipped to full traffic)."
  zh: "搭建两级用户画像抽取与子查询改写链路（有效改写率 81.7%，蒸馏至 Qwen3-4B 上线）；采用 BM25 + Qwen3-Embedding 双路召回与 Qwen3-Reranker 精排，并用困难负样本微调向量模型（Recall@5 67.25%），现已全量上线。"
metric: { num: "67.25%", short: { en: "Recall@5", zh: "Recall@5" }, label: { en: "Recall@5 (single vector) · rewrite rate 81.7%", zh: "Recall@5（单向量）· 有效改写率 81.7%" } }
chips: { en: [BM25, Qwen3-Embedding, Reranker, Distillation], zh: [BM25, Qwen3-Embedding, Reranker, 蒸馏] }
---

## Problem

User dialog history can't be used directly for cross-session or long-context personalization. Vector retrieval over raw memory has low recall because user queries (*"recommend a restaurant"*) and stored profiles (*"user lives in Beijing"*) sit in different semantic spaces.

## What I built

**Two-level profile extraction pipeline.** Aggregates raw signals into structured profiles in two stages:
1. **L1** clusters by *"life role / scenario + decision chain"* to extract behavioral preferences.
2. **L2** infers higher-level traits (occupation, identity).

**Query-rewriting retrieval chain.** Before retrieval, a small model rewrites a user query into 0–3 profile-dimension sub-queries (*"recommend a restaurant" → "user's dietary preference" + "user's residence"*), each retrieved against the memory store. **E2E effective rewrite rate: 81.7%.**

**SFT data synthesis & model distillation (shipped).** Online query-rewriting demanded low latency, so I distilled the task into **Qwen3-4B**. Designed 8 profile categories with boundary rules to suppress hallucination, synthesized **10K SFT examples**, full-parameter fine-tuning. Injected `/no_think` to truncate CoT for latency. Built an E2E validation harness chaining rewriting → vector retrieval → suggestion generation.

**Hybrid retrieval evaluation (shipped).** Single-route vector retrieval is weak on literal entity matching; single-route BM25 generalizes poorly. Built **BM25 + Qwen3-Embedding** dual recall, fused by initial ranking, then added a **Qwen3-Reranker** cross-encoder for precision ranking. Designed a **hard-negative sampling strategy** for the embedding model.

## Results

- **Recall@5:** 67.25% (single embedding); **MRR:** 0.9643.
- **Effective query-rewrite rate:** 81.7% (end-to-end).
