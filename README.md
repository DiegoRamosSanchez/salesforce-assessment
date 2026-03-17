# Salesforce Developer Assessment — Acme Services

**Candidate:** Diego Ramos Sanchez
**Date:** March 17, 2026
**Org Type:** Salesforce Developer Edition

---

## 1. What Was Built

A full vertical slice on a Salesforce Developer Edition org for Acme Services, enabling sales reps to manage **Engagements** and related activities. The deliverables include:

- Custom object `Engagement__c` with full data model
- Activities (Tasks, Emails, Events) on Engagement, Account, and Opportunity
- Lightning Record Page with custom LWC
- Two List Views with a chart
- Lightning Web Component `engagementSummary` + Apex controller
- Record-Triggered Flow on Opportunity
- Custom Report Type + Report with chart

---

## 2. Assumptions

- A single Developer Edition org was used for all work.
- The Stage value `Negotiation/Review` exists in the Opportunity picklist (standard DE org value).
- "2 business days" was implemented as `TODAY() + 2` (calendar days) since Flow has no native business-day function.
- The LWC uses the API name `Oportunidad__c` for the Related Opportunity lookup (Spanish-locale org).
- Activities were logged manually to demonstrate the Activity Timeline functionality.
- The Flow creates a Task on the Opportunity itself (`WhatId = Opportunity Id`) since no guaranteed Related Engagement field exists on Opportunity in the base setup.

---

## 3. How to Test Each Item

### 3.1 — Activities (Tasks, Email, Events)
1. Navigate to: **Ventas app → Engagements → Acme Consulting Engagement**
2. Open the Activity panel on the right — verify 3 entries:
   - `Follow-up call with Acme` (Call / Task)
   - `Engagement Update` (Email)
   - `Kickoff Meeting - Acme` (Event)
3. Repeat on **Acme Corp** (Account) and **Acme Corp Deal** (Opportunity) to confirm activities are logged there too.

### 3.2 — Lightning Record Page
1. Navigate to: **Engagements → Acme Consulting Engagement**
2. Verify the following components appear on the page:
   - Highlights Panel
   - Details section
   - `Engagement Summary` LWC card
   - Open Activities list
   - Activity Timeline
3. Page is set as the default org-wide record page for `Engagement__c`.

### 3.3 — List Views
1. Navigate to the **Engagements** tab.
2. Switch to **"My Open Engagements"** — confirm only non-Completed records owned by you appear.
3. Switch to **"Q Engagements by Account"** — click the chart icon to see the **Donut chart** showing `Sum of Budget` grouped by `Account`.

### 3.4 — LWC (engagementSummary) + Apex
1. On the **Acme Consulting Engagement** record page, locate the **Engagement Summary** card.
2. Verify it displays:
   - Opportunity Amount: `USD 50,000`
   - Completed Tasks count
   - Upcoming Events count
3. Click **"Quick Follow-Up Call"** — a success toast appears.
4. Refresh the page — verify a new Task appears in the Activity Timeline:
   - Subject: `Follow-up on Acme Consulting Engagement`
   - Type: Call
   - Due Date: tomorrow

### 3.5 — Flow Automation
1. Navigate to **Acme Corp Deal** (Opportunity).
2. Click **Modify** and change `Stage` to `Negotiation/Review`, then **Save**.
3. Check the Activity Timeline — verify a new Task was created:
   - Subject: `Prepare proposal`
   - Priority: `High`
   - Due Date: today + 2 days
   - Assigned To: Opportunity Owner

### 3.6 — Report + Chart
1. Navigate to **Reports** → find **"Engagement Pipeline"**.
2. Verify columns: `Engagement Name`, `Opportunity Name`, `Account`, `Status`, `Amount`, `Start Date`, `End Date`.
3. Verify the **bar chart** shows `Sum of Amount` grouped by `Status`.

---

## 4. LWC & Apex File Paths

| Component / Class | Path |
|---|---|
| `engagementSummary` (LWC) | `force-app/main/default/lwc/engagementSummary/` |
| `engagementSummary.html` | `force-app/main/default/lwc/engagementSummary/engagementSummary.html` |
| `engagementSummary.js` | `force-app/main/default/lwc/engagementSummary/engagementSummary.js` |
| `engagementSummary.js-meta.xml` | `force-app/main/default/lwc/engagementSummary/engagementSummary.js-meta.xml` |
| `EngagementSummaryController` (Apex) | `force-app/main/default/classes/EngagementSummaryController.cls` |

---

## 5. Report & List View Names

| Type | Name | Notes |
|---|---|---|
| Report | `Engagement Pipeline` | Bar chart: Sum(Amount) by Status |
| Custom Report Type | `Engagements with Opportunities` | Primary: Engagement, Lookup: Opportunity |
| List View | `My Open Engagements` | Filter: Status != Completed, Owner = Me |
| List View | `Q Engagements by Account` | Donut chart: Sum(Budget) by Account |

---

## 6. Flow Details

| Field | Value |
|---|---|
| Flow Name | `Opportunity Stage Flow` |
| Type | Record-Triggered Flow |
| Object | Opportunity |
| Trigger | Record updated — Stage equals `Negotiation/Review` |
| Execution | Only when record transitions to meet the condition |
| Action | Create Task: Subject = `Prepare proposal`, Priority = `High`, Status = `Not Started`, Due Date = `TODAY() + 2`, Assigned To = Opportunity Owner |

---

## 7. Evidence Screenshots

### Screenshot 1 — Engagement Record Page + LWC
> Shows the full Engagement record page with Highlights Panel, Details, Engagement Summary LWC, Open Activities, and Activity Timeline.

![Engagement Record Page](screenshots/1_engagement_record_page_lwc.png)

---

### Screenshot 2 — Logging a Call / Email / Event
> Shows the Activity Timeline with all 3 activities: Call, Email, and Event.

![Activities](screenshots/2_logging_call_email_event.png)

---

### Screenshot 3 — Flow Firing
> Shows the Task "Prepare proposal" created after changing Opportunity Stage to Negotiation/Review.

![Flow Firing](screenshots/3_flow_firing.png)

---

### Screenshot 4 — Engagement Pipeline Report + Chart
> Shows the report with all columns and the bar chart grouped by Status.

![Report](screenshots/4_report_chart.png)

---

### Screenshot 5 — List View Chart
> Shows the "Q Engagements by Account" list view with the Donut chart.

![List View Chart](screenshots/5_list_view_chart.png)

---

## 8. Technical Stack

- **Platform:** Salesforce Developer Edition
- **Languages:** Apex, JavaScript (LWC), HTML, XML
- **Tools:** Salesforce CLI, VS Code, Salesforce Extension Pack
- **Deploy:** `sf project deploy start --source-dir force-app/main/default`

---

> All components deployed via Salesforce CLI to Developer Edition org. No hardcoded IDs used anywhere.