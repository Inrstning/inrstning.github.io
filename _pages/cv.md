---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

📄 **[Download PDF version](/files/Yingsong_Ning_CV.pdf)** — last updated 2026.12 (Chinese)

Education
======
* **M.S. in Computer Science and Technology**, Northeastern University (China), 2024.09 – 2027.07 (expected). Admitted by recommendation (保研).
* **B.Eng. in Computer Science and Technology**, Shenyang Jianzhu University, 2020.10 – 2024.06.

Experience
======
* **2026.06 – 2026.10** — **Algorithm Intern**, Tencent, *WeCom* (企业微信), Guangzhou.
  * Smart-Sheets data-analysis agent: table-conversion trajectory SFT (task success 20% → 80%) with fake-success detection and LLM-as-a-Judge evals; Fast/Expert routing (first-round handoff 32.4% → 71.6%); multi-turn state reliability (CAS writes, zero lost edits over 90 conflict replays).
  * Proactive analysis query recommendation: cold-start strategy and input ablation (10,819 → 1,306 tokens, −87.9%); load testing to a 400K TPM / 47.8 QPM / P99 20.4s operating point; revision-keyed caching (cache-miss load P50 6.21s, −32.1%).
  * Took part in agentic GRPO training, designing the rubric rewards.
* **2025.12 – 2026.06** — **NLP Algorithm Intern**, Baidu, *Wenxin App* (文心 App), Beijing.
  * User memory extraction and retrieval: two-level profile extraction, Self-Query rewriting (81.7% effective), rewriter distilled to Qwen3-4B and shipped; BM25 + Qwen3-Embedding + Qwen3-Reranker hybrid retrieval (Recall@5 67.25%), shipped to full traffic.
  * Follow-up suggestion (SUG) GRPO: click-preference reward model (ranking accuracy 54%), GRPO on verl over 130K online samples for Qwen3-1.7B; high-quality rate 78.91% → 96.00%, blind-eval win rate 65.66% (+91% relative).

Skills
======
* **Agent & LLM systems** — tool calling and task routing, context governance, RAG / user memory, trajectory SFT / GRPO post-training, reward modeling, reliability evaluation.
* **Engineering** — Python, TypeScript / NestJS; fine-tuning and distillation, verl, vLLM, ms-swift, automated evaluation, serving and load testing.
* **Languages** — Chinese (native); English (CET-6).

Awards
======
* Outstanding Graduate of Liaoning Province; Outstanding University Student of Shenyang City.
* National Encouragement Scholarship; University First-class Scholarship.
* **China Collegiate Computer Games Championship** — three national first prizes (2023).
* **China Collegiate Computer Design Contest** — national awards, three consecutive years (2021–2023).
* Honorable Mention, **MCM/ICM**.

Publications
======
  <ul>{% for post in site.publications reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>

Projects
======
  <ul>{% for post in site.portfolio reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>

Talks
======
  <ul>{% for post in site.talks reversed %}
    {% include archive-single-talk-cv.html  %}
  {% endfor %}</ul>

Teaching
======
  <ul>{% for post in site.teaching reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>

Service and leadership
======
* Northeastern University — graduate Party branch secretary; deputy director, new-media center of the school graduate student union.
* Shenyang Jianzhu University — class monitor; president of the student union.
