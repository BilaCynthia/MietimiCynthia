---
title: "FleetDrive"
slug: "fleetdrive"
category: "Logistics / Mobile App"
role: "Design"
platform: "Mobile App"
problem_summary: "Drivers juggle compliance, inspections, and dispatch communication across disparate tools."
outcome_summary: "A unified shift app covering DVIR, HOS tracking, and load navigation."
status: "Solo design project, Figma prototype shipped"
stack: []
images:
  - src: "/case-studies/fleet-drive/Fleetdrive-cover-image.png.png"
    alt: "FleetDrive Cover Image"
    caption: "FleetDrive Mobile App Design"
  - src: "/case-studies/fleet-drive/home-and-nav.png.png"
    alt: "FleetDrive home and navigation screen"
    caption: "Home and Nav: turn-by-turn navigation and drive-time statistics"
  - src: "/case-studies/fleet-drive/pickup-and-delivery.png.png"
    alt: "FleetDrive pickup and delivery confirmation"
    caption: "Pickup & Delivery: freight confirmation with photo proof"
  - src: "/case-studies/fleet-drive/loads.png.png"
    alt: "FleetDrive active and upcoming loads"
    caption: "Loads: route and status overview at a glance"
  - src: "/case-studies/fleet-drive/hos-logs-1.png.png"
    alt: "FleetDrive HOS logs and duty status"
    caption: "HOS Logs: driving hours and compliance tracking"
  - src: "/case-studies/fleet-drive/hos-logs-2.png.png"
    alt: "FleetDrive HOS alert warning"
    caption: "HOS Alert: high-contrast warning before compliance limits"
  - src: "/case-studies/fleet-drive/dvir.png.png"
    alt: "FleetDrive DVIR pre-trip inspection"
    caption: "DVIR: pre-trip vehicle inspection and defect reporting"
  - src: "/case-studies/fleet-drive/chat.png.png"
    alt: "FleetDrive dispatcher and fleet manager chats"
    caption: "Chat: real-time communication with dispatch"
---

## Problem
Truck drivers are required to track a lot in a single shift, hours of service compliance, pre-trip vehicle inspections, load pickup and delivery confirmation, and communication with dispatch, often across separate tools or paper logs that don't talk to each other. A missed DVIR defect or an HOS violation isn't just an inconvenience, it's a compliance risk. FleetDrive was designed as the single app a driver needs open for their entire shift.

## Process
Solo design project built entirely in Figma, scoped specifically to the **driver-facing experience**, no dispatcher or fleet manager dashboard was designed as part of this project.

Core flows designed:
- **Home**: today's drive-time statistics with a visual progress bar toward the daily limit, earnings and miles snapshot, and the active load with a clear step tracker (dispatched → picked up → en route → delivered)
- **DVIR (pre-trip inspection)**: checklist grouped by system (tires and wheels, lights and signals), pass/pending states per item, and a defect-reporting flow that classifies severity (Minor / Major / OOS) and notifies dispatch automatically
- **HOS Logs**: current duty status, driving/on-duty/cycle hours tracked against FMCSA limits with radial time-remaining indicators, a status-change flow with mandatory ELD-recorded notes, and a proactive HOS alert warning the driver before they hit a compliance limit
- **Loads**: active, upcoming, and completed loads with route and status at a glance
- **In-trip navigation and delivery**: turn-by-turn directions tied to the active load, a pickup confirmation step requiring odometer reading and photos of freight, and the same pattern repeated for delivery confirmation with recipient details

Key design decisions:
- Built the HOS alert as an interruptive, high-contrast dark screen, deliberately different from the rest of the app's light UI, so a compliance warning is impossible to miss mid-shift.
- Photo-of-freight capture is required at both pickup and delivery, giving drivers a built-in paper trail without needing a separate app.
- Kept the bottom navigation to five core tabs (Home, Loads, HOS, DVIR/Tools, Chats) so nothing critical is ever more than one tap away while driving.

## Role
Design only, solo. No build, this was designed and prototyped in Figma; no dispatcher or fleet manager views were part of the scope.

## Outcome
A fully clickable Figma prototype covering the complete driver shift loop, from pre-trip inspection through active load navigation to delivery confirmation and HOS compliance tracking.

## Visuals
Home dashboard, DVIR inspection and defect reporting, loads overview, dispatcher/fleet manager chats, HOS logs and status change, HOS compliance alert, in-app navigation, and pickup/delivery confirmation with photo proof.

## Stack
Design only, Figma prototype, no build stack.
