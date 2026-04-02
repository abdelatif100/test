# Product Requirements Document (PRD)
## Dashboard for Gaming Console Store & Game Installation Requests

**Document Version:** 1.0  
**Author:** Software Engineering Team  
**Date:** March 31, 2026  

---

## 1. Introduction

### 1.1 Purpose
This document outlines the requirements for a dashboard application designed to manage a gaming console retail business. The dashboard enables store staff to:
- Showcase and manage gaming consoles available for sale (any platform, categorized).
- Handle customer requests for game installations on modified/jailbroken consoles.
- Optionally import product and game data from an external database using an API key.

### 1.2 Scope
The system is a web‑based dashboard with two primary modules:
1. **Store Module** – CRUD operations for gaming consoles, with categorization and inventory tracking.
2. **Installation Requests Module** – Manage customer requests for game installations, including game lists and status tracking.
3. **API Integration** – Fetch console/game details from an external source via REST API using an API key.

The dashboard is intended for internal use by store employees (administrators, technicians, front‑desk staff).

---

## 2. Functional Requirements

### 2.1 Common UI Components
- **Navigation:** Two tabs or a sidebar menu to switch between “Store” and “Installation Requests”.
- **Responsive Layout:** Optimized for desktop (1920x1080) but functional on tablets (horizontal scrolling for tables).
- **Search & Filter:** Each module provides search and filter controls.

### 2.2 Store Module

#### 2.2.1 Console Listing
- Display consoles in a table or card grid with the following fields:
  - **Image** (thumbnail)
  - **Category** (e.g., PlayStation, Xbox, Nintendo, Retro, Handheld)
  - **Console Name** (e.g., PlayStation 5, Nintendo Switch OLED)
  - **Storage Capacity** (if applicable)
  - **Firmware/System Version** (relevant for jailbreak compatibility)
  - **Included Accessories**
  - **Condition** (New, Used – Excellent, Refurbished)
  - **Price** (numeric, local currency)
  - **Quantity Available** (integer)
  - **Actions** (Edit, Delete)

#### 2.2.2 Console Management
- **Add Console:** Form with all fields above. Category is selected from a predefined list (admin‑configurable).  
  - **External Data Fetch:** An optional field “External ID” and a button “Fetch from API”. When clicked, the system calls the configured external endpoint with the API key and the provided ID; upon success, it auto‑populates the form. Staff can then modify any field before saving.
- **Edit Console:** Similar to Add, with a “Refresh from API” button to update the console’s data from the external source.
- **Delete Console:** Requires confirmation before removal.
- **Bulk Import (Optional):** Ability to upload a CSV of external IDs to import multiple consoles at once.

#### 2.2.3 Filters & Search
- **Search:** Free‑text search on console name.
- **Filters:** Category, Condition, Price range (min‑max), Quantity availability.

### 2.3 Installation Requests Module

#### 2.3.1 Request Listing
- Display requests in a table with columns:
  - **Customer Name**
  - **Phone Number**
  - **Console Type** (chosen from the existing consoles in the store database or free‑text)
  - **Category** (auto‑populated based on console selection)
  - **Received Date**
  - **Status** (Pending, In Progress, Completed, Delivered) with color coding
  - **Actions** (View/Edit, Change Status)

#### 2.3.2 Request Management
- **Add Request:** Form with:
  - Customer name, phone
  - Console selection (dropdown populated from store consoles – allows free‑text if console not in inventory)
  - Category (auto‑fills)
  - Received date (defaults to today)
  - Notes (optional)
  - Game list section (see below)
- **Edit Request:** Modify customer details, console, or notes.
- **Change Status:** Dropdown to update status; optionally add a comment.
- **Delete Request:** With confirmation.

#### 2.3.3 Game List within a Request
- Each request contains a sub‑list of games to be installed.
- **Fields per game:**
  - Game Name
  - Estimated Size (GB)
  - Installation Status (Not Started, Installed, Failed)
  - Notes (e.g., “requires DLC”, “needs firmware update”)
- **Actions:**
  - Add Game: Form with game name, size, notes.  
    - **External Data Fetch:** Option to enter an external game ID and click “Fetch Game Details” to auto‑fill name, size, and other metadata from the external API.
  - Edit Game
  - Delete Game
- **View Game Details:** An icon next to each game that triggers a modal showing current information from the external API (if configured).

#### 2.3.4 Search & Filter
- **Search:** By customer name or phone number.
- **Filters:** By Category, Status, and date range (received date).

---

## 3. API Integration (External Data Source)

### 3.1 Configuration
- A dedicated **Settings** page (or section) accessible to administrators.
- **Fields:**
  - **Base URL** – Endpoint of the external API (e.g., `https://api.external.com/v1`)
  - **API Key** – Secret key; stored encrypted.
  - **Data Types Supported** – Checkboxes: Consoles, Games, or both.
  - **Test Connection** – Button to validate the endpoint and key.
- All API calls from the dashboard use this configuration.

### 3.2 Fetch Flow
1. User enters an external ID (console ID or game ID) in the respective form.
2. User clicks “Fetch from API”.
3. System sends a GET request to `{Base URL}/{resource}/{id}?api_key={API Key}` (or appropriate authentication header).
4. On success (200 OK), the response data populates the corresponding fields.
5. On failure, a user‑friendly error message is displayed (e.g., “Invalid ID”, “API key expired”, “Service unavailable”).

### 3.3 Error Handling
- Timeout: 5 seconds; if exceeded, show timeout error.
- Rate limiting: The system should respect any rate limits indicated by the external API (configurable retry logic if needed).

---

## 4. Non‑Functional Requirements

### 4.1 Performance
- Page load time < 2 seconds.
- API fetch operations should complete within 3 seconds under normal network conditions.
- Support at least 10 concurrent users without degradation.

### 4.2 Security
- API key stored encrypted at rest (AES‑256).
- All external API calls made server‑side to avoid exposing the key to client.
- Role‑based access control (optional – admin vs. staff) if required in future.

### 4.3 Usability
- Clear visual separation between modules.
- Statuses color‑coded (Pending – yellow, In Progress – blue, Completed – green, Delivered – gray).
- Confirm dialogs for destructive actions (delete, status change to Delivered).
- Tooltips for critical fields.

### 4.4 Maintainability
- Categories (PlayStation, Xbox, etc.) are configurable via admin interface without code changes.
- External API integration is modular, allowing easy replacement or addition of other data sources.

---

## 5. User Interface (Wireframe Outline)

### 5.1 Dashboard Layout
```
+--------------------------------------------------+
|  [Store]  [Installation Requests]  [Settings]   |
+--------------------------------------------------+
|                                                  |
|  (Content area for selected module)              |
|                                                  |
+--------------------------------------------------+
```

### 5.2 Store Module
- Top bar: “Add Console” button, search bar, filter dropdowns.
- Console table: columns as defined in 2.2.1.
- In “Add/Edit Console” modal, include “External ID” and “Fetch” button.

### 5.3 Installation Requests Module
- Top bar: “Add Request” button, search, filter by status/category/date.
- Request table: rows expandable or a separate panel to show game list.
- In “Add Game” modal, include “External Game ID” and “Fetch Game Details” button.

### 5.4 Settings Page
- Simple form for API configuration with “Test Connection” feedback.
- Option to enable/disable API features.

---

## 6. Assumptions & Dependencies
- External API provides REST endpoints for consoles and games with predictable JSON schemas.
- The store has a stable internet connection for API features.
- Backend will be developed in a technology stack that supports secure API key storage (e.g., Node.js, Python, PHP).

---

## 7. Future Enhancements (Optional)
- Billing/Invoicing integration.
- Customer history and loyalty tracking.
- Automated notifications (SMS/email) when installation is complete.
- Support for multiple API sources.
- Mobile‑optimized version for staff use.

---

## 8. Glossary
| Term | Definition |
|------|------------|
| API Key | A unique token used to authenticate requests to an external service. |
| Category | A classification of gaming consoles (e.g., PlayStation, Xbox). |
| External ID | The unique identifier of a console or game in the external database. |
| Installation Request | A customer’s order to have games installed on their console. |
| Modified / Jailbroken Console | A console altered to run unsigned software, allowing game installations from external sources. |

---

**End of Document**