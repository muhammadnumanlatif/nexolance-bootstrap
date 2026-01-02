# Implementation Plan: ROI Calculator Mobile UI/UX Optimization

## 1. Stepped Wizard Interface (`SmartQuote.jsx`)
- Broke the long vertical form into 3 clear steps:
  - **Step 1:** Service Selection.
  - **Step 2:** Location & Industry Context.
  - **Step 3:** Final ROI Projection & Lead Capture.
- Benefits: Reduces cognitive load and decision fatigue.

## 2. Mobile-First Persistence (`SmartQuote.jsx`)
- Implemented a sticky "Live ROI" bar at the bottom of the screen that only appears during the first two steps.
- Provides instant feedback as users toggle between options.

## 3. High-Density Industry Selection (`SmartQuote.jsx`)
- Replaced the long grid of 20+ industry icons with a searchable glassmorphic dropdown.
- Reclaims ~40% of vertical screen space on mobile.

## 4. UI De-Cluttering & Overlap Mitigation
- **Mobile Sticky Nav (`MobileStickyNav.jsx`):** Automatically hides on the Quote page to prevent doubling up on sticky bars.
- **Floating Widgets (`KnowledgeWidget.jsx`, `ScrollToTop.jsx`):** Now hide on high-interaction pages (Quote/Initialize) on mobile.
- **Header Logic (`Header.jsx`):** Implemented "Hide on Scroll Down / Show on Scroll Up" behavior for mobile to maximize the interactive viewport.

## 5. Visual Hierarchy & Micro-Animations
- Combined "Monthly Investment" and "ROI Forecast" into a single, high-impact projection card in the final step.
- Added Framer Motion transitions between steps for a premium, app-like feel.
- Integrated a stepped progress bar at the top to give users a sense of completion.
