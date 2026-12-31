# Upwork publishing package

Status: **prepared, not published.** Your live Upwork profile (checked 31 Dec 2026) already reads "AI Automation Developer | n8n, Python & FastAPI | WhatsApp & CRM Bots". The material below adds portfolio items and an optional overview refresh.
Upwork's editor enforces its own limits. The numbers below are the documented ones; trust the editor if they differ.

---

## Profile title (max 70 characters), current one is fine

> AI Automation Developer | n8n, Python & FastAPI | WhatsApp & CRM Bots

## Overview (100–5,000 characters), optional refresh

> Missing leads on WhatsApp, or copying data between tools by hand? I build AI automations that read incoming messages, decide what they mean, and route them to the right person or system.
>
> What I build:
> • Lead qualification: classify and score inquiries from WhatsApp, web forms and email (Arabic and English), and send hot leads to Slack or your CRM
> • Customer-service assistants: answer FAQs and menu or product questions from your own data, and collect bookings for staff approval
> • n8n workflows: connect forms, Google Sheets, Slack, WhatsApp Cloud API and webhooks
> • Python APIs: FastAPI or Flask services with validation, rate limiting and tests
>
> How I work:
> • I start with your process and agree on what "done" means before writing code
> • The AI never acts unchecked: input guards, fallbacks when the model fails, and human approval where mistakes are costly
> • You get tested code, a README and a short handover video
>
> Recent portfolio projects (code on GitHub): an AI lead qualification agent for real-estate agencies (n8n + FastAPI + Claude, 103 automated tests) and a restaurant assistant with OpenAI tool calling (Flask, 116 automated tests). Both are portfolio builds, not client deployments.
>
> I'm an AI Engineering student at Galala University, Egypt, working on Cairo time (UTC+2).
>
> Portfolio: https://kamel-ai-portfolio.vercel.app

## Portfolio items (title max 70 characters; description max 600 characters)

### 1. AI Lead Qualification Agent for Real Estate (n8n + Claude)
- **Thumbnail:** `upwork-content/upwork-ai-lead-qualifier.png` (1000×750)
- **Role:** Sole developer
- **Description (≈560 chars):**
> Portfolio project for small real-estate agencies in Egypt. An n8n workflow collects inquiries from WhatsApp, web forms and email and sends them to a FastAPI service. A guard blocks prompt-injection attempts, Claude classifies each lead as hot, warm, cold or junk and extracts budget, area and urgency, and business rules turn that into a 0–100 score. Hot leads go to Slack for a human handoff. PostgreSQL audit trail, Docker Compose, 103 automated tests. Built and tested locally; not deployed for a client.
- **Skills:** n8n, FastAPI, Python, Claude, PostgreSQL, Docker
- **Link:** https://github.com/kamelno/kamelno-lead-qualifier-agent

### 2. Restaurant AI Customer Service Chatbot (Flask + OpenAI)
- **Thumbnail:** `upwork-content/upwork-restaurant-ai-assistant.png` (includes a real screenshot of the app)
- **Video:** `videos/02-project-showcase-captioned.mp4` (its last segment shows the assistant running)
- **Description (≈540 chars):**
> A restaurant assistant that answers questions about hours, delivery and diets, recommends dishes from the real menu, and collects table reservations. The model can only act through two server-side tools (menu search and reservation request). Requests are validated against hours and capacity and stay pending until staff confirm them in an admin dashboard. It falls back to a rule-based engine if the AI call fails. CSRF, rate limits and privacy-safe logs. 116 automated tests. Sample restaurant data.
- **Skills:** Python, Flask, OpenAI API, Chatbot Development, SQLite
- **Link:** https://github.com/kamelno/Restaurant-AI-Customer-Service-Chatbot

### 3. Renewable Energy Forecasting & Battery Optimization (XGBoost + LP)
- **Thumbnail:** `upwork-content/upwork-smart-energy-optimizer.png`
- **Description (≈520 chars):**
> Day-ahead forecasting and battery scheduling for factories with solar, wind and storage. XGBoost predicts 24-hour generation from weather features; a linear program (SciPy HiGHS) decides hourly charge, discharge and grid import to minimize cost under battery limits. The plan is replayed on actual output, so savings include forecast error. On a simulated plant it captured 95.1% of perfect-foresight savings. FastAPI service, Docker, CI. All results use simulated data.
- **Skills:** Python, Machine Learning, XGBoost, Optimization, FastAPI
- **Link:** https://github.com/kamelno/smart-energy-optimizer

## Skills (Upwork allows up to 15)

n8n · Python · FastAPI · AI Agent Development · Chatbot Development · OpenAI API · Claude · API Integration · Workflow Automation · Automation · WhatsApp API · Flask · PostgreSQL · Docker · Machine Learning
