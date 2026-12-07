# GeoPulse — Hyper-Local Retail Mobility Analytics

GeoPulse is a React single-page application prototype for exploring how people move through local retail areas. It brings together a dashboard, CSV upload flow, data-management screens, and retail/mobility analytics views in one responsive interface.

> **Project status:** This repository currently contains a front-end prototype. Several screens use sample data, and there is no connected API, database, or production authentication service. See [Current limitations](#current-limitations) before using it with real data.

## Features

- Dashboard with sample mobility KPIs, a footfall trend chart, and area distribution chart.
- CSV file selection and drag-and-drop upload, with `.csv` and 50 MB size checks.
- Data preview, cleaning, and validation screens.
- Data analysis charts with location, metric, and period filters.
- Mobility analysis, retail insights, visualizations, and reports views.
- Login, signup, and profile screens for demonstrating the navigation flow.
- Client-side routing, lazy-loaded pages, and a custom 404 page.
- Responsive layout and accessible labels for primary controls and navigation.

## Pages and routes

| Route | Page | Purpose |
| --- | --- | --- |
| `/` | Redirect | Redirects to `/login`. |
| `/login` | Login | Demonstrates the sign-in flow. |
| `/signup` | Signup | Demonstrates account creation and password confirmation. |
| `/dashboard` | Dashboard | Summary KPIs and sample charts. |
| `/data-upload` | Data Upload | Select or drop a CSV file. |
| `/data-preview` | Data Preview | Displays sample dataset rows. |
| `/data-cleaning` | Data Cleaning | Presents data quality issues and selectable cleaning actions. |
| `/data-validation` | Data Validation | Displays example validation results. |
| `/data-analysis` | Data Analysis | Filterable charts for footfall, revenue, and movements. |
| `/mobility-analysis` | Mobility Analysis | Sample movement totals by time of day. |
| `/retail-insights` | Retail Insights | Example location and retail metrics. |
| `/visualizations` | Visualizations | Example visualization summary cards. |
| `/reports` | Reports | Example monthly and data-quality summary. |
| `/profile` | Profile | Example account information. |

Unknown routes show the 404 page.

## Technology

- React 19
- Vite 8
- React Router 7
- Recharts for charts
- Lucide React for icons
- Tailwind CSS and a project stylesheet
- Axios, Leaflet, and React Leaflet are present as dependencies for potential API and map functionality; the current prototype does not connect them to a live service or map screen.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm

## Getting started

From the project directory:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production build and preview

Create a production build:

```sh
npm run build
```

Preview that build locally:

```sh
npm run preview
```

The generated static assets are written to `dist/`. When deploying, configure the hosting provider to serve `index.html` as the fallback for application routes so direct visits to paths such as `/dashboard` work.

## Prototype data behavior

- Dashboard charts, metrics, and most analytics pages use values defined in the front-end source; they are illustrative and are not calculated from a live dataset.
- CSV upload reads the selected file in the browser and saves its name, size, MIME type, upload timestamp, and up to 20 non-empty lines in `localStorage` under `geopulse:last-upload`. It then navigates to the preview page.
- The preview page currently shows its own built-in sample rows and does not parse the saved CSV into table rows.
- Cleaning actions currently update the interface only; they do not transform or save a dataset.
- Validation results are examples and are not computed against an uploaded file.
- Signup stores the entered name and email under `geopulse:account`; it does not store the password or create a server account.
- Login accepts the submitted email and stores it under `geopulse:session`; it does not authenticate credentials or protect routes.
- These values live in the current browser's `localStorage`. Clearing browser storage removes them.

Do not treat the current screens as a secure account system or as a source of verified business analytics.

## Sample dataset



The file has **1,500 records** and **14 columns**:

| Column | Description |
| --- | --- |
| `event_id` | Unique identifier for a recorded event. |
| `customer_id` | Customer identifier associated with the event. |
| `visit_timestamp` | Date and time of the visit. |
| `location_id` | Identifier for the location. |
| `location_name` | Neighborhood/location name. |
| `area_type` | Area classification, such as Commercial, Market, Mixed Use, or Residential. |
| `latitude`, `longitude` | Geographic coordinates. |
| `retail_category` | Retail category, such as Grocery, Pharmacy, or Food & Beverage. |
| `store_id` | Store identifier. |
| `visit_duration_min` | Visit duration in minutes. |
| `visit_type` | Visit classification, such as Purchase, Pickup, Store Visit, or Window Shopping. |
| `transport_mode` | Recorded transport mode. |
| `transaction_amount_inr` | Transaction amount in Indian rupees (INR). |

The records span **2026-10-01 through 2026-11-15** and cover eight named locations: Devaraja Market, Gokulam, Hebbal, Jayalakshmipuram, Kuvempunagar, Nazarbad, Saraswathipuram, and Vijayanagar. The file contains 392 distinct customer IDs, 8 location IDs, and 60 store IDs.

### Dataset quality review and cleaning

A read-only review of the supplied CSV found:

- All 14 columns are populated for all 1,500 rows.
- All 1,500 `event_id` values are unique, and there are no exact duplicate rows.
- All timestamps parse as date/time values.
- Latitude/longitude values are within valid coordinate ranges.
- Visit durations and transaction amounts are non-negative.
- Some transaction amounts are zero. These were retained because zero can be meaningful for non-purchase visit types; it should not be treated as missing data without a domain rule.

Based on these checks, no rows needed to be removed or imputed in this review. This describes a quality assessment of the supplied file, **not an automated cleaning operation performed by GeoPulse**. In the current application, the Data Cleaning page shows fixed example issue counts (58 missing values, 24 duplicates, and 7 invalid entries); its checkboxes and **Clean Data** button only update the interface and do not modify this CSV. The Data Validation page likewise displays example results, not a validation run against the file.

## Project structure

```text
public/                 Static assets
src/
  assets/               Icons and images
  components/           Reusable UI component modules
  context/              Context module placeholders
  hooks/                Custom hook modules
  layouts/              Layout module placeholders
  pages/                Route-level screens
  services/              API and data-service placeholders
  utils/                Shared utility placeholders
  App.jsx               Router and lazy-loaded route definitions
  index.css             Application styles
  main.jsx              React entry point
index.html              Vite HTML entry
vite.config.js          Vite build configuration
```

Some component, context, hook, layout, service, and utility modules are scaffolding or placeholders and are not yet part of the active page flows.

## Current limitations and next steps

To turn the prototype into a production analytics application:

1. Add a backend/API and persistent data storage.
2. Parse and validate uploaded CSV content, then use the same dataset throughout preview, cleaning, validation, and analysis.
3. Implement actual cleaning operations and dataset exports.
4. Connect charts and reports to calculated data rather than sample values.
5. Add secure authentication, authorization, and protected routes.
6. Add automated tests and user-facing error handling for API and file-processing failures.

## Available npm scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Build the app for production. |
| `npm run preview` | Preview the production build locally. |
