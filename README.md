# Vivaah Studio (`wedding-order`)

A React and Vite web application for **Vivaah Studio**, showcasing wedding invitations and wedding video designs with light/dark theme support, interactive galleries, FAQs, reviews, and a contact form integrated with Google Sheets.

## Tech Stack

- **Framework:** React 19 + Vite 8 (with React Compiler)
- **Routing:** React Router v7 (`react-router-dom`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** GSAP (`gsap`, `@gsap/react`)
- **Linting:** ESLint

## Project Structure

```text
├── public/                 # Static public assets
├── src/
│   ├── assets/             # Logos, invite designs, and design previews
│   ├── components/         # Reusable UI components (Navbar, Footer, FAQ, Reviews, etc.)
│   ├── pages/              # Route pages (HomePage, WeddingInvitePage, WeddingVideoPage)
│   ├── screen/             # Screen containers (MainScreen, ContactScreen, etc.)
│   ├── App.jsx             # Root component & theme state
│   ├── index.css           # Global styles & Tailwind CSS entry
│   └── main.jsx            # Application entry point
├── .env.example            # Example environment variables
├── index.html              # HTML entry point
├── package.json            # Dependencies and npm scripts
└── vite.config.js          # Vite configuration
```

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended, e.g. v18+ or v20+)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [Git](https://git-scm.com/)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/prince-kaushal01/wedding-order.git
cd wedding-order
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and add your Google Apps Script Web App URL if you want contact form submissions to save to Google Sheets:

```bash
cp .env.example .env
```

On Windows (PowerShell):

```powershell
Copy-Item .env.example .env
```

Then edit `.env`:

```env
VITE_GOOGLE_SHEET_URL=your_deployed_google_apps_script_web_app_url
```

### 4. Run the development server

```bash
npm run dev
```

Vite will start the local dev server and print the local URL (typically `http://localhost:5173`) in your terminal.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |
