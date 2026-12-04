---
title: "Knowledge-Retrieval based C-Programming Question Generation"
excerpt: "RAG (BGE-M3 multi-route retrieval) + LoRA-tuned Qwen2.5-14B + dual CoT / PoT verification, producing knowledge-grounded, compilable C-programming questions."
date: 2024-06-01
featured: false
order: 6
org: school
org_label: { en: "Undergraduate project", zh: "本科项目" }
when: "2023.12 – 2024.06"
role: { en: "Project lead", zh: "项目负责人" }
chips: [RAG, BGE-M3, LoRA, CoT / PoT]
---

## Problem

Single-model question generation suffers from knowledge omission, uncontrollable format, and hallucinated answers. Direct LLM generation of C-programming questions often produces wrong answers, mismatched knowledge points, or code that doesn't compile.

## What I built

**Two-model cascaded architecture: "knowledge parsing → question generation".**
- A **RAG module** retrieves relevant knowledge points.
- A **LoRA-fine-tuned Qwen2.5-14B** generates questions targeted at each retrieved point.

**Two-stage retrieval chain on LlamaIndex.**
- **BGE-M3** multi-route parallel retrieval + reranking.
- Auto-pipeline reverse-synthesizes fine-tuning data from existing textbook problems.

**Dual consistency verification.**
- **CoT semantic verification** — reasoning chain verifies answer logic.
- **PoT sandbox verification** — auto-compiles and executes code questions.

## Outcome

Produces **knowledge-grounded, syntactically valid, compilable C-programming questions** across targeted curriculum topics.
