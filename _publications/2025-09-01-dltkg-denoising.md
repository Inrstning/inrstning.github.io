---
title: "DLTKG: Denoising Logic-based Temporal Knowledge Graph Reasoning"
permalink: /publication/2025-09-01-dltkg-denoising
date: 2025-11-01
featured: true
order: 3
venue: "Findings of EMNLP 2025"
short_title: "DLTKG"
topic: { en: "Diffusion denoising for temporal KG reasoning", zh: "基于扩散去噪的时序知识图谱推理" }
status: { en: Published, zh: 已发表 }
role_label: { en: Co-author, zh: 共同作者 }
authors: "Xiaoke Wang, Fu Zhang, Jingwei Cheng, Yiwen Chi, Jiashun Peng, Yingsong Ning"
pages: "18730–18743"
paperurl: "https://aclanthology.org/2025.findings-emnlp.1017/"
doi: "10.18653/v1/2025.findings-emnlp.1017"
link_label: ACL Anthology
excerpt: "Models temporal knowledge graph reasoning as a noise-injection / denoising diffusion process conditioned on historical evolution paths of relations, with a memory-fusion strategy for better generalization and interpretability."
abstract:
  en: "Models temporal KG reasoning as conditional diffusion denoising along historical relation-evolution paths, paired with memory fusion for stronger generalization and interpretability."
  zh: "将时序知识图谱推理建模为条件扩散去噪过程，利用关系历史演化路径引导去噪并融合实体记忆，改善推理泛化与可解释性。"
bibtex: |
  @inproceedings{wang-etal-2025-dltkg,
      title = "{DLTKG}: Denoising Logic-based Temporal Knowledge Graph Reasoning",
      author = "Wang, Xiaoke  and Zhang, Fu  and Cheng, Jingwei  and Chi, Yiwen  and Peng, Jiashun  and Ning, Yingsong",
      booktitle = "Findings of the {A}ssociation for {C}omputational {L}inguistics: {EMNLP} 2025",
      month = nov,
      year = "2025",
      address = "Suzhou, China",
      publisher = "Association for Computational Linguistics",
      url = "https://aclanthology.org/2025.findings-emnlp.1017/",
      doi = "10.18653/v1/2025.findings-emnlp.1017",
      pages = "18730--18743"
  }
---

We propose **DLTKG**, a temporal knowledge graph reasoning framework that:

- Models reasoning as a **diffusion-style noise injection + denoising** process.
- Conditions the denoising trajectory on **Historical Evolution Paths (HEPs)** of relations.
- Introduces a **memory-fusion strategy** that fuses historical entities into fuzzy entities.

The approach improves both **generalization to unseen facts** and **interpretability** of the reasoning trace.
