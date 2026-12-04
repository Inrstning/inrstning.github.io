---
title: "HTA: Temporal Reasoning Transformer with Temporal Context Encoding for Temporal Knowledge Graph Forecasting"
permalink: /publication/2026-02-01-hta-temporal-paths
date: 2026-10-01
featured: true
order: 2
venue: "Findings of EMNLP 2026"
short_title: "HTA"
topic: { en: "Temporal Transformer (+18.14 pp MRR on GDELT)", zh: "时序推理 Transformer（GDELT MRR +18.14 pp）" }
status: { en: Published, zh: 已发表 }
role_label: { en: First author, zh: 第一作者 }
authors: "Yingsong Ning, Fu Zhang, Jingwei Cheng, Jiashun Peng, Xiaoke Wang"
pages: "43440–43453"
paperurl: "https://aclanthology.org/2026.findings-emnlp.2041/"
doi: "10.18653/2026.findings-emnlp.2041"
link_label: ACL Anthology
excerpt: "A hybrid Transformer for temporal KG forecasting that organizes query history into ARTS sequences along temporal reasoning paths, with relation-aware temporal context encoding. SOTA on four public benchmarks, +18.14 pp MRR on GDELT."
abstract:
  en: "A hybrid Transformer that structures query history as ARTS sequences along temporal reasoning paths and adds relation-aware temporal context encoding; reaches SOTA across four benchmarks with +18.14 pp MRR on GDELT."
  zh: "将查询历史沿时序推理路径组织为 ARTS 序列，配合关系感知时间上下文编码捕捉长程依赖；在四个公开基准取得 SOTA，GDELT MRR 提升 18.14 个百分点。"
bibtex: |
  @inproceedings{ning-etal-2026-hta,
      title = "{HTA}: Temporal Reasoning Transformer with Temporal Context Encoding for Temporal Knowledge Graph Forecasting",
      author = "Ning, Yingsong  and Zhang, Fu  and Cheng, Jingwei  and Peng, Jiashun  and Wang, Xiaoke",
      booktitle = "Findings of the {A}ssociation for {C}omputational {L}inguistics: {EMNLP} 2026",
      month = oct,
      year = "2026",
      address = "Budapest, Hungary",
      publisher = "Association for Computational Linguistics",
      url = "https://aclanthology.org/2026.findings-emnlp.2041/",
      doi = "10.18653/2026.findings-emnlp.2041",
      pages = "43440--43453"
  }
---

We propose **HTA**, a hybrid Transformer architecture for temporal knowledge graph forecasting:

- Organizes each query's history into **ARTS sequences** along temporal reasoning paths.
- Adds **relation-aware temporal context encoding** to model long-range dependencies.

On four public benchmarks HTA reaches **SOTA**, improving MRR on GDELT by **18.14 percentage points**, and substantially mitigates the degradation caused by sparse long-range dependencies.
