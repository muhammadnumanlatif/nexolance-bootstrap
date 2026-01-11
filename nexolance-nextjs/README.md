# Nexolance - Kansas B2B Digital Agency

Nexolance is a high-performance, intent-driven digital marketing agency website built for the Kansas market. This project utilizes Next.js 15 (App Router), TypeScript, and Bootstrap 5 to deliver a lightning-fast, SEO-optimized experience.

## Features

-   **Dynamic Local SEO**: Automatically generates 450+ location-specific pages (e.g., `/kansas/leawood/seo-services`) using intelligent templates.
-   **Static Site Generation (SSG)**: configured with `output: 'export'` for ultra-fast hosting on any static provider (Hostinger, Vercel, Netlify).
-   **Intent-Driven Content**: Copywriting focused on "User Intent" (Growth, Revenue, Leads) rather than generic fluff.
-   **Schema Markup**: Full JSON-LD implementation for `LocalBusiness`, `Service`, `Organization`, and `BreadcrumbList`.
-   **Performance**: Zero-bloat architecture. No heavy client-side libraries unnecessarily loaded. `react-bootstrap` is optimized for RSC where possible.
-   **Compliance**: Built-in Cookie Consent and Legal Pages (Privacy, Terms).

## Tech Stack

-   **Framework**: Next.js 15 (App Router)
-   **Language**: TypeScript
-   **Styling**: Bootstrap 5 (SCSS Modules)
-   **Analytics**: Google Analytics 4 (GA4) integrated
-   **Images**: Dynamic Placeholders via `placehold.co` (Production ready for immediate deployment without assets)

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Build for Production**:
    ```bash
    npm run build
    ```
    artifacts will be in the `out/` directory.

## Deployment

### Vercel (Recommended)
Simply push this repository to GitHub and import it into Vercel. The `next.config.ts` is already optimized.
-   **Framework Preset**: Next.js
-   **Build Command**: `next build`
-   **Output Directory**: `out` (if using static export) or `.next` (if standard). *Note: This project is configured for `export`.*

### Hostinger / Panel
1.  Run `npm run build`.
2.  Upload the contents of the `out/` directory to `public_html`.

## Project Structure
-   `src/app`: App Router pages and layouts.
-   `src/components`: Reusable UI components and Templates.
-   `src/data`: Single Source of Truth (SST) for Cities, Services, and Industries data.
-   `src/lib`: Utilities for SEO and Content Generation.

## License
Private Property of Nexolance.
