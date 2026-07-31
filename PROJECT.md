# Project: flashcard-learning

## Architecture
Next.js application with React components, Tailwind CSS styling, API routes (`/api/...`), and Firebase/local data management.

## Code Layout
- `app/`: Next.js App Router pages and API endpoints (`app/api/...`)
- `components/`: React UI components
- `lib/`: Utility libraries, database/auth configuration, Green-API client wrappers
- `public/`: Static assets
- `.agents/`: Agent metadata (plans, progress, handoffs)

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| 1 | Green-API Integration (R1) | Next.js API route `/api/whatsapp/webhook` for points & WhatsApp notifications | none | DONE |
| 2 | UX/UI Optimization (R2) | Tailwind CSS cleanup, padding/margin, primary CTAs, muted secondary elements | none | DONE |
| 3 | E2E Verification & Handoff | Build verification, test suite execution, Sentinel completion signal | M1, M2 | DONE |

## Interface Contracts
### WhatsApp Webhook API Contract
- **Endpoint**: `POST /api/whatsapp/webhook`
- **Request Body**:
  ```json
  {
    "phone": "string (formatted phone number e.g. 79991234567 or +79991234567)",
    "points": "number (points to add or updated balance)",
    "action": "string (optional action type, e.g. 'add_points')"
  }
  ```
- **Response**: `200 OK`
  ```json
  {
    "success": true,
    "phone": "string",
    "newBalance": "number",
    "messageId": "string (optional)"
  }
  ```
- **Green-API Call Details**:
  - Uses `GREEN_API_INSTANCE_ID` and `GREEN_API_API_TOKEN` environment variables (or fallbacks/config).
  - Endpoint: `https://api.green-api.com/waInstance{id}/sendMessage/{token}` or SDK equivalent.
