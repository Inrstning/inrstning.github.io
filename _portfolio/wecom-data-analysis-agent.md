---
title: "WeCom Smart Sheets — Data-Analysis Agent"
excerpt: "Trajectory SFT lifts table-conversion task success from 20% to 80%; Fast/Expert routing raises first-round handoff from 32.4% to 71.6%; CAS writes with conflict-patch replay give zero lost edits across 90 conflict replays."
date: 2026-10-01
featured: true
order: 1
org: tencent
org_label: { en: "Tencent · WeCom", zh: "腾讯 · 企业微信" }
when: "2026.06 – 2026.10"
role: { en: "Agent algorithm R&D", zh: "Agent 算法研发" }
card_title: { en: "Smart-Sheets data-analysis agent", zh: "智能表格数据分析 Agent" }
summary:
  en: "Selected successful table-conversion trajectories for SFT (task success 20% → 80%), catching fake successes with format checks and SUM/AVG audits; built Fast/Expert routing (first-round handoff 32.4% → 71.6%) and CAS writes with conflict-patch replay (zero lost edits across 90 replays)."
  zh: "围绕智能表格数据分析：筛选表格转换成功轨迹做 SFT（成功率 20% → 80%），结合格式校验与 SUM/AVG 核对识别伪成功；设计 Fast/Expert 动态路由（首轮交接率 32.4% → 71.6%）和 CAS 原子写回策略（90 次冲突回放修改零丢失）。"
metric: { num: "20→80%", short: { en: "task success", zh: "任务成功率" }, label: { en: "task success · handoff rate 71.6%", zh: "任务成功率 · 交接率 71.6%" } }
chips: { en: [Trajectory SFT, Routing, Context, LLM-as-a-Judge], zh: [轨迹 SFT, 动态路由, 上下文治理, LLM-as-a-Judge] }
---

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
