# WeManage - Open Banking Platform 🏦

A comprehensive open-banking PWA built for individuals, businesses, and banks. WeManage brings every bank, fintech, and digital wallet under one intelligent, secure dashboard with **professional collapsible navigation** — powered by AI and protected through zero-knowledge encryption and blockchain-linked audit trails.

## ✨ Navigation System

### **Professional Collapsible Sidebar**
- **Desktop Mode**: Toggle between icon-only (3rem) and full view (16rem) with `Ctrl/Cmd + B`
- **Mobile Mode**: Slide-in drawer (18rem) with touch-optimized controls
- **Smart Grouping**: Features organized by category (Overview, Transactions, Tools, etc.)
- **Persistent State**: Sidebar preference saved in cookies (7 days)
- **Tooltips**: Hover over icons in collapsed mode for labels
- **Keyboard Shortcut**: `Ctrl/Cmd + B` for instant toggle
- **Responsive**: Automatically adapts to screen size

## Features

### For Personal Users
- **Unified Dashboard**: View all bank accounts, balances, and transactions in one place
- **FairScore**: AI-powered credit scoring system with improvement recommendations
- **Spending Analytics**: Interactive charts and AI insights on spending patterns
- **Automated Payments**: Set up recurring transfers and bill payments
- **Transaction Feed**: Unified view of all transactions across linked accounts
- **Audit Trail**: Blockchain-verified activity log with full transparency

### For Business Users
- **Business Dashboard**: Comprehensive overview of business finances
- **Automated Payroll**: Process payroll with face verification and blockchain audit
- **Employee Management**: Manage employees with Decentralized Identities (DIDs)
- **Vendor Management**: Track and pay vendor invoices
- **Tax Calculator**: Smart tax estimation based on revenue
- **Business Analytics**: AI-powered insights on cashflow, revenue, and expenses

### Security & Privacy
- **Zero-Knowledge Encryption**: Your data is encrypted end-to-end
- **Decentralized Identity (DID)**: Unique blockchain-linked identifier for each user
- **Blockchain Audit Trail**: Immutable log of all activities
- **Face Verification**: Biometric authentication for sensitive operations
- **Transaction Confirmation**: Unified PIN/Face ID verification for all transactions
- **BVN Verification**: Secure identity verification using Bank Verification Number
- **Emergency Freeze**: Instantly suspend all data access for 48 hours

### Transaction Confirmation System
WeManage features a unified transaction confirmation modal that appears for all financial operations:
- **Dual Authentication**: Choose between 4-digit PIN or Face ID verification
- **Real-time Camera**: Live face capture with progress indicator
- **Transaction Details**: Clear display of amount, recipient, and source account
- **Mobile-Optimized**: Touch-friendly numeric keypad (375-430px viewports)
- **Success Animation**: Visual confirmation with green checkmark
- **Blockchain Logging**: All confirmations logged to audit trail with DID

Supported transaction types:
- Money transfers (personal & business)
- Bill payments (electricity, cable, internet, airtime, data)
- Payroll execution (bulk employee payments)
- Vendor disbursements
- Automated payment approvals

## Design

- **Brand Colors**: Wema Bank purple (#4A005E), deep purple (#370046), accent pink (#E847AE)
- **Fonts**: 
  - Manrope (headers)
  - DM Sans (body)
  - JetBrains Mono (data, balances, codes)
- **Mode**: Light mode default with dark mode toggle
- **Responsive**: Mobile-first PWA design

## Technology Stack

- **Frontend**: React with TypeScript
- **Styling**: Tailwind CSS v4.0
- **UI Components**: shadcn/ui
- **Backend**: Supabase (Edge Functions with Hono)
- **Database**: Supabase KV Store
- **Authentication**: Supabase Auth
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

1. The application will start on the landing page
2. Click "Get Started" to begin onboarding
3. Select your role (Personal or Business)
4. Enter your BVN for verification
5. Complete face verification
6. Grant data access permissions
7. Your Decentralized Identity (DID) will be created
8. Bank accounts will be automatically linked via Open Banking

## Key Flows

### Personal User Flow
Landing → BVN Entry → Face Verification → Consent → DID Display → Personal Dashboard

### Business User Flow
Landing → BVN Entry → Face Verification → Consent → DID Display → Business Dashboard

## Important Notes

⚠️ **Prototype Notice**: This is a demonstration prototype. In production:
- BVN and face verification would integrate with real identity services
- Open Banking would connect to actual bank APIs
- Blockchain integration would use a production-grade network
- All PII would be handled with appropriate security measures and compliance certifications

## License

Built for trust. Powered by Wema Bank.
© 2025 WeManage. All rights reserved.
