---
title: "WeCom Smart Sheets — Data-Analysis Agent"
excerpt: "Trajectory SFT lifts table-conversion task success **20% → 80%**; Fast/Expert routing raises first-round handoff **32.4% → 71.6%**; CAS writes with conflict-patch replay give zero lost edits across 90 conflict replays."
collection: portfolio
date: 2026-10-01
---

**Role:** Agent algorithm R&D · **Org:** Tencent / WeCom (企业微信) · **Timeline:** 2026.06 – 2026.10

## Trajectory SFT and reliability evaluation

- For converting local spreadsheets into online smart sheets, selected complete successful trajectories to fine-tune the model: **task success 20% → 80%** (scope: this conversion task).
- Caught *fake successes* that silently dropped data with format checks, data sampling, and SUM/AVG aggregate audits.
- Designed an **LLM-as-a-Judge** rubric for analysis reports, and iterated the main agent prompt with trajectory reflection and Pareto selection.
- Took part in agentic GRPO training, designing the rubric rewards.

## Fast/Expert dynamic routing

- Hand off from the fast mode when a task exceeds its complexity boundary or repairs fail repeatedly; the Expert mode inherits the original request, session history, and workspace state.
- On 34 historical should-hand-off cases (102 replays per version), **first-round handoff 32.4% → 71.6%**, with monitoring for wrong handoffs.

## Multi-turn state reliability

- Fixed index drift and failed re-compression caused by session rollover; hard-trimmed oversized tool results to a token budget and made the compression watermark configurable.
- Traced lost edits to full write-backs under concurrent editing; implemented **CAS** compare-and-set writes with conflict-patch replay — **zero lost edits** over 30 rounds (90 replays).
