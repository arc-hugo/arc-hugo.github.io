---
title: "Learning Admissible Heuristics via Cost Partitioning"
author: "H. Barral, Q. Cappart, M. J. Huguet, S. Thiebaux"
date: "2026-06-03"
journal: "arXiv:2606.04597"
external_url: "https://arxiv.org/abs/2606.04597"
description: "This paper introduces the first learned heuristic that guarantees admissibility by learning cost, guided by Lagrangian dual equivalence, to solve several optimal planning problem without overestimation."
tags:
    - "Planning"
    - "Computer Science"
    - "Artificial Intelligence"
    - "Machine Learning"
image: "/images/learning_cost_partition.png"
---

## Abstract

Admissible heuristics are essential for optimal planning, yet learning them remains challenging due to the risk of overestimation.
Cost partitioning combines multiple abstraction heuristics while preserving admissibility, but computing optimal partitions online is expensive.
We propose a framework that learns to infer admissible cost partitions by leveraging the Lagrangian dual equivalence between cost partitioning and multiplier prediction.
Planning states and patterns are encoded as labelled graphs, and an action-centric variant of the Weisfeiler-Leman algorithm extracts structural feature vectors.
A deep architecture with axial self-attention and a softmax output layer maps these features to cost weights that satisfy the partition constraints by construction, ensuring admissibility.
Experiments demonstrate reduced node expansions compared to suboptimal partitioning baselines while maintaining strict admissibility.
To our knowledge, this is the first machine-learned heuristic guaranteed to be admissible.
