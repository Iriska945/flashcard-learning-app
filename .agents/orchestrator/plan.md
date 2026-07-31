# Execution Plan — flashcard-learning

## Milestones

### Milestone 1: WhatsApp Green-API Integration (R1)
- **Goal**: Implement Next.js API route `/api/whatsapp/webhook` to handle POST requests for loyalty points update and WhatsApp messaging via Green-API.
- **Steps**:
  1. Explorer: Investigate existing Next.js structure, route setup, database/user state for loyalty points, and Green-API configuration/credentials handling.
  2. Worker: Implement `/api/whatsapp/webhook` endpoint with points calculation/update and Green-API notification call.
  3. Reviewer: Review code quality, security, error handling, and API compliance.
  4. Challenger: Perform API execution tests and verify HTTP 200 responses and Green-API call payload correctness.
  5. Forensic Auditor: Verify authentic implementation (no hardcoded responses or dummy implementations).

### Milestone 2: UX/UI Optimization (R2)
- **Goal**: Overhaul UI with Tailwind CSS for increased whitespace, muted secondary elements, and highlighted primary CTAs.
- **Steps**:
  1. Explorer: Scan UI layout, components, current Tailwind usage, color palette, and identify cluttered pages/components.
  2. Worker: Apply Tailwind spacing (p-*, m-*), clean up visual clutter, update color schemes (muted backgrounds, strong primary CTAs).
  3. Reviewer: Review UI accessibility, visual hierarchy, responsiveness, and clean code.
  4. Challenger: Test frontend rendering, component interactions, and styling integrity.
  5. Forensic Auditor: Audit for real UI implementation without bypasses.

### Milestone 3: End-to-End Verification & Sentinel Handoff
- **Goal**: Verify full application build, linting, tests, and complete user acceptance criteria. Send completion report to Sentinel.

## Iteration & Verification Strategy
- Cycle: Explorer -> Worker -> Reviewer -> Challenger -> Forensic Auditor.
- Mandatory audit gating: Binary veto on integrity violation.
