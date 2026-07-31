# Project Context — flashcard-learning

## Overview
The flashcard-learning project requires two main features/improvements:
1. **Green-API WhatsApp Loyalty Integration (R1)**:
   - Create Next.js API routes (e.g. `/api/whatsapp/webhook`).
   - Receive POST payload containing phone number and points balance / change.
   - Update user's loyalty balance in database / state.
   - Trigger Green-API HTTP request to send WhatsApp notification message.
   - Return status 200 on success.

2. **UX/UI Optimization (R2)**:
   - Refactor UI using Tailwind CSS across core components (cards, player, navigation, profile).
   - Increase padding and margin whitespace.
   - Eliminate visual clutter, reduce unnecessary colors.
   - Restrict accent colors to primary CTA buttons.
   - Mute secondary UI elements for low cognitive load.

## Acceptance Criteria
- `/api/whatsapp/webhook` handles POST `{ phone, points }` or similar payload, updates loyalty, sends WhatsApp message via Green-API, returns status 200.
- All key pages/components visually clean, high contrast CTA, increased whitespace, reduced color noise.
- All tests and builds pass cleanly without integrity violations or fake implementations.
