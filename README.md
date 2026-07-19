# StadiumSync AI - FIFA World Cup 2026

**Deployed Application:** [https://stadiumsync-ai-nehalnagalwade.ai.studio]

## Overview
StadiumSync AI is a premium, GenAI-enabled smart solution designed to enhance the tournament experience for fans and streamline stadium operations during the FIFA World Cup 2026. Built with extreme attention to visual polish, real-time contextual intelligence, and accessibility.

## 1. Chosen Vertical
**Fan Experience & Operational Intelligence**
This solution sits at the intersection of fan experience and operations. It provides a real-time, context-aware "AI Concierge" for navigation, accessibility, crowd management, and sustainability, while also offering robust multilingual capabilities to serve the global World Cup audience.

## 2. Approach and Logic
- **Generative AI Core:** Leverages Google's latest **Gemini 2.5 Flash** model (via `@google/genai` SDK) to process natural language queries with ultra-low latency. 
- **Context-Aware Assistance:** The AI is grounded via secure System Instructions. It is dynamically aware of live stadium metrics (simulated crowd densities at various gates). Instead of giving generic answers, it provides logical decision-making based on the real-time operational context (e.g., routing fans away from a congested 85% full gate to a 40% full gate).
- **Responsive & Premium UI:** Built desktop-first but fully optimized for mobile and tablets. Features glassmorphism, fluid micro-animations (via `motion/react`), and high-contrast typography.
- **Accessibility-First:** Built with semantic HTML, rich ARIA labels (`aria-live="polite"`, `aria-label`), keyboard navigability (`focus-visible:ring`), and WCAG-compliant color contrast to ensure an inclusive experience for all fans.

## 3. How the Solution Works
1. **Live Operational Dashboard:** The left panel visualizes real-time metrics for crowd density at key stadium zones.
2. **Smart AI Concierge:** The main interface is a multi-turn chat window where fans can ask questions in *any language*.
3. **Dynamic Routing & Problem Solving:** When a user asks "Which gate should I enter through?", the AI analyzes the mocked operational data and provides actionable guidance, avoiding the highly congested North Gate and suggesting the East Gate. 
4. **Quick Accessibility Prompts:** Built-in suggestion chips allow rapid access to vital services like wheelchair ramps, sensory rooms, and dietary options.

## 4. Assumptions Made
- The application will be connected to a live IoT/data feed for actual stadium operations (currently represented via simulated React state).
- Fans have access to smartphones or stadium kiosks with internet connectivity.
- Gemini's native multilingual translation handles cross-lingual queries without needing a secondary translation API.

## 5. Evaluation Focus Areas Addressed
- **Code Quality:** Modular React components, strict TypeScript typing, clean Next.js App Router structure.
- **Security:** Secure server-side execution of GenAI SDK via Next.js API Routes (`/api/chat/route.ts`). The API key is strictly maintained server-side and never exposed to the client.
- **Efficiency:** Utilizes Next.js standalone output, Tailwind CSS utility classes, and Gemini Flash for lightning-fast responses.
- **Accessibility:** Features the thematic World Cup deep red (`#8b1538`) for high contrast, semantic focus states, and screen-reader polite updates.
- **Problem Statement Alignment:** Directly targets stadium operations, fan navigation, and crowd management through an interactive, GenAI-driven interface.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript, React 19
- **Styling:** Tailwind CSS 4, Lucide React (Icons)
- **Animation:** Motion (Framer Motion)
- **AI Integration:** Google Gemini API (`@google/genai`)

## How to Run Locally
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Create a `.env.local` file and add your `GEMINI_API_KEY`.
4. Run `npm run dev` and open `http://localhost:3000`.
