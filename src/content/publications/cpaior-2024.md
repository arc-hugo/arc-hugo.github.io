---
title: "Acquiring Constraints for a Non-linear Transmission Maintenance Scheduling Problem"
author: "H. Barral, M. Gaha, A. Dems, A. Cote, F. Nguewouo, Q. Cappart"
date: "2024-05-25"
journal: "Integration of Constraint Programming, Artificial Intelligence, and Operations Research (CPAIOR 2024)"
external_url: "https://doi.org/10.1007/978-3-031-60597-0_3"
description: "This paper applies active constraint acquisition with a Hydro-Québec power-flow simulator to automatically approximate complex, continuous non-linear transit-power constraints for integration into a constraint programming model, successfully solving a previously intractable industrial transmission maintenance scheduling problem for the first time."
tags:
    - "Constraint Programming" 
    - "Computer Science"
    - "Artificial Intelligence"
    - "Industrial"
---

## Abstract

Over time, power network equipment can face defects and must be maintained to ensure transmission network reliability.
Once a piece of equipment is scheduled to be withdrawn from the network, it becomes unavailable and can lead to power outages when other adjacent equipment fails.
This problem is commonly referred to as a transmission maintenance scheduling (TMS) problem and remains a challenge for power utilities.
Numerous combinatorial constraints must be satisfied to ensure the stability and reliability of the transmission network.
While most of these constraints can be naturally formalized in constraint programming (CP), there are some complex constraints like transit-power limits that are challenging to model because of their continuous and non-linear nature.
This paper proposes a methodology based on active constraint acquisition to automatically approximate these constraints.
The acquisition is carried out using a simulator developed by Hydro-Québec (HQ), a power utility to compute the power-flow of its transmission network.
The acquired constraints are then integrated into a CP model to solve the HQ network’s TMS problem.
Our experimental results show the relevance of the methodology to approximate transit-power constraints in an automated way.
It allows HQ to automatically schedule a maintenance plan for an instance that remained intractable until now.
To our knowledge, it is the first time that active constraint acquisition has been used successfully for the TMS problem in an industrial setting.
