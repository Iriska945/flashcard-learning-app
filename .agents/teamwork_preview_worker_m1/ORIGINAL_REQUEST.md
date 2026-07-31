## 2026-07-31T18:51:16Z
You are Worker for Milestone 1: WhatsApp Green-API Integration (R1).
Working Directory: /Users/ramil/.gemini/antigravity/scratch/flashcard-learning/.agents/teamwork_preview_worker_m1
Project Root: /Users/ramil/.gemini/antigravity/scratch/flashcard-learning

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A Forensic Auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.

Tasks:
1. Create `lib/greenapi.ts`:
   - `formatChatId(phone: string): string`: Normalizes phone digits (strips non-digits, converts Russian 8xxxxxxxxxx -> 7xxxxxxxxxx, appends @c.us).
   - `sendWhatsAppMessage({ phone, message })`: REST fetch to `https://api.green-api.com/waInstance${instanceId}/sendMessage/${apiToken}` with payload `{ chatId, message }`. Includes mock fallback when process.env credentials are not configured or during testing.
2. Create `app/api/whatsapp/webhook/route.ts`:
   - Endpoint: `POST /api/whatsapp/webhook`
   - Input validation: validate `phone` (string) and `points` (number). If invalid, return HTTP status 400 Bad Request with `{ "success": false, "error": "..." }`.
   - Loyalty points update: update points balance (supports `action: 'add_points'` default or `'set_points'`). Integrates with `lib/firebase/userService.ts` or fallback store.
   - Call `sendWhatsAppMessage` to send WhatsApp notification.
   - Return HTTP status 200 OK with JSON envelope: `{ "success": true, "phone": "...", "newBalance": ..., "messageId": "..." }`.
3. Create a unit test file (e.g., `app/api/whatsapp/webhook/route.test.ts` or run a test script) to verify:
   - Successful POST request -> 200 OK + expected envelope + points update.
   - Invalid phone number -> 400 Bad Request.
   - Invalid points -> 400 Bad Request.
4. Run project build / type-check (`npm run build` or `npx tsc --noEmit`) and tests to verify everything passes.
5. Write your handoff report to `/Users/ramil/.gemini/antigravity/scratch/flashcard-learning/.agents/teamwork_preview_worker_m1/handoff.md` detailing implementation, test outputs, build status, and verification evidence.
6. Send a message to orchestrator with your summary and handoff path.
