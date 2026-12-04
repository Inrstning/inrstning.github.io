---
title: "Wenxin App — GRPO-based Follow-up Suggestion (SUG) Optimization"
excerpt: "Click-preference reward model plus GRPO on verl over 130K online samples for Qwen3-1.7B: high-quality rate 78.91% → 96.00%, blind-eval win rate 65.66% vs. 34.34% (+91% relative)."
date: 2026-06-01
featured: true
order: 4
org: baidu
org_label: { en: "Baidu · Wenxin App", zh: "百度 · 文心 App" }
when: "2026.02 – 2026.06"
role: { en: "Algorithm lead · verl + Qwen3-1.7B", zh: "算法负责人 · verl + Qwen3-1.7B" }
card_title: { en: "GRPO-based follow-up suggestion (SUG)", zh: "追问建议（SUG）GRPO 优化" }
summary:
  en: "Trained a click-preference reward model (54% ranking accuracy) with multi-level negatives, then ran GRPO on verl over 130K online samples for Qwen3-1.7B. Multiplicative format, QC, and preference rewards prevented reward hacking and lifted high-quality rate from 78.91% to 96.00%."
  zh: "通过多级负采样与混合排序损失训练点击偏好奖励模型（排序准确率 54%），随后在 verl 上基于 13 万条线上样本对 Qwen3-1.7B 做 GRPO；将格式、质控与偏好奖励乘积耦合以防 Reward Hacking，高质量建议占比从 78.91% 升至 96.00%。"
metric: { num: "+91%", short: { en: "relative win rate", zh: "胜率相对提升" }, label: { en: "relative win rate · blind eval 65.66%", zh: "胜率相对提升 · 双盲 65.66%" } }
chips: { en: [GRPO, Reward Model, verl, vLLM], zh: [GRPO, 奖励模型, verl, vLLM] }
---

## Problem

The online Sug (follow-up suggestion) model produced templated outputs (*"can you give more detail?"*) that were misaligned with real user preferences, hurting CTR. Early experiments using semantic similarity as the reward fell into local minima because user preferences are fuzzy and there was no negative signal.

## What I built

### 1. CTR Reward Model (learned reward)

Inspired by **XCOMET**, I trained a dedicated **CTR predictor** as a learned reward model:

- Backbone: **Qwen3-embedding-0.6B + MLP regression head**.
- **Two-stage training:** freeze backbone → train MLP → joint LoRA fine-tune.
- **Multi-level negatives:** Positive / Hard Negative / Easy Negative.
- Loss: **MSE + MarginRankingLoss** hybrid.
- For click-label noise: filter positives through **DeepSeek-V3.2 quality control** (3.2w → 9.8k, 30.2% pass rate).

**Result:** ranking ACC ↑ to **54%**, positive–hard-negative score gap **0.02 → 0.08**.

### 2. GRPO reinforcement learning

SFT only mimics labels — it can't directly optimize CTR. Built a **GRPO** pipeline on **verl** (FSDP distributed training + **vLLM** rollout), training **Qwen3-1.7B** on 130k online examples.

**Reward design (multiplicative coupling to prevent reward hacking):**
- Format compliance (10%) +
- DeepSeek quality control (40%) +
- CTR preference (50%).

**GRPO vs GSPO comparison:** **GSPO converges in 150 steps** vs. GRPO's 300, with a higher quality ceiling, thanks to sequence-level loss aggregation.

## Results

- **High-quality suggestion rate: 78.91% → 96.00%.**
- **Unacceptable rate: 10.88% → 0%.**
- **Blind evaluation win-rate:** new model **65.66%** vs. baseline **34.34%** — **+91% relative**.
