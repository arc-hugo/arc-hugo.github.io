---
title: "ABYSS: Automated AI Agent Competition System"
description: "A web platform for submitting, evaluating, and competing intelligent agents in adversarial games."
tags:
    - "React"
    - "Flask"
    - "PostgreSQL"
    - "Redis"
    - "Docker"
    - "AI"
    - "Educational"
---

## Overview

**ABYSS** is an internal project of the CORAIL research group. It assists students in the INF8175 AI course by allowing them to submit their AI agents, implemented using the Seahorse library, via a web application.
The system automatically pits agents against each other and allow participants to visualizes their performance.

## Technical Details

As the **Team Leader**, I oversee the architecture and development of the platform.
The stack consists of a **React JS** frontend, multiple backend services in **Python (Flask)**, **PostgreSQL** for data persistence, **Redis** for task queuing, and **Docker** for containerization.
A key challenge I addressed was designing a scalable, automated competition pipeline that could handle submissions from over 100 student teams simultaneously.
