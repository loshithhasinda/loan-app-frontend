# Loan Collection Management System (Phase 1) - Software Requirements Specification

Version: 1.0\
Status: Draft for User Approval

## 1. Project Overview

A mobile-responsive web application for a single delivery driver to
manage credit (loan) balances issued to shops and record collections
until loans are settled.

## 2. Objectives

-   Track loans given to shops.
-   Record full and partial payments.
-   View outstanding balances.
-   Generate receipts.
-   View dashboards and reports.
-   Keep the system simple for Phase 1.

## 3. Scope

### In Scope

-   Google authentication
-   Area management
-   Road management
-   Shop management
-   Loan management
-   Payment collection
-   Receipt generation (PDF)
-   Dashboard
-   Reports
-   Mobile responsive UI

### Out of Scope

-   Multiple users
-   Product/item management
-   Inventory
-   Expenses
-   GPS
-   Offline mode
-   Notifications
-   WhatsApp integration

## 4. User Roles

Single user (Delivery Driver).

## 5. Functional Requirements

### 5.1 Authentication

-   Sign in with Google.
-   Logout.
-   One authenticated user.

### 5.2 Area Management

Fields: - Area Name - Status (Active/Inactive)

Functions: - Create - Edit - Disable - List

### 5.3 Road Management

Fields: - Area - Road Name - Status

Functions: - Create - Edit - Disable - List

### 5.4 Shop Management

Fields: - Shop Name - Owner Name - Contact Number - Area - Road -
Address - Status

Functions: - Create - Edit - Search - Disable

### 5.5 Loan Management

Fields: - Loan Number (Auto) - Shop - Loan Date - Loan Amount -
Description - Notes - Next Visit Date - Status (Pending / Partial /
Settled)

Functions: - Create Loan - Edit Loan (before payment) - View Loan - List
Loans - Filter by Shop, Area, Road, Status and Date

Business Rules: - One shop may have multiple loans. - Payments belong to
one specific loan. - Status updates automatically.

### 5.6 Payment Collection

Fields: - Receipt Number (Auto) - Loan - Payment Date - Amount - Payment
Type (Cash / Bank Transfer / Cheque) - Reference Number - Notes

Functions: - Record Payment - View Payment History

Business Rules: - Multiple partial payments allowed. - Balance
recalculated automatically. - Loan marked Settled when balance reaches
zero.

### 5.7 Receipt

Generate receipt after each payment.

Receipt includes: - Receipt Number - Shop - Loan Number - Date -
Amount - Payment Type - Remaining Balance

Actions: - View - Download PDF

## 6. Dashboard

Cards: - Total Outstanding - Today's Collections - Active Shops -
Pending Loans

Lists: - Recent Payments - Upcoming Visits

## 7. Reports

### Outstanding Report

Columns: - Shop - Loan Number - Loan Amount - Paid Amount - Balance

### Collection Report

Columns: - Date - Shop - Loan - Payment Type - Amount

### Shop Statement

Running statement: - Date - Description - Debit - Credit - Balance

## 8. Database Overview

### Users

-   id
-   googleId
-   name
-   email

### Areas

-   id
-   name
-   status

### Roads

-   id
-   areaId
-   name
-   status

### Shops

-   id
-   shopName
-   ownerName
-   contactNumber
-   areaId
-   roadId
-   address
-   status

### Loans

-   id
-   loanNumber
-   shopId
-   loanDate
-   loanAmount
-   description
-   notes
-   nextVisitDate
-   status

### Payments

-   id
-   receiptNumber
-   loanId
-   paymentDate
-   amount
-   paymentType
-   referenceNumber
-   notes

## 9. User Flow

1.  Login
2.  Create Area
3.  Create Road
4.  Create Shop
5.  Create Loan
6.  Record Payment(s)
7.  Generate Receipt
8.  View Reports

## 10. Prototype Scope

Prototype screens: - Login - Dashboard - Area List - Road List - Shop
List - Shop Details - Loan List - Create Loan - Loan Details - Record
Payment - Receipt - Reports

Prototype uses mock data only.

## 11. Non-Functional Requirements

-   Responsive (mobile-first)
-   Fast loading
-   Simple UI
-   Secure authentication
-   Clean navigation
-   Modern design

## 12. Recommended Technology

Frontend: - React - TypeScript - Material UI

Backend: - Node.js - Express

Database: - MongoDB

Authentication: - Google OAuth

Hosting: - Vercel (Frontend) - Render (Backend) - MongoDB Atlas

## 13. Acceptance Criteria

-   User can login.
-   User can manage Areas, Roads and Shops.
-   User can create loans.
-   User can record multiple payments.
-   Loan balance updates automatically.
-   Receipts can be downloaded.
-   Dashboard displays summary.
-   Reports filter correctly.
-   Application is usable on mobile.

## 14. Phase 2 Roadmap

-   Multiple users
-   Product-level loan entries
-   GPS shop locations
-   WhatsApp sharing
-   Offline support
-   Notifications
-   Analytics
-   Export to Excel

## 15. Estimated Timeline

  Phase                  Duration
  ---------------------- -----------
  UI Prototype           2--3 Days
  Backend APIs           3 Days
  Frontend Integration   4 Days
  Reports & PDF          2 Days
  Testing                2 Days

Estimated MVP: 2 Weeks
