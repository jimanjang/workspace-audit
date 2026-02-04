# Workspace Audit

Check and monitor your Google Workspace security posture, compliance, and risk factors with a modern, inclusive dashboard.

![Workspace Audit Dashboard](public/dashboard-preview.png)

## 🚀 Overview

**Workspace Audit** is a specialized tool designed for Google Workspace administrators to get a clear, high-level view of their organization's security health. It provides deep insights into configuration settings across various Google services, highlighting risks and compliance gaps.

### Key Features

*   **📊 Security Dashboard**: Real-time visualization of your security health score, risk counts, and critical passing checks.
*   **🛠 "Fix in Admin Console"**: Seamless integration that directs you to the exact setting page in the Google Admin Console to resolve security issues that cannot be modified directly via API.
*   **🕰 Security Timeline**: Track changes and audit history of security settings to monitor remediation progress.
*   **🔍 Core Security Audits**:
    *   **Identity & Authentication**: Monitor MFA enforcement, password policies, and session controls.
    *   **Legal & Compliance**: Track retention rules and legal hold status.
    *   **API Controls**: Audit third-party access and scope usage.
*   **⚡ Unified Scanning Engine**: Robust data parsing that consolidates Cloud Identity API results into actionable dashboard items across all services.
*   **Modern UI/UX**: Built with Next.js App Router, shadcn/ui, and Tailwind CSS for a premium, dark-themed experience.

## 🛠 Tech Stack

*   **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Components**: [Radix UI](https://www.radix-ui.com/) & [shadcn/ui](https://ui.shadcn.com/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Auth**: [NextAuth.js](https://next-auth.js.org/)
*   **API Integration**: [Google APIs Node.js Client](https://github.com/googleapis/google-api-nodejs-client)

## 🏁 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

*   Node.js 18+ installed
*   A Google Cloud Project with the following APIs enabled:
    *   Admin SDK API
    *   Google Drive API
    *   Gmail API
    *   Google Calendar API

### Installation

1.  **Clone the repository**

    ```bash
    git clone https://github.com/jimanjang/workspace-audit.git
    cd workspace-audit
    ```

2.  **Install dependencies**

    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

3.  **Environment Setup**

    Create a `.env.local` file in the root directory and add your Google credentials:

    ```env
    GOOGLE_CLIENT_ID=your_client_id
    GOOGLE_CLIENT_SECRET=your_client_secret
    NEXTAUTH_SECRET=your_random_secret_string
    NEXTAUTH_URL=http://localhost:3000
    ```

4.  **Run the Development Server**

    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

```
workspace-audit/
├── src/
│   ├── app/                # Next.js App Router pages and layouts
│   │   ├── actions/        # Server Actions for data fetching
│   │   ├── api/            # API Routes (Auth, etc.)
│   │   ├── core/           # Core audit pages (Identity, Legal, etc.)
│   │   └── services/       # Service-specific audit pages
│   ├── components/
│   │   ├── dashboard/      # Dashboard widgets and charts
│   │   ├── layout/         # Sidebar, Header, Main Layout
│   │   └── ui/             # Reusable UI components (buttons, cards, etc.)
│   └── lib/                # Utilities and API helpers
└── public/                 # Static assets
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
