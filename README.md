# Frontend (Transaction Reconciliation UI)

## Overview

This is a simple React app built to interact with the transaction APIs.

It allows:

* Adding incoming transactions
* Adding outgoing transactions
* Viewing unmatched transactions in a table

UI is intentionally kept simple but functional.

---

## Tech Stack

* React (Vite)
* Tailwind CSS
* Axios

---

## Setup

### 1. Install dependencies

```bash
cd frontend
npm install
```

---

### 2. Environment variables

Create a `.env` file in the frontend root:

```env
VITE_API_BASE_URL=http://localhost:5000
```

> Note: In Vite, all environment variables must start with `VITE_`

---

### 3. Run app

```bash
npm run dev
```

Runs on:

```
http://localhost:5173
```

---

## Features

### 1. Transaction Forms

* Separate forms for incoming and outgoing
* Inline validation
* Prevents invalid submission
* Shows loading state on submit
* Shows success/error alerts

---

### 2. Unmatched Transactions Table

* Displays:

  * id
  * transaction_id
  * reference_id
  * amount
  * type
  * status
  * created_at
* Handles empty state
* Styled using Tailwind

---

### 3. Pagination

* Next / Previous buttons
* Page info displayed
* Data fetched based on page

---

### 4. View Switching

* Default: Table view
* Buttons:

  * Add Incoming
  * Add Outgoing
* Clicking replaces current view (no routing used)

---

## Code Structure

```
src/
  components/
  hooks/
  services/
```

* `components` → UI (forms, table)
* `hooks` → custom logic (data fetching)
* `services` → API calls

---

## API Integration

Centralized API layer using axios:

* createIncoming
* createOutgoing
* getUnmatched

Base URL is configured using environment variables.

---

## State Management

* useState for local state
* useEffect for API calls
* custom hook for transactions

---

## UX Details

* Buttons disabled during API calls
* Inline validation errors
* Alerts for success/failure
* Loading indicator in table

---

## Notes

* No external state library used (kept simple)
* No routing (not required for scope)
* Focus was on functionality and clarity

---

## Possible Improvements

* Replace alerts with toast notifications
* Add form reset animations
* Add filtering/search
* Add status badges with colors
* Introduce routing if app grows

---
