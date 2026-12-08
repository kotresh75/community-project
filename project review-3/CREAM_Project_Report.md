# C.R.E.A.M. — Community Renewable Energy Awareness and Management Portal

**VTU Academic Societal Project (`1BCP308`)**  
**Aligned with UN Sustainable Development Goals: SDG 7, SDG 11, and SDG 15**

---

## ABSTRACT

**C.R.E.A.M. (Community Renewable Energy Awareness and Management Portal)** is a full-stack web application built with React, Vite, FastAPI, and SQLite to help urban and rural households adopt clean energy. The portal includes a household Impact Estimator based on the Central Electricity Authority (CEA) grid factor (`0.82 kg CO₂/kWh`), biogas and battery recycling calculators, government scheme guides (PM Surya Ghar, PM-KUSUM, GOBARdhan), live weather and solar telemetry from Open-Meteo and World Bank Open Data, 10 Indian language translations with voice assistance, citizen checklists, field surveys, Green Citizen Certificates, and a role-protected Admin & Coordinator Dashboard. All 13 automated backend API tests and the Vite production build (`464.24 kB` main bundle) pass without errors.

---

## CHAPTER 1: INTRODUCTION

### Relevance of the Project

Many households want to save electricity, install rooftop solar, or manage wet waste cleanly, but official portals are scattered and written in technical English. C.R.E.A.M. brings clean-energy calculators, government subsidy steps, live local solar data, and community drives into one simple platform aligned with **SDG 7** (Affordable and Clean Energy), **SDG 11** (Sustainable Cities and Communities), and **SDG 15** (Life on Land).

### Problem Statement

1. Clean-energy subsidies and utility rules are spread across multiple separate websites.
2. Citizens cannot easily calculate monthly `kWh`, `₹` savings, and `kg CO₂` reductions for their own homes.
3. Most portals lack regional Indian language support.
4. Local wards lack a simple system to track citizen pledges, household surveys, and awareness drives using real database records.

### Objective

1. Build a decoupled React + FastAPI + SQLite portal with zero dummy data.
2. Provide household calculators for appliance savings, biogas yield, and battery recycling using the CEA factor (`0.82 kg CO₂/kWh`).
3. Display live open telemetry from Open-Meteo, World Bank Open Data, and OpenStreetMap Nominatim.
4. Support 10 Indian languages (`en`, `kn`, `hi`, `ta`, `te`, `ml`, `mr`, `bn`, `gu`, `ur`) and voice guidance.
5. Provide secure JWT login and role-based access for citizens and coordinators/admins.

### Methodology

The project was built in four stages:
1. Collecting verified CEA emission factors and MNRE subsidy guidelines.
2. Designing an 8-table SQLite database and FastAPI REST endpoints with JWT authentication.
3. Creating responsive, accessible React pages with 10-language JSON localization.
4. Verifying all routes with an automated Python test suite and Vite production builds.

### Chapter Wise Summary

- **Chapter 1** introduces the project relevance, problem statement, objectives, and methodology.
- **Chapter 2** reviews existing systems and identifies the implementation gap.
- **Chapter 3** covers system requirements, architecture, and database design.
- **Chapter 4** describes module-wise, database, and user-interface implementation.
- **Chapter 5** presents functional results, comparisons, and limitations.
- **Chapter 6** summarizes system testing and test results.
- **Chapter 7** concludes the report and lists future work.

---

## CHAPTER 2: LITERATURE SURVEY

### EXISTING SYSTEMS

#### Existing System 1: National Rooftop Solar Portal (PM Surya Ghar)
Provides online registration and DBT subsidy tracking for rooftop solar, but does not include appliance savings calculators, biogas tools, or local ward drives.

#### Existing System 2: State DISCOM Portals (e.g., BESCOM)
Handles electricity billing and net-metering applications, but lacks multi-language educational guides, household checklists, and community survey tools.

#### Existing System 3: Generic Carbon Calculators
Gives rough emission estimates using global averages instead of India’s `0.82 kg CO₂/kWh` baseline and does not connect results to Indian government schemes.

### Comparative Analysis of Existing Systems

| Feature | National Subsidy Portals | Utility Portals | Carbon Calculators | **C.R.E.A.M.** |
| :--- | :---: | :---: | :---: | :---: |
| CEA Grid Factor (`0.82 kg CO₂/kWh`) | No | No | No | **Yes** |
| Solar + Biogas + Recycling Calculators | No | No | Partial | **Yes** |
| 10 Indian Languages + Voice Guide | Partial | Partial | No | **Yes** |
| Live Open-Meteo & World Bank Data | No | No | No | **Yes** |
| Checklists, Surveys & Admin Dashboard | No | No | No | **Yes** |

### Limitations of Existing Systems

Existing platforms work independently without linking energy math, local language accessibility, real-time solar data, and neighborhood participation.

### Research Gap / Implementation Gap

There is a need for a lightweight, unified portal that connects household calculations, official Indian subsidies, live open telemetry, and persistent ward-level tracking in 10 regional languages.

---

## CHAPTER 3: SYSTEM DESIGN & ARCHITECTURE

### System Requirements

- **Frontend**: React `18.3.1`, Vite `6.0.1`, GSAP `3.15.1`, `@gsap/react` `2.1.2`, `lucide-react` `0.460.0`
- **Backend**: Python 3, FastAPI (`backend/main.py`, `backend/router.py`), SQLite3 (`backend/data/cream.db`)
- **Open APIs**: Open-Meteo, World Bank Open Data, OpenStreetMap Nominatim
- **Hardware**: Standard PC/Server (4 GB RAM, 500 MB storage) and any modern web browser

### System Architecture

```mermaid
flowchart LR
    U["User Browser (React + Vite)"] -->|"/api/* + JWT"| API["FastAPI Backend (router.py)"]
    API -->|"SQL"| DB[("SQLite3 (cream.db)")]
    API -->|"HTTPS"| EXT["Open-Meteo / World Bank / OSM"]
```

### System Design

The SQLite database uses 8 tables in `backend/database.py`:
1. `users`: User accounts, hashed passwords, and roles (`member` / `coordinator`).
2. `checklist_progress`: Saved household habit progress per user.
3. `pledges`: Citizen clean-energy pledges and approval status.
4. `community_drives`: Local awareness drives created by coordinators.
5. `drive_registrations`: User sign-ups for drives (duplicates blocked).
6. `community_notices`: Official ward announcements.
7. `citizen_surveys`: Persistent household energy and waste survey records.
8. `grid_outages`: Logged power outage diagnostics.

---

## CHAPTER 4: IMPLEMENTATION

### Module wise implementation

1. **Authentication & RBAC (`backend/security.py`, `AuthView.jsx`)**: Unified login/register flow with salted password hashing and Bearer JWT tokens. Coordinator registration checks a server-side `admin_code`.
2. **Calculators (`EstimatorView.jsx`, `BiogasHubView.jsx`, `RecyclingView.jsx`)**: Computes monthly `kWh`, `₹` savings, annual `CO₂` avoided (`0.82 kg/kWh`), biogas/compost yield, and battery buyback estimates.
3. **Open Data & Ward Locator (`backend/open_apis.py`, `OpenDataPulse.jsx`, `WardMapView.jsx`)**: Fetches live solar irradiance, PM2.5, India SDG 7 indicators, and OpenStreetMap ward coordinates.
4. **Knowledge Hub & Schemes (`SchemesView.jsx`, `ArticlesView.jsx`)**: Summarizes PM Surya Ghar, PM-KUSUM, GOBARdhan, and curated government and non-government articles.
5. **Citizen Action & Admin (`PracticesView.jsx`, `SurveyView.jsx`, `CertificateView.jsx`, `DashboardView.jsx`)**: Manages checklists, pledges, surveys, printable certificates, user role controls, and CSV exports.

### Database Implementation

All database tables are initialized automatically in `backend/database.py`. Live community counts (`total_members`, `habits_adopted`, `total_pledges`, `upcoming_drives`) are computed directly using SQL `COUNT(*)` queries.

### User Interface Implementation

The frontend uses responsive CSS grids, `WCAG AA` contrast, `44×44px` touch targets, `React.lazy` code splitting in `App.jsx`, and 10 JSON locale files (`frontend/src/i18n/locales/*.json`) with a Web Speech voice assistant.

### System Integration

Vite proxies `/api/*` requests to FastAPI during development, and FastAPI routes requests cleanly through `backend/router.py` to SQLite and external open APIs.

---

## CHAPTER 5: RESULTS AND DISCUSSION

### Functional Results

- Users can calculate savings, switch between 10 Indian languages, view live solar/air metrics, submit checklists and surveys, and generate printable Green Citizen Certificates.
- Coordinators can manage users, moderate drives/notices, verify pledges, and export Users or Summary CSV files.
- `vite build` transformed `1610` modules in `4.50s` with a main chunk of `464.24 kB` (`gzip: 142.23 kB`).

### Comparison with Existing Systems

Unlike single-purpose portals, C.R.E.A.M. combines CEA-based calculators, Indian subsidy guides, live open telemetry, 10-language UI, and persistent ward tracking in one application.

### Discussion of Results

Route-level code splitting reduced the main JavaScript bundle below `500 kB`, improving initial load speed while keeping all 13 backend API checks passing.

### Limitations of the System

1. Live weather, SDG, and map lookups require internet access on the server.
2. Long-form external article summaries in `ArticlesView.jsx` remain in English to preserve policy accuracy.

---

## CHAPTER 6: TESTING

### Testing Strategy

Backend routes, database persistence, mathematical outputs, and role permissions were tested using `backend/tests/test_api.py`. Frontend compilation was verified with `npm run build`.

### System Testing

End-to-end checks verified registration/login, duplicate email rejection (`409`), checklist validation (`422`), RBAC blocking non-coordinators (`403`), and survey persistence (`201`).

### Test Results

| Test Case | Endpoint / Check | Result |
| :---: | :--- | :---: |
| 1 | `GET /api/health` (`200 OK`) | **PASS** |
| 2 | `GET /api/community/impact-summary` | **PASS** |
| 3 | `POST /api/tools/estimate-practice-impact` (`45.9 kWh`, `₹321.3`, `451.66 kg CO₂`) | **PASS** |
| 4 | `POST /api/auth/register` & `/login` | **PASS** |
| 5 | Duplicate email rejected (`409 Conflict`) | **PASS** |
| 6 | `GET /api/auth/me` profile check | **PASS** |
| 7 | `PUT` & `GET /api/practices/checklist` | **PASS** |
| 8 | Invalid checklist key rejected (`422`) | **PASS** |
| 9 | `POST /api/practices/pledges` (`201 Created`) | **PASS** |
| 10 | `POST /api/community/drives` non-coordinator blocked (`403`) | **PASS** |
| 11 | `GET /api/admin/overview` non-coordinator blocked (`403`) | **PASS** |
| 12 | `GET /api/community/notices` | **PASS** |
| 13 | `POST` & `GET /api/community/surveys` | **PASS** |

**Summary**: `13 / 13` backend API tests passed (`100%`), and `vite build` succeeded cleanly.

---

## CHAPTER 7: CONCLUSION AND FUTURE WORK

### Conclusion

C.R.E.A.M. successfully delivers a unified, multilingual renewable energy awareness and management portal backed by real SQLite data, CEA-calibrated calculators, live open APIs, and coordinator controls.

### Future Work

1. Direct integration with state DISCOM feeder APIs and empanelled vendor lists.
2. Offline-first Progressive Web App (PWA) support for rural field surveys.
3. Full regional-language translation of long-form Knowledge Hub articles.

---

## REFERENCES

1. Central Electricity Authority (CEA), *CO₂ Baseline Database for the Indian Power Sector (0.82 kg CO₂/kWh)*.
2. Ministry of New and Renewable Energy (MNRE), *PM Surya Ghar: Muft Bijli Yojana*, https://pmsuryaghar.gov.in
3. Ministry of New and Renewable Energy (MNRE), *PM-KUSUM Scheme*, https://pmkusum.mnre.gov.in
4. Dept. of Drinking Water and Sanitation, *GOBARdhan Portal*, https://gobardhan.co.in
5. Bureau of Energy Efficiency (BEE), *Standards & Labeling*, https://beeindia.gov.in
6. Open-Meteo, *Solar & Air Quality Open API*, https://open-meteo.com
7. World Bank Open Data, *India SDG 7 Indicators*, https://data.worldbank.org
8. OpenStreetMap Foundation, *Nominatim API*, https://nominatim.openstreetmap.org
