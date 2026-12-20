---
title: Student Root
file: studentroot.exe
summary: An early-warning dashboard that helps college advisors decide who to check in with first, and track the support that follows.
chips: ['React 19', 'FastAPI', 'PostgreSQL', 'scikit-learn']
status: Live demo
meta: SOLO · 2026
art: sprout
order: 2
links:
  - { label: Live demo, href: 'https://student-root.vercel.app/' }
arch:
  - { label: React 19 + Vite, colour: cream }
  - { label: FastAPI, colour: blueL }
  - { label: Repository layer (SQLAlchemy 2.0), colour: lav }
  - { label: PostgreSQL, colour: yellow }
archNote: >-
  Simplified from the project README. 18 API endpoints. The ML service (logistic regression on 14
  inputs, explanations, recommendations) sits beside the API and knows nothing about the database.
sections:
  - title: Overview
    body: >-
      Student Root helps college advisors, student-affairs staff and mentors see which students may
      need support, record what was done and follow it through. A solo personal project, built in
      2026.
  - title: Problem
    body: >-
      A student rarely decides to drop out overnight. Low attendance, falling grades, missed
      assignments, stress and money pressure build up over time, and the signals are scattered.
  - title: Features
    body: >-
      A dashboard with a priority queue and open or overdue interventions. Student records with
      search, filters and full history. Assessments that give a risk band, contributing factors and
      possible support, saved as history that cannot be edited. Interventions from creation to
      completion, where closed ones cannot be reopened and a follow-up is offered instead. Advisor
      caseloads and an About-the-model page. Light and dark themes, down to phone width.
  - title: Tech stack
    body: >-
      React 19 and Vite with no router, state or chart library; Python, FastAPI, SQLAlchemy 2.0 and
      Alembic; PostgreSQL; scikit-learn logistic regression. Site on Vercel, API on Render.
  - title: Architecture
    kind: arch
    body: >-
      Browser to FastAPI to a repository layer to PostgreSQL, with the schema created only through
      Alembic migrations.
  - title: Key decision
    body: >-
      Built to support, not to label. A risk band ranks who needs attention first (top ~10% High,
      next ~20% Elevated); it is not a prediction of what a student will do. Factors are shown as
      associations, not causes, and the app never acts on a student by itself. The model uses 14
      inputs such as attendance, GPA, assignment delays and stress; gender is not one of them and
      appears only in a fairness check. Error messages never repeat what was typed, and logs contain
      no student data.
  - title: My contribution
    body: 'Everything: a solo project, from the model to the API, database and interface.'
  - title: Results & limitations
    body: >-
      Measured on 2,000 held-out students from a 10,000-row synthetic dataset published on Kaggle,
      where 23.5% dropped out. ROC-AUC 0.82 against 0.80 for a baseline that uses GPA alone, so the
      model adds little over GPA on this data. Flagging the top two risk bands catches 68% of
      students who dropped out (precision 0.52). Accuracy is not the headline: predicting no dropout
      for everyone would already score about 76%. The demo holds fictional records only and has no
      login. Because the data is synthetic, these numbers show the method works end to end, not how
      it would perform on real students; the model is not validated for any real institution. No
      automated frontend tests yet.
  - title: Links
    kind: links
    body: The live demo with fictional sample data.
---
