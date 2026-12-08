# C.R.E.A.M. — Community Renewable Energy Awareness and Management Portal

**VTU Academic Societal Project Report (`1BCP308`)**  
**Aligned with UN Sustainable Development Goals: SDG 7, SDG 11, and SDG 15**

---

## ABSTRACT

Transitioning urban and rural households toward decentralized renewable energy requires more than isolated awareness campaigns—citizens need localized financial clarity, accessible regional-language guidance, and transparent community coordination. **C.R.E.A.M. (Community Renewable Energy Awareness and Management Portal)** is a full-stack web application built with React, Vite, FastAPI, and SQLite to bridge the gap between national clean-energy policies and neighborhood-level adoption.

The portal provides: (1) a physics-based household Impact Estimator and Biogas/Battery Recycling calculators anchored to the Central Electricity Authority (CEA) grid emission factor (`0.82 kg CO₂/kWh`); (2) structured government scheme roadmaps (PM Surya Ghar, PM-KUSUM, GOBARdhan) and a curated Knowledge Hub synthesizing government and non-government resources; (3) real-time zero-key open telemetry from Open-Meteo (solar irradiance and PM2.5 air quality), World Bank India SDG indicators, and OpenStreetMap Nominatim ward lookup; (4) complete 10-language Indian localization (`en`, `kn`, `hi`, `ta`, `te`, `ml`, `mr`, `bn`, `gu`, `ur`) with voice-assisted guidance; and (5) authenticated citizen checklists, pledges, field surveys, printable Green Citizen Certificates, and a role-protected Admin & Coordinator Dashboard with CSV reporting. Automated backend integration tests (`13/13` passing) and production frontend builds (`1610` modules, `464.24 kB` main bundle) confirm system reliability and readiness.

---

## CHAPTER 1: INTRODUCTION

### 1.1 Background and Motivation

Rapid urbanization, rising residential electricity demand, and continued dependence on fossil-fuel-heavy grids and traditional biomass cooking pose interconnected energy, environmental, and public-health challenges across Indian cities and rural wards. Although India has launched major clean-energy initiatives—such as residential rooftop solar subsidies under **PM Surya Ghar**, agricultural solarization under **PM-KUSUM**, and wet-waste-to-biogas circularity under **GOBARdhan**—adoption at the household and neighborhood level often stalls due to an information and execution gap.

Citizens frequently ask practical questions before committing to clean-energy upgrades: *How many kWh and rupees will switching old appliances save each month? What is the real solar irradiance in my city today? How much subsidy can my rooftop receive, and what documents do I need? Where can I join local ward drives or safely recycle spent inverter batteries?* Existing government and utility portals address isolated pieces of this journey, often in technical English, without connecting household-level engineering math to community action.

**C.R.E.A.M. (Community Renewable Energy Awareness and Management Portal)** was motivated by the need for a single, citizen-centric, multilingual web platform that makes clean-energy transition measurable, accessible, and community-driven.

### 1.2 Relevance of the Project

C.R.E.A.M. directly aligns with three core **United Nations Sustainable Development Goals (SDGs)** and Karnataka’s decentralized renewable energy ecosystem (MNRE, KREDL, and state DISCOMs such as BESCOM):

1. **UN SDG 7 — Affordable and Clean Energy**: Empowers households to evaluate appliance retrofits (LEDs, BLDC fans), rooftop solar PV feasibility, and Direct Benefit Transfer (DBT) subsidy eligibility using the official Central Electricity Authority (CEA) grid emission factor (`0.82 kg CO₂/kWh`).
2. **UN SDG 11 — Sustainable Cities and Communities**: Supports urban and peri-urban wards with wet-waste biogas/compost estimation, OpenStreetMap-based ward drive discovery, citizen field surveys, and verified community awareness drives.
3. **UN SDG 15 — Life on Land**: Promotes clean electric/biomass cooking transitions to curb fuelwood-driven deforestation and indoor smoke, alongside CPCB-aligned inverter battery buyback and e-waste recycling awareness to prevent heavy-metal soil and groundwater contamination.

### 1.3 Problem Statement

1. **Fragmented Citizen Information**: Subsidies (PM Surya Ghar, PM-KUSUM, GOBARdhan), DISCOM net-metering rules, and e-waste recycling guidelines are scattered across separate portals without unified, actionable workflows.
2. **Lack of Quantified Household Impact**: Citizens struggle to translate appliance wattage changes, rooftop solar sizing, or daily wet-waste segregation into concrete monthly `kWh`, `₹` savings, and `kg CO₂` avoided.
3. **Language and Accessibility Barriers**: Most energy portals operate primarily in English, excluding regional-language speakers across Karnataka and India.
4. **Absence of Local Ward Coordination**: Communities lack a unified, non-dummy-data system to track household readiness checklists, log field surveys, organize awareness drives, and export verified metrics.

### 1.4 Objectives

- **Obj 1**: Build a decoupled full-stack web architecture (`React + Vite` frontend and `FastAPI + SQLite` backend) with zero hardcoded dummy metrics—all community counts and records derive directly from live SQLite queries.
- **Obj 2**: Implement physics-based calculators for appliance retrofits, biogas/compost yield, and inverter battery buyback using verified CEA baseline factors (`0.82 kg CO₂/kWh`).
- **Obj 3**: Integrate live, zero-API-key open datasets (Open-Meteo solar/air telemetry, World Bank India SDG indicators, OpenStreetMap Nominatim geocoding).
- **Obj 4**: Provide full UI localization across 10 Indian languages (`en`, `kn`, `hi`, `ta`, `te`, `ml`, `mr`, `bn`, `gu`, `ur`) alongside an interactive Web Speech voice assistant.
- **Obj 5**: Enforce JWT authentication and Role-Based Access Control (RBAC) separating citizen members from coordinators/admins, enabling user management, pledge verification, drive/notice moderation, and CSV exports.

### 1.5 Scope and Methodology

The scope of C.R.E.A.M. spans citizen self-assessment tools, public open-data telemetry, multilingual awareness modules, and coordinator administration. The project follows an iterative modular engineering workflow:
1. **Domain & Policy Synthesis**: Mapping CEA emission factors, MNRE Direct Benefit Transfer (DBT) subsidy slabs, and CPCB battery disposal rules into structured JSON/API models.
2. **Backend-First Data Integrity**: Designing an 8-table normalized SQLite schema (`backend/database.py`) with strict input allowlists, PBKDF2-HMAC password hashing, and HMAC-SHA256 JWT tokens (`backend/security.py`).
3. **Accessible Editorial Frontend**: Building responsive, high-contrast React views (`WCAG AA`, `44×44px` touch targets, `prefers-reduced-motion`-safe GSAP animations via `useGSAP` and `gsap.matchMedia()`).
4. **Continuous Verification**: Validating API contracts via `backend/tests/test_api.py` and production bundling via `vite build` with `React.lazy` route-level code splitting.

### 1.6 Chapter-Wise Summary

- **Chapter 1** introduces the background, motivation, SDG relevance, problem statement, objectives, scope, and methodology.
- **Chapter 2** reviews existing energy portals and identifies implementation gaps.
- **Chapter 3** details system requirements, architecture, and the SQLite database schema.
- **Chapter 4** explains module-wise implementation of backend APIs, frontend views, i18n, and open-data integrations.
- **Chapter 5** presents functional results, bundle metrics, and system limitations.
- **Chapter 6** documents the automated API test suite and verification outcomes.
- **Chapter 7** concludes the report and outlines future enhancements.

---

## CHAPTER 2: LITERATURE SURVEY

### 2.1 Existing Systems

1. **National Rooftop Solar Portal (PM Surya Ghar)**: Provides official registration, vendor empanelment, and DBT subsidy tracking for residential solar installations, but focuses solely on rooftop solar without appliance-level savings estimators, biogas circularity, or multi-language community tracking.
2. **State Utility / DISCOM Portals (e.g., BESCOM)**: Offer billing, tariff schedules, and net-metering applications, yet lack citizen-friendly SDG education, interactive ward-level awareness drives, and household readiness checklists.
3. **Generic Online Carbon Footprint Calculators**: Estimate annual emissions using global averages rather than India’s CEA grid emission factor (`0.82 kg CO₂/kWh`), and rarely persist user progress or connect calculations to actionable local schemes.

### 2.2 Comparative Analysis

| Feature | National Subsidy Portals | Utility / DISCOM Portals | Generic Carbon Calculators | **C.R.E.A.M. Portal** |
| :--- | :---: | :---: | :---: | :---: |
| CEA Grid Factor (`0.82 kg CO₂/kWh`) | No | No | Rarely | **Yes** |
| Appliance + Biogas + E-Waste Tools | No | No | Partial | **Yes** |
| 10 Indian Languages + Voice Guide | Partial | Partial | No | **Yes** |
| Live Open-Meteo & World Bank Telemetry | No | No | No | **Yes** |
| Citizen Checklists, Surveys & Certificates | No | No | No | **Yes** |
| Coordinator RBAC & CSV Exports | Internal Only | Internal Only | No | **Yes** |

### 2.3 Implementation Gap

Existing systems operate in silos: policy portals handle applications, utilities handle billing, and calculators provide one-off numbers. None combine localized Indian engineering math, real-time open environmental APIs, 10-language accessibility, and persistent ward-level community management in a lightweight open-source stack.

---

## CHAPTER 3: SYSTEM DESIGN & ARCHITECTURE

### 3.1 System Requirements

**Software Environment (Verified in Project)**
- **Frontend**: React `18.3.1`, Vite `6.0.1`, `@vitejs/plugin-react` `4.3.4`, GSAP `3.15.1`, `@gsap/react` `2.1.2`, `lucide-react` `0.460.0`
- **Backend**: Python 3, FastAPI (`backend/main.py`, `backend/router.py`), SQLite3 (`backend/data/cream.db`)
- **External Zero-Key Open APIs**: Open-Meteo Solar & Air Quality API, World Bank Open Data API (India SDG 7 indicators), OpenStreetMap Nominatim API
- **Browser Standards**: HTML5, CSS3, ES2022, Web Speech API (for voice assistant)

**Hardware Environment**
- **Development / Hosting**: Standard multi-core CPU (`x86_64` or ARM64), minimum 4 GB RAM, 500 MB free disk space.
- **Client Devices**: Any modern desktop, tablet, or mobile browser (`>= 360px` viewport width).

### 3.2 System Architecture

```mermaid
flowchart LR
    U["Citizen / Coordinator Browser (React 18 + Vite)"] -->|"/api/* JSON + Bearer JWT"| API["FastAPI Router (backend/main.py & router.py)"]
    API -->|"SQL Queries"| DB[("SQLite3 Database (cream.db)")]
    API -->|"Zero-Key HTTPS"| OM["Open-Meteo Solar & Air"]
    API -->|"Zero-Key HTTPS"| WB["World Bank India SDGs"]
    API -->|"Zero-Key HTTPS"| OSM["OpenStreetMap Nominatim"]
    U -->|"10 Locales (JSON)"| I18N["i18n Engine + Voice Assistant"]
```

### 3.3 Database Design (`backend/database.py`)

The SQLite database (`cream.db`) consists of 8 normalized relational tables:
1. `users`: Stores `id`, `name`, `email` (unique), `password_hash`, `role` (`member` or `coordinator`), `preferred_lang`, `community_area`, and `created_at`.
2. `checklist_progress`: Tracks per-user completion of 6 allowlisted clean-energy habits (`practice_key`, `completed`, `updated_at`).
3. `pledges`: Stores citizen adoption pledges (`user_id`, `practice_key`, `title`, `category`, `status`).
4. `community_drives`: Coordinator-published local awareness drives (`title`, `description`, `location`, `drive_date`, `drive_time`, `created_by`).
5. `drive_registrations`: Many-to-many join table preventing duplicate registrations (`UNIQUE(drive_id, user_id)`).
6. `community_notices`: Official ward announcements (`title`, `content`, `category`, `created_by`).
7. `citizen_surveys`: Persistent household field survey records (`ward_name`, `primary_cooking_fuel`, `rooftop_solar_status`, `wet_waste_segregation`, `monthly_bill_inr`, `notes`).
8. `grid_outages`: Community power reliability logs linked to ward diagnostics.

---

## CHAPTER 4: IMPLEMENTATION

### 4.1 Authentication & Role-Based Access Control (`backend/security.py`, `AuthView.jsx`)
- Unified Sign In and Registration flow supporting both `member` (Citizen) and `coordinator` (Admin) roles. Coordinator registration is gated by a server-side `admin_code` check.
- Passwords are salted and hashed; authenticated sessions use signed Bearer JWTs checked by protected endpoints (`/api/auth/me`, `/api/practices/*`, `/api/community/surveys`, `/api/admin/*`).

### 4.2 Engineering Calculators & Clean Energy Tools
- **Impact Estimator (`EstimatorView.jsx`)**: Calls `POST /api/tools/estimate-practice-impact` to compute monthly `kWh` saved, `₹` bill reduction, and annual `kg CO₂` avoided (`monthly_kwh * 12 * 0.82`).
- **Biogas & Compost Hub (`BiogasHubView.jsx`)**: Models methane cooking gas and organic compost yield from daily segregated wet waste.
- **Solar & Battery E-Waste Recycling (`RecyclingView.jsx`)**: Estimates authorized buyback exchange values and highlights CPCB compliance rules.

### 4.3 Multilingual Localization (10 Languages) & Voice Assistant
- Locale dictionaries in `frontend/src/i18n/locales/{en,kn,hi,ta,te,ml,mr,bn,gu,ur}.json` translate navigation, home hero/cards, scheme roadmaps, calculators, and page headers across English, Kannada, Hindi, Tamil, Telugu, Malayalam, Marathi, Bengali, Gujarati, and Urdu.
- `VoiceAssistantModal.jsx` provides spoken clean-energy guidance in the selected regional language.

### 4.4 Live Open Telemetry & Ward Locator (`backend/open_apis.py`, `OpenDataPulse.jsx`, `WardMapView.jsx`)
- Streams live solar irradiance (`kWh/m²`), sunshine hours, `1 kW` daily estimated output, and `PM2.5` air quality via Open-Meteo for Karnataka and major Indian cities.
- Fetches national SDG 7 benchmarks (renewable energy share, clean cooking access, electricity access) from World Bank Open Data.
- Resolves Karnataka wards and PIN codes to coordinates via OpenStreetMap Nominatim and links them with active community drives.

### 4.5 Knowledge Hub, Schemes, Citizen Action & Admin Dashboard
- **Schemes (`SchemesView.jsx`) & Knowledge Hub (`ArticlesView.jsx`)**: Explains PM Surya Ghar, PM-KUSUM, GOBARdhan, and curates government and non-government articles with source filters and search.
- **Practices, Surveys & Certificates (`PracticesView.jsx`, `SurveyView.jsx`, `CertificateView.jsx`)**: Persists 6-habit checklists, citizen pledges, field surveys, and generates printable Green Citizen Certificates.
- **Admin & Coordinator Dashboard (`DashboardView.jsx`)**: Allows coordinators to view live `COUNT(*)` metrics, search users, promote/demote roles, delete users or moderation items, verify pledges, and export Users or Summary CSV reports.

---

## CHAPTER 5: RESULTS AND DISCUSSION

### 5.1 Functional & Build Results

- **Route-Level Code Splitting**: Secondary pages are lazy-loaded via `React.lazy` and `Suspense` in `frontend/src/App.jsx`.
- **Production Bundle (`vite build`)**: Successfully transformed `1610` modules in `4.50s`, splitting secondary views into separate chunks (`SchemesView` `66.66 kB`, `EstimatorView` `18.35 kB`, `DashboardView` `15.89 kB`, etc.) and keeping the main bundle at **`464.24 kB`** (`gzip: 142.23 kB`), below Vite’s `500 kB` threshold.
- **Zero Dummy Data Compliance**: All dashboard counters (`total_members`, `habits_adopted`, `total_pledges`, `upcoming_drives`) are computed dynamically from SQLite `COUNT(*)` queries.

### 5.2 Limitations

1. **External Telemetry Dependency**: Open-Meteo, World Bank, and OpenStreetMap Nominatim endpoints require outbound internet access from the FastAPI server; when offline, the UI gracefully displays an availability notice rather than fabricated fallback numbers.
2. **Deep Body Copy in Long-Form Articles**: While navigation, home showcase, schemes, estimator, and all page headers/controls are localized across 10 languages, long-form curated external blog summaries in `ArticlesView.jsx` remain in English to preserve policy terminology accuracy.

---

## CHAPTER 6: TESTING

### 6.1 Testing Strategy

Backend API endpoints, database persistence, mathematical formulas, and RBAC security boundaries are verified through an automated Python integration test suite (`backend/tests/test_api.py`) executing directly against `handle_api_request` and `cream.db`. Frontend compilation, ES module resolution, and chunk bundling are verified via `npm run build`.

### 6.2 Automated Verification Results (`backend/tests/test_api.py`)

| Test # | Endpoint / Feature Tested | Expected Outcome | Observed Result |
| :---: | :--- | :--- | :---: |
| 1 | `GET /api/health` | `200 OK`, `status == "ok"` | **PASS** |
| 2 | `GET /api/community/impact-summary` | Live SQLite `total_members` & `habits_adopted` | **PASS** |
| 3 | `POST /api/tools/estimate-practice-impact` | `45.9 kWh`, `₹321.3`, `451.66 kg CO₂` | **PASS** |
| 4 | `POST /api/auth/register` & `/login` | JWT issued for authenticated user | **PASS** |
| 5 | `POST /api/auth/register` (duplicate email) | Rejected with `409 Conflict` | **PASS** |
| 6 | `GET /api/auth/me` | Returns authenticated user profile | **PASS** |
| 7 | `PUT /api/practices/checklist/led_lighting_retrofit` | Persists habit `completed = True` | **PASS** |
| 8 | `GET /api/practices/checklist` | Returns saved habit from SQLite | **PASS** |
| 9 | `PUT /api/practices/checklist/fake_random_key` | Rejected with `422 Unprocessable` | **PASS** |
| 10 | `POST /api/practices/pledges` | Created pledge (`201 Created`) | **PASS** |
| 11 | `POST /api/community/drives` (non-coordinator) | Blocked with `403 Forbidden` | **PASS** |
| 12 | `GET /api/admin/overview` (non-coordinator) | Blocked with `403 Forbidden` | **PASS** |
| 13 | `GET /api/community/notices` & `POST/GET /api/community/surveys` | `200 OK` / `201 Created` persisted | **PASS** |

**Result**: **13 / 13 Automated Backend Tests Passed (100% Success Rate)**, and **`vite build` Passed (`0` errors)**.

---

## CHAPTER 7: CONCLUSION AND FUTURE WORK

### 7.1 Conclusion

The **C.R.E.A.M.** portal successfully achieves all five project objectives by uniting CEA-calibrated impact calculators, official government and non-government scheme guidance, live open environmental telemetry, 10-language localization with voice assistance, and role-protected community administration in a clean, decoupled architecture. Automated testing and production bundling verify that the platform is reliable, accessible, and free of synthetic placeholder data.

### 7.2 Future Work

- **Live DISCOM & Vendor Integration**: Connect ward locators directly with state utility feeder health APIs and MNRE-empanelled vendor directories.
- **Offline-First PWA Support**: Add service-worker caching for rural field surveys in low-connectivity wards, syncing queued SQLite submissions when connectivity returns.
- **Full Article Translation**: Extend regional-language coverage to all long-form Knowledge Hub blog articles.

---

## REFERENCES

1. Central Electricity Authority (CEA), Ministry of Power, Govt. of India, *CO₂ Baseline Database for the Indian Power Sector (Grid Emission Factor 0.82 kg CO₂/kWh)*.
2. Ministry of New and Renewable Energy (MNRE), Govt. of India, *PM Surya Ghar: Muft Bijli Yojana*, https://pmsuryaghar.gov.in
3. Ministry of New and Renewable Energy (MNRE), Govt. of India, *PM-KUSUM Scheme Guidelines*, https://pmkusum.mnre.gov.in
4. Department of Drinking Water and Sanitation, Govt. of India, *GOBARdhan Unified Portal*, https://gobardhan.co.in
5. Bureau of Energy Efficiency (BEE), Ministry of Power, Govt. of India, *Standards & Labeling Program*, https://beeindia.gov.in
6. Open-Meteo, *Free Weather & Solar Radiation / Air Quality Open API*, https://open-meteo.com
7. World Bank Open Data, *Sustainable Development Goal 7 Indicators (India)*, https://data.worldbank.org
8. OpenStreetMap Foundation, *Nominatim Geocoding API*, https://nominatim.openstreetmap.org
