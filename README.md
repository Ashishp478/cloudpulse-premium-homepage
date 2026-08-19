# CloudPulse — Cloud Infrastructure Visibility

> **Acdyon Technologies Selection Assignment (Track 2: The Premium Home Page)**  
> Production-quality, responsive SaaS landing page and interactive product workspace demonstration for **CloudPulse**.

---

## 🚀 Overview

**CloudPulse** is an original fictional SaaS product concept created for this assignment.

It gives engineering teams a unified, focused workspace to monitor infrastructure health across cloud providers, track response latencies, understand CPU and memory pressure, and triage active alerts before they escalate into incidents.

*Note: CloudPulse is a fictional SaaS concept created for Track 2. All data shown inside the interactive dashboard represents sample telemetry for product demonstration purposes.*

---

## ✨ Features & Highlights

- **Hero Section**: Powerful value proposition (*"Your cloud infrastructure, finally under control."*), focused primary call-to-action (*Explore Interactive Demo*), and a live hero dashboard preview with Framer Motion entry sequence.
- **Product Showcase**: Functional, state-driven interactive dashboard featuring genuine tab switching:
  - **Overview**: High-level fleet status (98.7% health), resource load meters, and live alert banners.
  - **Infrastructure Services**: Comprehensive node list (EC2, RDS, S3, ECS, Lambda, Kubernetes) with real-time status filtering and search query inputs.
  - **Alerts Feed**: Live triage queue with severity badges, incident details, test incident simulation, and one-click alert acknowledgement.
  - **Resource Metrics**: Interactive network throughput (GB/s) and p95 latency distribution charts.
  - **Frontend UI State Handling**: Interactive toggle for Demo Feed, Empty Queue, and Simulated Connection Error states.
- **Core Capabilities**: 4 detailed feature cards highlighting Unified Infrastructure Health, Smart Anomaly Alerts, Granular Resource Visibility, and Configuration Audit.
- **Simple Setup Timeline**: 3-step connected timeline (*01 Connect*, *02 Observe*, *03 Act*) with interactive step selection and terminal YAML architecture preview.
- **Honest Security Architecture**: Clear security design principles highlighting read-only telemetry, encrypted transport concepts, access isolation, and zero fake SOC 2 / ISO claims.
- **Easter Egg Modal**: Trigger a secret developer telemetry pulse event by clicking the CloudPulse logo 3 times or running the diagnostic sweep!
- **Accessibility & Motion Restraint**: Full keyboard navigation, semantic HTML5, visible focus states, aria-labels, and `prefers-reduced-motion` support.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/)
- **Language**: [TypeScript 6](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation**: [Framer Motion v11](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: Inter & JetBrains Mono (via Google Fonts)

---

## 💻 Getting Started & Running Locally

### Prerequisites
- Node.js `v18.0.0` or higher
- npm `v9.0.0` or higher

### Installation & Execution

1. **Navigate to project workspace**:
   ```bash
   cd ACDYON
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Launch local development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173` to interact with CloudPulse.

4. **Build for Production**:
   ```bash
   npm run build
   ```
   Generates an optimized, clean bundle in the `dist/` directory ready for deployment on Vercel or GitHub Pages.

---

## 📁 Project Structure

```
ACDYON/
├── index.html                  # Main HTML entry with SEO meta tags & Google Fonts
├── package.json                # Dependencies & scripts
├── vite.config.ts              # Vite + Tailwind CSS plugin configuration
├── tsconfig.json               # TypeScript base config
├── README.md                   # Project documentation
├── DECISIONS.md                # 1-page design & engineering decision summary
├── INTERVIEW_NOTES.md          # 20-question pre-interview technical prep guide
└── src/
    ├── main.tsx                # React root mount
    ├── index.css               # Global styles, glassmorphism tokens, reduced motion
    ├── App.tsx                 # Root application state & section router
    ├── types/
    │   └── index.ts            # TypeScript interfaces (ServiceItem, Metric, Alert)
    ├── data/
    │   └── mockData.ts         # Honest demo telemetry data & content
    ├── components/
    │   ├── Navbar.tsx          # Responsive navbar with logo easter egg & mobile drawer
    │   ├── Footer.tsx          # Honest brand footer & quick navigation
    │   ├── Button.tsx          # Reusable accessible button component
    │   ├── StatusBadge.tsx     # Glowing pulse status badge indicator
    │   ├── MetricCard.tsx      # Metric card with SVG sparkline graph
    │   ├── SectionHeading.tsx  # Standardized section title & subtitle component
    │   └── EasterEggModal.tsx  # Secret diagnostic telemetry modal
    └── sections/
        ├── HeroSection.tsx            # Hero with value prop & hero dashboard mockup
        ├── InteractiveDashboard.tsx   # Showcase section with 4 interactive tabs
        ├── FeaturesSection.tsx        # 4 feature cards with hover highlights
        ├── HowItWorksSection.tsx      # 3-step setup timeline with code preview
        ├── SecuritySection.tsx        # Honest security architecture section
        └── FinalCTASection.tsx        # High-impact CTA to jump into demo
```

---

## 📐 Responsive & Accessible Design

- **Mobile Width (390px)**: Verified zero horizontal scrolling (`overflow-x-hidden`), responsive stacked layouts, full mobile hamburger menu with smooth drawer animation, accessible touch targets (minimum 44px height), scalable typography.
- **Desktop Width (1440px)**: Bounded max-width layout container (`max-w-7xl`), generous breathing room, crisp visual hierarchy, multi-column dashboard preview.
- **Accessibility**: Semantic HTML5 elements (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`), strict focus rings (`focus:ring-2 focus:ring-cyan-400`), keyboard traversable tab controls, aria labels, and automatic CSS reduced motion overrides.

---

## 🤖 AI Usage Disclosure

AI assistance was utilized intentionally as a pair-programming partner during development:
- **Scaffolding**: AI assisted in scaffolding the initial component folder structure and typing base props.
- **Copy Refinement**: AI assisted in crafting concise technical messaging to maintain an honest tone without artificial customer claims.
- **Manual Review & Implementation**: All state transitions, layout mathematics, Tailwind classes, Framer Motion properties, responsive breakpoints, and accessibility features were manually reviewed, verified, and tuned. The author understands every line of code submitted and can defend all choices during technical interview evaluation.
