---
title: "Critic Rule Induction: Improving Temporal Knowledge Graph Forecasting with Generator-Critic Language Models"
permalink: /publication/2026-04-01-critic-rule-induction
date: 2026-07-01
featured: true
order: 1
venue: "Findings of ACL 2026"
short_title: "Critic Rule Induction"
topic: { en: "Generator–critic LLMs for temporal KG rule induction", zh: "生成器-判别器协同归纳时序推理规则" }
status: { en: Published, zh: 已发表 }
role_label: { en: First author, zh: 第一作者 }
authors: "Yingsong Ning, Fu Zhang, Jingwei Cheng, Jiashun Peng, Xiaoke Wang"
pages: "29436–29448"
paperurl: "https://aclanthology.org/2026.findings-acl.1471/"
doi: "10.18653/v1/2026.findings-acl.1471"
link_label: ACL Anthology
excerpt: "An adversarial rule-induction framework where a generator LLM proposes temporal rules and a critic LLM verifies and filters them, improving rule precision and coverage for temporal knowledge graph forecasting, especially on long-tail relations."
abstract:
  en: "An adversarial rule-induction framework in which a generator LM proposes temporal rules and a critic LM verifies and filters them, improving rule precision and coverage on TKG forecasting."
  zh: "针对单模型直接生成规则容易出错的问题，提出生成器与判别器协同迭代的对抗式规则归纳框架，提升时序知识图谱预测中规则的准确率与覆盖度。"
bibtex: |
  @inproceedings{ning-etal-2026-critic,
      title = "Critic Rule Induction: Improving Temporal Knowledge Graph Forecasting with Generator-Critic Language Models",
      author = "Ning, Yingsong  and Zhang, Fu  and Cheng, Jingwei  and Peng, Jiashun  and Wang, Xiaoke",
      booktitle = "Findings of the {A}ssociation for {C}omputational {L}inguistics: {ACL} 2026",
      month = jul,
      year = "2026",
      address = "San Diego, California, United States",
      publisher = "Association for Computational Linguistics",
      url = "https://aclanthology.org/2026.findings-acl.1471/",
      doi = "10.18653/v1/2026.findings-acl.1471",
      pages = "29436--29448"
  }
---

LLMs directly producing rules are prone to fallacies. We propose an **adversarial rule-induction framework** built on a generator–critic LLM architecture:

- The **generator** induces candidate rules from data.
- The **critic** verifies their plausibility and filters out incorrect ones.
- Multi-round adversarial iteration improves both the **precision and coverage** of the induced rule base.

On temporal knowledge graph forecasting, the method delivers consistent improvements, with the largest gains on **long-tail relations and sparse scenarios**.
