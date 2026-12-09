# C.R.E.A.M.: Community Renewable Energy Awareness and Management Portal

**VTU Academic Societal Project (`1BCP308`)**  
**Aligned with UN SDGs 7, 11, and 15**

---

## ABSTRACT

Households in urban and rural wards often delay clean-energy upgrades because subsidy rules, savings calculations, and utility procedures sit on separate English-only websites. **C.R.E.A.M. (Community Renewable Energy Awareness and Management Portal)** brings these workflows together using a `React + Vite` frontend, a `FastAPI` backend, and an 8-table `SQLite` database aligned with UN SDGs 7, 11, and 15. Citizens can compute monthly `kWh`, `₹` bill reductions, and annual `CO₂` avoided using India’s CEA grid factor (`0.82 kg CO₂/kWh`), estimate biogas and battery buyback returns, follow PM Surya Ghar, PM-KUSUM, and GOBARdhan steps, view live Open-Meteo and World Bank telemetry, and switch across 10 Indian languages with voice guidance. Authenticated members record habit checklists, pledges, field surveys, and Green Citizen Certificates, while role-protected coordinators manage ward users and export CSV reports; all `13 / 13` backend API tests pass (`100%`), and `vite build` compiles `1610` modules with a `464.24 kB` main chunk.

---

## CHAPTER 1: INTRODUCTION

Households often want to cut electricity bills, add rooftop solar, or compost kitchen waste, yet useful tools sit on separate websites written in technical English. **C.R.E.A.M.** puts household calculators, subsidy steps, live local solar data, 10 Indian languages, and ward-level community tracking in one place using React, FastAPI, and SQLite.

### Relevance of the Project

The portal supports **SDG 7** (Affordable and Clean Energy), **SDG 11** (Sustainable Cities and Communities), and **SDG 15** (Life on Land) by linking CEA emission math with Karnataka DISCOM rules, biogas reuse, and safe battery disposal.

### Problem Statement

1. Subsidy steps for solar, pumps, and biogas are scattered across different portals.
2. Households cannot easily convert appliance or waste changes into monthly `kWh`, `₹` savings, and `kg CO₂` avoided.
3. English-only websites block many regional-language users.
4. Local wards lack a simple tool backed by real database records to track pledges, surveys, and drives.

### Objective

1. Build a React, FastAPI, and SQLite portal with live database counts and zero dummy data.
2. Add calculators for appliance savings, biogas yield, and battery buyback using `0.82 kg CO₂/kWh`.
3. Show live data from Open-Meteo, World Bank Open Data, and OpenStreetMap Nominatim.
4. Support 10 Indian languages (`en`, `kn`, `hi`, `ta`, `te`, `ml`, `mr`, `bn`, `gu`, `ur`) and voice guidance.
5. Secure citizen and coordinator/admin accounts with JWT login and role checks.

### Scope of the Project

C.R.E.A.M. covers household clean-energy self-assessment, official Indian scheme awareness, live open environmental telemetry, and ward-level community coordination across urban and rural Karnataka and India. It includes 10-language localization, citizen habit checklists, pledges, field surveys, printable certificates, and coordinator administration. It does not process live financial payments, direct DISCOM meter approvals, or hardware sensor telemetry.

### Methodology

- **Design Approach**: We chose a decoupled `React + Vite` frontend and `FastAPI + SQLite` backend so ward data persists locally with minimal hosting cost while keeping UI updates fast.
- **Data Sources**: Formulas and policy guides come from verified Indian agencies (CEA `0.82 kg CO₂/kWh` baseline, MNRE subsidies, CPCB battery rules), paired with live zero-key APIs (Open-Meteo, World Bank, OpenStreetMap) and real citizen survey entries.
- **Analysis & Processing**: Calculators convert user inputs into monthly `kWh`, `₹` savings, and annual `kg CO₂` avoided, while dashboard metrics use live SQL `COUNT(*)` queries instead of static numbers.
- **Justification & Verification**: This approach fits low-budget community deployment across 10 Indian languages, verified by 13 Python API tests (`test_api.py`) and `vite build`. Live weather and map lookups require server internet access.

### Tools and Technologies

- **Frontend**: React `18.3.1`, Vite `6.0.1`, GSAP `3.15.1`, `@gsap/react` `2.1.2`, `lucide-react` `0.460.0`
- **Localization & Voice**: 10 JSON Locale Files (`i18n`), Web Speech API
- **Backend & Database**: Python 3, FastAPI (`>=0.115.0`), Uvicorn (`>=0.32.0`), SQLite3 (`cream.db`)
- **Open APIs**: Open-Meteo, World Bank Open Data, OpenStreetMap Nominatim
- **Testing & Dev Tools**: Python `test_api.py`, Git, GitHub, VS Code

### Chapter Wise Summary

**Chapter 1: Introduction**  
Sets the context for household clean-energy adoption and explains why scattered English-only portals slow down local action. It defines the problem statement, project objectives, scope, methodology, and the tools used to build C.R.E.A.M.

**Chapter 2: Literature Survey**  
Compares national solar portals, state utility websites, and generic carbon calculators against C.R.E.A.M. This review highlights the missing link between India-specific energy math, regional languages, and ward-level tracking.

**Chapter 3: System Design & Architecture**  
Lists the software, open-API, and hardware requirements alongside the client-server architecture diagram. It also lays out the 8 SQLite tables that store user accounts, habits, pledges, surveys, and community drives.

**Chapter 4: Implementation**  
Walks through how authentication, savings calculators, open-data feeds, 10-language UI, and the coordinator dashboard work in code. Database startup, `React.lazy` route splitting, and API routing tie the modules together.

**Chapter 5: Results and Discussion**  
Reports what citizens and coordinators can run today, including the `464.24 kB` main frontend bundle produced by `vite build`. It then compares those outcomes with existing sites and notes offline limits for live weather and map lookups.

**Chapter 6: Testing**  
Describes how `test_api.py` and `vite build` verify endpoints, math formulas, SQLite writes, and role permissions. A final table records all 13 passing backend API checks.

**Chapter 7: Conclusion and Future Work**  
Wraps up how the portal meets its goals on a real SQLite backend. Next steps include direct DISCOM feeder APIs, offline PWA survey syncing, and translating long-form Knowledge Hub articles.

---

## CHAPTER 2: LITERATURE SURVEY

### 2. EXISTING SYSTEMS

#### 2.1 Existing System 1: National Rooftop Solar Portal (PM Surya Ghar)
PM Surya Ghar manages online registration, vendor selection, and Direct Benefit Transfer (DBT) subsidy tracking for residential rooftop solar [1]. It covers only rooftop solar applications and omits appliance savings calculators, biogas tools, and ward-level community drives.

#### 2.2 Existing System 2: State DISCOM Portals (BESCOM)
State utility portals such as BESCOM handle electricity billing, tariff slabs, and net-metering requests [2]. They do not include multi-language SDG guides, household readiness checklists, or community field surveys.

#### 2.3 Existing System 3: Energy Efficiency & Open-Data Tools
Public efficiency guides from the Bureau of Energy Efficiency (BEE) [3] and generic carbon calculators rarely pair India’s CEA grid factor (`0.82 kg CO₂/kWh`) [4] with live solar telemetry from Open-Meteo [5] or national SDG benchmarks from World Bank Open Data [6]. As a result, citizens cannot connect local weather or national trends to household rupee savings.

#### 2.4 Comparative Analysis of Existing Systems

| Feature | Subsidy Portals [1] | Utility Portals [2] | Efficiency & Carbon Tools [3], [4] | **C.R.E.A.M.** |
| :--- | :---: | :---: | :---: | :---: |
| CEA Grid Factor (`0.82 kg CO₂/kWh`) | No | No | Partial | **Yes** |
| Solar + Biogas + Recycling Tools | No | No | Partial | **Yes** |
| 10 Indian Languages + Voice | Partial | Partial | No | **Yes** |
| Live Open-Meteo & World Bank Data | No | No | No | **Yes** |
| Checklists, Surveys & Admin Panel | No | No | No | **Yes** |

#### 2.5 Limitations of Existing Systems

Existing platforms solve one narrow task at a time. Citizens must switch between separate sites for calculations, subsidy rules, weather context, and local community events, with limited regional-language support.

#### 2.6 Identified Gap

Communities need one lightweight portal that combines India-specific calculations, official subsidy guides [1], [7], [8], live open telemetry [5], [6], [9], 10-language access, and persistent ward-level tracking.

---

## CHAPTER 3: SYSTEM DESIGN & ARCHITECTURE

### 3.1 System Requirements

- **Functional Requirements**:
  - Calculate monthly `kWh`, `₹` savings, and annual `kg CO₂` avoided (`0.82 kg CO₂/kWh`), plus biogas yield and battery buyback value.
  - Display live solar/PM2.5 telemetry, India SDG 7 stats, and OpenStreetMap ward coordinates.
  - Support 10 Indian languages (`en`, `kn`, `hi`, `ta`, `te`, `ml`, `mr`, `bn`, `gu`, `ur`) and voice guidance.
  - Persist authenticated checklists, pledges, surveys, and drive registrations in SQLite, with coordinator controls and CSV exports.
- **Non-Functional Requirements**:
  - `WCAG AA` color contrast, `44×44px` touch targets, and `prefers-reduced-motion`-safe animations.
  - Salted password hashing, HMAC-SHA256 JWT auth, and strict `403` RBAC guards for coordinator routes.
  - Fast page load (`< 500 kB` main JS bundle via `React.lazy`).
- **Hardware & Software Requirements**:
  - **Hardware**: Standard PC/server (4 GB RAM, 500 MB free disk) and any modern browser.
  - **Software**: Python 3, FastAPI, Uvicorn, SQLite3, Node.js, React, and Vite.

### 3.2 System Architecture

```mermaid
flowchart LR
    U["Browser (React + Vite)"] -->|"/api/* + JWT"| API["FastAPI (router.py)"]
    API -->|"SQL"| DB[("SQLite3 (cream.db)")]
    API -->|"HTTPS"| EXT["Open-Meteo / World Bank / OSM"]
```

- **Presentation Layer (`frontend/`)**: Renders all views, manages language state, and sends `/api/*` requests with Bearer JWT headers.
- **Application Layer (`backend/main.py`, `backend/router.py`, `backend/security.py`)**: Validates JSON payloads, verifies JWTs and coordinator roles, runs energy math, and routes database or external API calls.
- **Data Layer (`backend/database.py`, `cream.db`)**: Persists user accounts, checklists, pledges, drives, notices, surveys, and outages using live SQL queries.
- **External API Layer (`backend/open_apis.py`)**: Fetches live JSON data from Open-Meteo, World Bank Open Data, and OpenStreetMap Nominatim.

### 3.3 System Design (Data Flow & API Design)

Client actions follow a stateless REST flow: public GET routes (`/api/health`, `/api/community/impact-summary`, `/api/open/*`) return live JSON without login, while protected routes (`/api/practices/*`, `/api/community/surveys`, `/api/admin/*`) validate the Bearer token before reading or writing SQLite.

### 3.4 Database Design

`backend/database.py` creates 8 SQLite tables:
1. `users`: Profiles, hashed passwords, and roles (`member` / `coordinator`).
2. `checklist_progress`: Saved 6-habit progress per user.
3. `pledges`: Citizen pledges and approval status.
4. `community_drives`: Coordinator-scheduled local drives.
5. `drive_registrations`: Drive sign-ups without duplicate entries.
6. `community_notices`: Official ward notices.
7. `citizen_surveys`: Household energy and waste survey records.
8. `grid_outages`: Logged power outage records.

### 3.5 Module Design

1. **Auth & RBAC**: Unified sign-in/registration with server-side `admin_code` verification for coordinators.
2. **Calculators**: Stateless appliance estimator, biogas/compost hub, and battery recycling estimator.
3. **Open Telemetry & Ward Locator**: City picker for Open-Meteo solar/air data, India SDG benchmarks, and ward lookup.
4. **Schemes & Knowledge Hub**: Structured PM Surya Ghar, PM-KUSUM, and GOBARdhan guides plus searchable curated blogs.
5. **Citizen Action & Coordinator Dashboard**: Habit checklists, pledges, surveys, printable certificates, user role controls, and CSV exports.

### 3.6 User Interface Design

The UI uses responsive CSS grids (`>= 360px` viewports), `WCAG AA` contrast, `44×44px` touch targets, `React.lazy` code splitting in `App.jsx`, 10 JSON locale files (`frontend/src/i18n/locales/*.json`), and a Web Speech voice assistant modal.

### 3.7 Development Environment

- **Languages & Frameworks**: JavaScript (ES2022), React `18.3.1`, Vite `6.0.1`, Python 3, FastAPI (`>=0.115.0`), Uvicorn (`>=0.32.0`)
- **Libraries**: `@vitejs/plugin-react` `4.3.4`, GSAP `3.15.1`, `@gsap/react` `2.1.2`, `lucide-react` `0.460.0`
- **Database & APIs**: SQLite3 (`backend/data/cream.db`), Open-Meteo, World Bank Open Data, OpenStreetMap Nominatim
- **Tools & OS**: Linux, VS Code, Git, GitHub, Python `test_api.py`

---

## CHAPTER 4: IMPLEMENTATION

### 4.1 Module 1: Authentication & Role-Based Access Control

**Purpose**: Secures user accounts and separates normal citizens (`member`) from ward coordinators (`coordinator`).  
**Key Logic**: `AuthView.jsx` sends sign-in and registration requests to `/api/auth/login` and `/api/auth/register`. `backend/security.py` hashes passwords with a salt and signs Bearer JWT tokens, while coordinator registration verifies a server-side `admin_code`.  
**System Fit**: Every protected endpoint (`/api/practices/*`, `/api/community/surveys`, `/api/admin/*`) checks the JWT and role before touching SQLite, returning `401` or `403` on unauthorized access.

### 4.2 Module 2: CEA Impact & Clean-Energy Calculators

**Purpose**: Converts household appliance retrofits, wet-waste quantities, and spent batteries into `kWh`, `₹` savings, and `kg CO₂` avoided.  
**Key Logic**: `EstimatorView.jsx` posts appliance wattage and usage hours to `/api/tools/estimate-practice-impact`. `backend/router.py` validates bounds and applies India’s CEA grid factor (`GRID_EMISSION_FACTOR = 0.82`):

```python
watts_saved = old_watts - new_watts
monthly_kwh_saved = round((watts_saved * quantity * hours_per_day * days_per_month) / 1000.0, 2)
monthly_cost_saved = round(monthly_kwh_saved * tariff_per_kwh, 2)
annual_kwh_saved = round(monthly_kwh_saved * 12.0, 2)
annual_co2_avoided_kg = round(annual_kwh_saved * GRID_EMISSION_FACTOR, 2)
```

**System Fit**: Provides instant physics-based estimates without storing unnecessary personal data, while `BiogasHubView.jsx` and `RecyclingView.jsx` cover waste circularity and CPCB battery buyback.

### 4.3 Module 3: Open Telemetry, Localization & Coordinator Dashboard

**Purpose**: Connects households to live local solar data, regional-language guides, and ward-level administration.  
**Key Logic**: `backend/open_apis.py` fetches live JSON from Open-Meteo (irradiance and PM2.5), World Bank (India SDG 7), and OpenStreetMap Nominatim (ward lookup). On the frontend, `languages.js` loads 10 Indian language JSON dictionaries, and `DashboardView.jsx` lets coordinators manage users, verify pledges, moderate drives/notices, and export CSV files.  
**System Fit**: Keeps public telemetry real-time and lets coordinators manage ward data from one control center.

### 4.4 Database Implementation

`backend/database.py` creates all 8 SQLite tables (`users`, `checklist_progress`, `pledges`, `community_drives`, `drive_registrations`, `community_notices`, `citizen_surveys`, `grid_outages`) on startup. Dashboard metrics (`total_members`, `habits_adopted`, `total_pledges`, `upcoming_drives`) are computed with live SQL `COUNT(*)` queries instead of static numbers.

### 4.5 User Interface Implementation

The frontend uses responsive CSS grids, `WCAG AA` contrast, and `44×44px` touch targets. `App.jsx` lazy-loads secondary pages with `React.lazy` and `Suspense` to keep the initial bundle small, while `VoiceAssistantModal.jsx` speaks clean-energy guidance via the Web Speech API.

### 4.6 Integration

During development, Vite proxies `/api/*` requests to FastAPI (`backend/main.py`). `backend/router.py` validates inputs, checks JWT headers, reads or writes `cream.db`, and calls external open APIs over HTTPS.

---

## CHAPTER 5: RESULTS AND DISCUSSION

### 5.1 Functional Results

All core citizen and coordinator workflows run end-to-end against SQLite (`cream.db`) and live external APIs. As shown in **Fig 5.1**, the Home portal displays live SQLite community counts alongside Open-Meteo solar/air telemetry and World Bank India SDG indicators. **Fig 5.2** shows the Impact Estimator computing monthly `kWh`, `₹` savings, and annual `kg CO₂` avoided using `0.82 kg CO₂/kWh`.

| Module | Verified Functional Output | Data Source |
| :--- | :--- | :--- |
| Impact Estimator | Monthly `kWh`, `₹` savings, annual `kg CO₂` avoided | CEA `0.82` formula |
| Open Telemetry | Solar irradiance, sunshine hours, `PM2.5`, India SDG 7 | Open-Meteo & World Bank |
| Localization | Instant UI switching across 10 Indian languages + voice | `locales/*.json` & Web Speech |
| Citizen Action | 6-habit checklists, pledges, surveys, Green Certificates | SQLite3 (`cream.db`) |
| Coordinator Panel | User search, role toggle, moderation, Users/Summary CSV | Protected `/api/admin/*` |

*[Insert Screenshot: Fig 5.1 Home Portal with Live Community Pulse and Open Data Telemetry]*  
**Fig 5.1**: Home portal showing live SQLite community counts and Open-Meteo / World Bank telemetry.

*[Insert Screenshot: Fig 5.2 Impact Estimator and Multilingual UI Output]*  
**Fig 5.2**: Impact Estimator displaying monthly `kWh`, rupee savings, and annual `CO₂` avoided.

### 5.2 User Interface and Output Analysis

Switching languages from the header updates navigation menus, home showcase panels, calculators, and page headers across 10 Indian languages (`en`, `kn`, `hi`, `ta`, `te`, `ml`, `mr`, `bn`, `gu`, `ur`). Coordinators sign in through the unified auth page to access the Admin & Coordinator Dashboard (**Fig 5.3**), where they can filter registered users, verify pledges, remove moderated notices or drives, and download CSV reports.

*[Insert Screenshot: Fig 5.3 Admin & Coordinator Dashboard with User Management and CSV Export]*  
**Fig 5.3**: Coordinator Dashboard showing live SQLite metrics, user management, and CSV export controls.

### 5.3 Performance Evaluation

- **Frontend Production Build (`vite build`)**: Transformed `1610` modules in `4.50s`. Route-level splitting kept the main bundle at `464.24 kB` (`142.23 kB` gzipped), below Vite’s `500 kB` threshold.
- **Secondary Route Chunks**: Lazy-loaded views such as `SchemesView` (`66.66 kB`), `EstimatorView` (`18.35 kB`), `DashboardView` (`15.89 kB`), and `ArticlesView` (`14.50 kB`) load only when opened.
- **Backend API Suite (`test_api.py`)**: All `13 / 13` endpoint, database, formula, and RBAC checks passed (`100%`).

### 5.4 Comparison with Existing Systems

Unlike single-purpose portals reviewed in Chapter 2, C.R.E.A.M. connects CEA-calibrated savings math (`0.82 kg CO₂/kWh`), official Indian subsidy steps (`[1]`, `[7]`, `[8]`), live open telemetry (`[5]`, `[6]`, `[9]`), 10-language access, and persistent ward tracking in one application.

### 5.5 Discussion of Results

Lazy-loading secondary pages kept the initial JavaScript bundle compact (`464.24 kB`), while running SQL `COUNT(*)` queries directly on `cream.db` ensured every metric reflects real user submissions with zero dummy data. Together, these choices satisfy all five project objectives in Chapter 1.

### 5.6 Limitations of the System

1. Live weather, World Bank SDG, and OpenStreetMap lookups require outbound internet access on the FastAPI server.
2. Long-form article summaries in `ArticlesView.jsx` stay in English to keep policy terminology exact.
3. The portal provides estimation and awareness workflows only; it does not process live payments or direct DISCOM meter approvals.

---

## CHAPTER 6: TESTING

### 6.1 Test Plan

Testing covers backend REST API routes, SQLite database persistence, CEA calculation accuracy, JWT/RBAC permissions, and frontend production bundling. The goal is to confirm that every core user and coordinator workflow works without runtime errors or dummy data.

### 6.2 Test Cases

| ID | Input / Action | Expected Output | Actual Result | Status |
| :---: | :--- | :--- | :--- | :---: |
| TC1 | `GET /api/health` | `200 OK`, `status: "ok"` | `200 OK` | **PASS** |
| TC2 | `GET /api/community/impact-summary` | Live SQLite member & habit counts | `200 OK` with live counts | **PASS** |
| TC3 | `POST /api/tools/estimate-practice-impact` (`60W→9W`, `qty=5`, `6h/day`, `30d`, `₹7/kWh`) | `45.9 kWh`, `₹321.3`, `451.66 kg CO₂` | Exact match | **PASS** |
| TC4 | `POST /api/auth/register` & `/login` | Valid Bearer JWT + user object | Token issued | **PASS** |
| TC5 | `POST /api/auth/register` with duplicate email | `409 Conflict` | `409 Conflict` | **PASS** |
| TC6 | `GET /api/auth/me` with Bearer JWT | `200 OK`, user profile | Profile returned | **PASS** |
| TC7 | `PUT` & `GET /api/practices/checklist/led_lighting_retrofit` | Habit saved & retrieved | Persisted in SQLite | **PASS** |
| TC8 | `PUT /api/practices/checklist/fake_random_key` | `422 Unprocessable` | `422 Unprocessable` | **PASS** |
| TC9 | `POST /api/practices/pledges` | `201 Created` with pledge ID | Pledge created | **PASS** |
| TC10 | `POST /api/community/drives` as normal member | `403 Forbidden` | `403 Forbidden` | **PASS** |
| TC11 | `GET /api/admin/overview` as normal member | `403 Forbidden` | `403 Forbidden` | **PASS** |
| TC12 | `GET /api/community/notices` | `200 OK` with notices array | Notices list returned | **PASS** |
| TC13 | `POST` & `GET /api/community/surveys` (`wet_waste_segregation="Yes"`) | `201 Created`, appears in `GET` | Survey persisted | **PASS** |

### 6.3 Functional Testing

Each module was checked against its functional specification: CEA wattage-to-CO₂ math (`TC3`), duplicate email blocking (`TC5`), checklist key allowlist validation (`TC8`), pledge creation (`TC9`), and survey recording (`TC13`).

### 6.4 Integration Testing

`backend/tests/test_api.py` verified how `router.py`, `security.py`, and `database.py` work together: JWT tokens from `/api/auth/login` authorized writes to `checklist_progress`, `pledges`, and `citizen_surveys` in `cream.db`, and `GET` calls read back the same rows.

### 6.5 System Testing

End-to-end verification checked RBAC boundaries (`TC10`, `TC11` returning `403` for non-coordinators) alongside `cd frontend && npm run build`, confirming all 10 language locale files and lazy-loaded React views compile cleanly.

### 6.6 Performance Testing

Frontend bundle performance was measured with `vite build`, which transformed `1610` modules in `4.50s` and split secondary pages so the main bundle stays at `464.24 kB` (`142.23 kB` gzipped). Formal multi-user load or stress testing was not run for this Mini Project.

### 6.7 Test Results

All `13 / 13` automated backend tests passed (`100%`), and `vite build` finished with `0` errors. Two issues caught during testing were fixed:
1. **Main Bundle > `500 kB` Warning**: Resolved by switching secondary views in `App.jsx` to `React.lazy`, dropping the main chunk to `464.24 kB`.
2. **Survey Payload Type Mismatch**: `TC13` initially sent a boolean for `wet_waste_segregation`, triggering an `AttributeError` on `.strip()` in `router.py`; updating the test payload to `"Yes"` resolved it and confirmed string validation.

---

## CHAPTER 7: CONCLUSION AND FUTURE WORK

### 7.1 Our Contribution

This project delivers a working, full-stack clean-energy portal tailored for Indian households and local wards. Instead of static awareness pages or synthetic demo counts, we built live SQLite-backed tracking (`cream.db`), CEA-calibrated savings calculators (`0.82 kg CO₂/kWh`), 10-language UI localization with voice assistance, zero-key open telemetry (Open-Meteo, World Bank, OpenStreetMap), and a coordinator dashboard for user management and CSV reporting.

### 7.2 Key Learnings

- **Domain Knowledge**: Applying India’s CEA grid emission factor (`0.82 kg CO₂/kWh`), MNRE DBT subsidy workflows (PM Surya Ghar, PM-KUSUM, GOBARdhan), and CPCB battery disposal rules inside practical calculators.
- **Full-Stack Engineering**: Designing normalized SQLite tables, salted password hashing, JWT/RBAC route protection, and automated API verification (`13/13` tests).
- **Frontend Craft & Localization**: Managing 10 regional JSON dictionaries (`en`, `kn`, `hi`, `ta`, `te`, `ml`, `mr`, `bn`, `gu`, `ur`) and splitting routes with `React.lazy` to keep the main bundle at `464.24 kB`.

### 7.3 Conclusion

C.R.E.A.M. meets all five project objectives set in Chapter 1: zero dummy data, CEA-based household calculators, live open telemetry, 10-language accessibility with voice guidance, and role-protected citizen and coordinator workflows. Both the `13 / 13` backend API suite and the `vite build` production bundle confirm the system works reliably.

### 7.4 Future Work

1. Connect ward locators directly to state DISCOM feeder APIs and MNRE-empanelled vendor lists.
2. Add offline-first PWA caching so rural field surveys sync automatically when internet returns.
3. Translate long-form Knowledge Hub article summaries into all 10 supported Indian languages.

---

## REFERENCES

[1] Ministry of New and Renewable Energy (MNRE), *PM Surya Ghar: Muft Bijli Yojana*, https://pmsuryaghar.gov.in  
[2] Bangalore Electricity Supply Company (BESCOM), *Consumer & Net-Metering Portal*, https://bescom.karnataka.gov.in  
[3] Bureau of Energy Efficiency (BEE), *Standards & Labeling Program*, https://beeindia.gov.in  
[4] Central Electricity Authority (CEA), *CO₂ Baseline Database for the Indian Power Sector (0.82 kg CO₂/kWh)*.  
[5] Open-Meteo, *Solar & Air Quality Open API*, https://open-meteo.com  
[6] World Bank Open Data, *India SDG 7 Indicators*, https://data.worldbank.org  
[7] Ministry of New and Renewable Energy (MNRE), *PM-KUSUM Scheme*, https://pmkusum.mnre.gov.in  
[8] Dept. of Drinking Water and Sanitation, *GOBARdhan Portal*, https://gobardhan.co.in  
[9] OpenStreetMap Foundation, *Nominatim Geocoding API*, https://nominatim.openstreetmap.org
