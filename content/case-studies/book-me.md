---
title: "BookMe"
slug: "bookme"
category: "Fintech / Booking Platform"
role: "Design + Build"
platform: "Web App"
problem_summary: "Event vendors lose money to uncommitted clients and double-bookings via WhatsApp."
outcome_summary: "A working MVP allowing vendors to take deposits and instantly lock dates."
status: "Live and demo-able"
stack: ["Next.js 14", "PostgreSQL", "Prisma", "NextAuth.js", "Flutterwave", "Vercel"]
live_url: "https://book-me-nlhi.vercel.app/"
images:
  - src: "/case-studies/bookme/hero-section.png"
    alt: "BookMe landing page hero section"
    caption: "Landing page: Stop losing money to uncommitted clients"
  - src: "/case-studies/bookme/dashboard-overview.png.png"
    alt: "BookMe vendor dashboard overview with revenue and booking stats"
    caption: "Vendor dashboard: overview"
  - src: "/case-studies/bookme/bookings.png.png"
    alt: "BookMe bookings list showing confirmed bookings with deposit and balance"
    caption: "All bookings: status, deposit, and final balance"
  - src: "/case-studies/bookme/quote.png.png"
    alt: "BookMe quote requests tab, empty state"
    caption: "Quote requests tab"
  - src: "/case-studies/bookme/earnings.png.png"
    alt: "BookMe earnings page with monthly breakdown chart"
    caption: "Earnings: monthly breakdown of expected revenue and secured deposits"
  - src: "/case-studies/bookme/calendar.png.png"
    alt: "BookMe calendar view for managing availability"
    caption: "Calendar: managing bookings and availability"
  - src: "/case-studies/bookme/services.png.png"
    alt: "BookMe services management with edit modal and deposit percentage"
    caption: "Services: pricing, deposit percentage, and booking preview"
  - src: "/case-studies/bookme/profile.png.png"
    alt: "BookMe vendor profile page with shareable link and portfolio gallery"
    caption: "Vendor profile: shareable BookMe link and portfolio gallery"
  - src: "/case-studies/bookme/settings.png.png"
    alt: "BookMe settings page with payout setup and booking preferences"
    caption: "Settings: payout setup and daily booking capacity"
  - src: "/case-studies/bookme/client-checkout.png.png"
    alt: "BookMe client-facing vendor profile and booking checkout"
    caption: "Client checkout: what clients see when booking and paying a deposit"
---

## Problem
Event vendors in Nigeria, photographers, makeup artists, decorators, caterers, MCs, were losing money to uncommitted clients. Bookings were confirmed over WhatsApp with nothing but a promise: no deposit, no paper trail, no guarantee. That meant double-bookings when a second client paid first, deposits that got chased for days, and hours lost answering "are you available?" to people who never actually booked.

BookMe replaces that entire back-and-forth with one shareable link. A client picks a date, pays a deposit, and the date is locked instantly, no more holding dates for free.

## Process
Built as the capstone project for the DevAndDesign: Design-to-MVP boot camp, scoped with a full PRD covering the MVP end to end, authentication, vendor profiles, services, availability, booking flow, payments, and the vendor dashboard.

### User Research & Personas
Before designing, I interviewed event vendors (photographers and make-up artists) to understand their booking workflow. The core persona was "The Busy Solo Vendor", who relies entirely on WhatsApp for client communication, uses a notebook or Google Calendar to track dates, and struggles to enforce a deposit policy without seeming unprofessional.

### User Journey & Information Architecture
The journey was designed to be as frictionless as possible for the end client. The architecture was split into two distinct experiences:
1. **Vendor Dashboard**: A private, authenticated space to manage services, set availability, and track revenue.
2. **Public Profile**: A shareable, guest-first checkout page where clients can select a date and pay a deposit without creating an account.

### Wireframes & Prototypes
I started with low-fidelity wireframes to map out the booking flow, focusing heavily on the calendar interaction. The initial prototype revealed that clients found it confusing to select a time if the vendor was booked for the whole day. This led to the decision to default to daily bookings, with an option for vendors to set their daily capacity.

### Design Decisions & Final Designs
Key product decisions:
- **Deposit-first booking model.** Vendors set a deposit percentage (10–100%) per service. The deposit is calculated and shown to the client before checkout, the remaining balance stays the vendor's responsibility to collect outside the platform for MVP. This kept the payment flow simple to build and trust for a first release, while still solving the core problem: no more unpaid, unconfirmed dates.
- **Real-time auto-blocking.** The moment a client's payment clears, that date is automatically blocked on the vendor's calendar, within 5 seconds of the Flutterwave webhook firing. If two clients try to book the same date at once, the first completed payment wins; the second sees the date go unavailable. This directly kills the double-booking problem that was costing vendors money.
- **Guest-first checkout.** Clients can book without creating an account, full name, email, and phone are enough. An account is only offered after payment confirms, which keeps friction low at the exact moment it matters most: checkout.
- **One link, everything.** Each vendor gets a single shareable profile URL (`bookme.app/[vendor-slug]`) with their bio, portfolio, services, and live availability, built to be dropped straight into an Instagram bio or WhatsApp status.
- **Flutterwave over Paystack**, chosen to support Card, Bank Transfer, and USSD in one integration, with webhook-based server-side payment verification so no card data ever touches BookMe's servers.

Designed the vendor dashboard around what a solo vendor actually checks day to day: revenue and deposits collected, upcoming events, an "action needed" panel that's empty when everything's on track, bookings with full payment status, and an earnings view with a daily breakdown chart.

### Challenges & Lessons Learned
The biggest technical and UX challenge was handling concurrent bookings. Implementing a robust webhook-based verification system with Flutterwave ensured that dates were locked instantly, preventing double bookings. I learned that prioritizing the guest checkout experience significantly increases conversion rates for vendors.

## Role
Full design + build, end to end. Designed the product experience (landing page, booking flow, vendor dashboard) and built the working application: database schema, authentication, payment integration via Flutterwave, and deployment on Vercel.

## Outcome
### Results
Live and demo-able. The MVP covers the full loop, vendor signs up, sets services and availability, shares their link, a client books and pays a deposit, the date locks automatically, and both parties get a confirmation. Real bookings, deposits, and client records are visible in the dashboard from actual use during the capstone.

## Visuals
Landing page, vendor dashboard overview, bookings list, quote requests, earnings breakdown, services management, public profile with shareable link, and account settings (payouts, booking capacity, danger zone).

## Stack
Next.js 14 (App Router), TypeScript, PostgreSQL, Prisma, NextAuth.js, Flutterwave, Vercel
