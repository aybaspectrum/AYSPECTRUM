# AYSPECTRUM Website Consolidation & Update Plan

This document provides a comprehensive overview of the current AYSPECTRUM codebase, the planned architectural changes, and a roadmap for the transition to the new **ThinkOS** focus.

---

## 1. Project Vision & Goals

**Primary Objective:** Refactor, regress, and consolidate the codebase to focus on the core "ThinkOS" product and Spectrum services while removing legacy/experimental features.

-   **Consolidation:** Remove Instafolio, Canvas, and current Auth/Account management.
-   **Focus:** Center the user experience on **SpectrumX** (Insights/Blog) and **SpectrumV** (Human-centered services).
-   **Future Growth:** Prepare the foundation for the upcoming **ThinkOS** onboarding and advanced user management.

**Target Audience:** Individuals overwhelmed by the AI landscape—students, CEOs, experts, and researchers—seeking clarity and navigation.

---

## 2. Site Map

### Current Site Map (Pre-Consolidation)
-   **/** (Home): ThinkOS Hero with Vortex animation and cognitive mapping pitch.
-   **/onboarding**: Multi-stage cognitive mapping flow (Intent, Friction, Desired Change, Leverage).
-   **/spectrumx**: Knowledge hub for Strategic Orchestration.
    -   `/whitepaper`: AI Complexity whitepaper.
    -   `/fluency`: 4D AI Fluency framework.
    -   `/vision`: Future vision of SpectrumX.
-   **/spectrumv**: Professional services and startup empowerment.
    -   `/products`: Productized services.
    -   `/thrive`: Success patterns.
    -   `/contact`: Inquiry form.
    -   `/faqs`: Engagement models.
    -   `/request-proposal`: Detailed service request.
-   **/instafolio** (Portfolio Generation - **TO BE REMOVED**)
-   **/portfolio** (Portfolio Views - **TO BE REMOVED**)
-   **/canvas** (Experimental Visual Editor - **TO BE REMOVED**)
-   **/auth** (Sign In/Sign Up - **TO BE REMOVED**)

### Target Site Map (Post-Consolidation)
-   **/** (Home): ThinkOS Hero & Brand Narrative.
-   **/spectrumx** (Knowledge Hub)
    -   `/whitepaper`
    -   `/fluency`
    -   `/vision`
-   **/spectrumv** (Professional Services)
    -   `/products`
    -   `/thrive`
    -   `/contact`
    -   `/faqs`
    -   `/request-proposal`
-   **/onboarding** (Future ThinkOS Entry Point - *Pending Refactor*)

---

## 3. Brand & Functional Summary

| Brand | Role | Functional Description |
| :--- | :--- | :--- |
| **AYSPECTRUM** | Parent Company | The overarching entity providing tech-human synergy. |
| **ThinkOS** | Flagship Product | A cognitive operating system designed to transform overwhelming AI questions into clear, actionable maps. |
| **SpectrumX** | Content & Leads | An orchestration layer connecting business intent to multi-agent execution. Focused on governance and AI fluency. |
| **SpectrumV** | Core Services | Productized technology services for founders and startups, focusing on validation and innovation workshops. |

---

## 4. Technical Deep-Dive

### Tech Stack
-   **Framework:** Next.js 15+ (App Router)
-   **Backend:** [JStack](https://jstack.app/) (Hono-based API)
-   **Database:** PostgreSQL (Vercel Postgres)
-   **ORM:** Drizzle ORM
-   **Animations:** Framer Motion, Aceternity UI (Vortex, Sparkles, TracingBeam)
-   **Deployment:** Vercel

### Core Architecture
-   **API Layer (`src/server/`):**
    -   `index.ts`: Main app router merging sub-routers.
    -   `jstack.ts`: Middleware and procedure definitions.
    -   **Routers:** `spectrumv-router.ts`, `analytics-router.ts`, `insight-router.ts`, `node-router.ts`, etc.
-   **Frontend (`src/app/`):**
    -   Uses a sticky `SidebarUser` (`src/components/ui/sidebar-user.tsx`) for global navigation.
    -   Highly interactive landing pages using `framer-motion`.
-   **Database Schema (`drizzle/schema.ts`):**
    -   Currently contains 13+ tables, many of which are legacy (Instafolio).

---

## 5. Cleanup Checklist (Regression Plan)

To achieve the consolidated state, the following items are marked for removal:

### 📁 Directories & Files
-   [ ] `src/app/instafolio/` (Landing, admin, edit, upload, views)
-   [ ] `src/app/portfolio/` (Custom and standard views)
-   [ ] `src/app/canvas/` (Standalone visual editor)
-   [ ] `src/app/auth/` & `src/api/auth/` (NextAuth/Google integration)
-   [ ] `src/components/instafolio/` & `src/components/auth/`
-   [ ] `src/lib/portfolio-db.ts`, `portfolioGenerators.ts`, `portfolioLimits.ts`, `fileExtractors.ts`, `sessionManager.ts`
-   [ ] `src/server/routers/user-router.ts` (Pending refactor)
-   [ ] `src/server/routers/career-event-router.ts` (Legacy)

### 🗄️ Database Tables (Schema Regression)
-   [ ] `portfolios`, `generated_portfolios`, `temp_portfolios`, `portfolio_limits`
-   [ ] `user_uploaded_files`, `uu_profile_data_table`
-   [ ] `users` (To be refactored)

### 🔗 API Routes
-   [ ] `/api/portfolio/*`, `/api/files/*`, `/api/admin/portfolio/*`, `/api/auth/*`

---

## 6. Future Roadmap

1.  **Phase 1: Consolidation (Current)** - Execute the removal of legacy features and clean up the database schema.
2.  **Phase 2: ThinkOS Onboarding Refactor** - Transform the `/onboarding` flow into a high-fidelity "AI Navigation" experience.
3.  **Phase 3: Streamlined User Accounts** - Re-introduce authentication specifically for saving cognitive maps and ThinkOS sessions.
4.  **Phase 4: Spectrum Integration** - Deeper cross-linking between SpectrumX insights and SpectrumV services via ThinkOS maps.
