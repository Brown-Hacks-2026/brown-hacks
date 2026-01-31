# Project Overview

This project is a guided AI mentorship platform designed to help pre-founders become founders by turning vague ideas into investor-grade clarity.

The product combines voice-first AI mentorship, structured founder workflows, and institutional knowledge from firms like Sequoia Capital and Bessemer to help users rigorously define their problem, customer, product, market, and narrative.

The experience is opinionated, professional, and high-signal—optimized for learning, decision-making, and momentum rather than content consumption.

---

## Core User Flow

1. **Landing Page**
   - Minimal interface with a central text bubble
   - User inputs a rough startup idea
   - No distractions, immediate forward motion

2. **Mentorship Call**
   - Voice-first interaction inspired by ChatGPT voice mode
   - Central green gradient “mentor” bubble
   - Right sidebar dynamically surfaces referenced resources (e.g. Sequoia content)
   - Conversation extracts structured insights into global state

3. **Product Dashboard (Core Artifact)**
   - AI-generated and continuously updated based on mentorship calls
   - Central product overview surrounded by structured modules:
     - Product: what is being built, differentiation, value creation
     - Customer: ideal user, early adopters, ICP
     - Market: sizing, competition, risks
     - Founder: motivation, founder–problem fit
   - Dashboard acts as the home base and source of truth

4. **Specialized Calls**
   - VC Call and Customer Call accessible from dashboard icons
   - Same voice interface as mentorship call
   - Each call deepens specific parts of the dashboard
   - Insights flow back into the dashboard automatically

5. **Investor Memo**
   - One-click generation of an investor memo
   - Synthesized from dashboard state + conversation history
   - Powered by RAG over Sequoia and Bessemer-style memos
   - Memo reflects institutional expectations, not generic startup advice

---

## Design & UX Principles

- Visual style inspired by Sequoia Capital:
  - Earthy green primary palette
  - Clean whites and subtle gradients
- Professional, calm, and investor-facing
- Slightly game-like progress indicators to increase engagement
- Clear navigation and sense of progression without hard gating
- Dashboard-first mental model (calls enrich the dashboard, not replace it)

---

## Intelligence & Data

- AI agents act as mentors, VCs, and customers
- Conversations are structured into durable insights
- Retrieval-augmented generation over:
  - Sequoia Capital resources
  - Bessemer investment memos
- System prioritizes rigor, clarity, and falsifiability over hype

---

## Long-Term Extensions

- Learn from patterns across similar startups and ideas
- Surface comparative insights (“what similar companies struggled with”)
- Export dashboard directly into a pitch deck format
- Use progress and content quality to signal founder readiness

---

## North Star

Help thoughtful, early-stage builders decide:
- Is this problem real?
- Is this worth pursuing?
- Am I the right person to build this?
- Can this become a venture-scale company?

The product’s job is not to encourage founders—but to make reality legible.
