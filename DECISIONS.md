# Design & Engineering Decisions

## 1. Why this implementation approach?

To build a polished, production-ready frontend project for **CloudPulse**, I selected **React 19 + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide Icons**.

*Note on Track 2 Scope*: Track 2 focuses strictly on the premium home page and interactive product demonstration rather than a scraping or telemetry ingestion backend. Therefore, this implementation approach prioritizes client-side state predictability, clean component hierarchy, and responsive UI craft.

- **Component-Driven Architecture**: Modular components (`Navbar`, `MetricCard`, `StatusBadge`, `SectionHeading`) isolate presentation logic cleanly.
- **Interactive Product Demonstration**: Product Track 2 requires *showing* the product interface. React state powers 4 live dashboard tabs (Overview, Infrastructure Services, Alerts Feed, Resource Metrics), real-time search filtering, test incident simulations, and UI state handling (Demo Feed, Empty Queue, Simulated Connection Error).
- **Type Safety**: TypeScript interfaces enforce structured shapes across services, metrics, and alert objects.

## 2. One trade-off made under the time limit

Under the assignment timeline, I prioritized a **highly polished, responsive frontend user experience with functional interactive product state** over building a full backend database and authentication system.

All telemetry metrics and alerts operate on structured, believable sample data with local state handlers. With an additional production week, I would:
- Connect the dashboard to an OpenTelemetry-based telemetry pipeline (for example, OTLP over gRPC) or a WebSocket-based live update layer for live metric feeds.
- Implement role-based workspace authentication and multi-region filtering.
- Persist alert acknowledgements to a backend store.

## 3. AI usage

AI tools were used intentionally as a pair-programming partner during development:
- **Scaffolding & Layout Assistance**: AI assisted in scaffolding initial component prop structures and baseline Tailwind classes.
- **Copy Refinement**: AI helped refine technical messaging to maintain an honest tone without artificial customer claims.
- **Personal Review & Verification**: Every component logic line, CSS grid breakpoint, Framer Motion transition, accessibility attribute (`aria-expanded`, focus rings), and state transition was personally reviewed, tested, and optimized.
- **Developer Defense**: I reviewed and verified the submitted implementation and can explain and defend the major architectural, UI, state-management, and accessibility decisions during technical evaluation.
