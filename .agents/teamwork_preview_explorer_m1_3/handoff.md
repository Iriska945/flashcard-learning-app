# Handoff Report: WhatsApp Green-API Webhook Endpoint Architecture & Specification

## 1. Observation

- **Project Metadata & Architecture**:
  - `PROJECT.md` (lines 7, 21-43) specifies Next.js App Router structure (`app/api/...`), API contract `POST /api/whatsapp/webhook`, request payload `{ "phone": "string", "points": number, "action": "string (optional)" }`, response payload `200 OK` `{ "success": true, "phone": "string", "newBalance": number, "messageId": "string (optional)" }`, and Green-API endpoint `https://api.green-api.com/waInstance{id}/sendMessage/{token}`.
  - `package.json` line 17 specifies `"next": "16.2.10"`.
  - `app/api/evaluate/route.ts` line 3 demonstrates current route handler pattern: `export async function POST(req: Request)` returning `NextResponse.json(...)`.
- **Data Layer**:
  - `lib/firebase/userService.ts` (lines 6-23, 141-148) defines `UserProfile` (`coins`, `totalXP`) and helper functions `getUserProfile` and `addProgress`.
  - No `.env` file currently exists in the workspace root. `lib/firebase/config.ts` contains default/fallback Firebase configuration strings.

---

## 2. Logic Chain

1. **Route Location & Convention**:
   - Next.js 16 App Router uses `app/api/<route>/route.ts`.
   - The endpoint `/api/whatsapp/webhook` MUST be created at `app/api/whatsapp/webhook/route.ts`.

2. **Input Validation (HTTP 400)**:
   - Request body parsed via `await req.json()`. If parsing fails, return HTTP 400 Bad Request:
     `{ "success": false, "error": "Invalid JSON payload" }`.
   - Phone validation: `phone` must be a non-empty string. Stripping non-digit characters (`phone.replace(/\D/g, '')`) must produce an E.164 numeric string between 10 and 15 digits. If invalid, return HTTP 400:
     `{ "success": false, "error": "Invalid phone number format: expected 10 to 15 digits" }`.
   - Points validation: `points` must be present, non-null, and a valid finite number (`typeof points === 'number' && !isNaN(points) && isFinite(points)`). If invalid, return HTTP 400:
     `{ "success": false, "error": "Invalid points value: expected a finite number" }`.

3. **Loyalty Points Update Logic**:
   - `action` parameter defaults to `'add_points'`. If `action === 'set_points'`, `newBalance = points`. If `action === 'add_points'`, `newBalance = currentBalance + points`.
   - Update is persisted to Firestore via `lib/firebase/userService.ts` (or fallback local balance store if Firebase network connection is unreachable during development).

4. **Green-API Notification Dispatch**:
   - Helper function `sendWhatsAppNotification(phone, message)` in `lib/greenApi.ts`.
   - Uses process environment variables `GREEN_API_INSTANCE_ID` and `GREEN_API_API_TOKEN`.
   - Constructs target URL: `https://api.green-api.com/waInstance${instanceId}/sendMessage/${apiToken}`.
   - Request body: `{ "chatId": "${cleanPhone}@c.us", "message": "Вам начислено ${points} баллов! Ваш новый баланс: ${newBalance}." }`.
   - Response contains `{ "idMessage": "..." }`.

5. **Response Envelope & Failure Recovery**:
   - Successful processing returns HTTP 200 OK:
     ```json
     {
       "success": true,
       "phone": "79991234567",
       "newBalance": 150,
       "messageId": "BAE59F2391234567"
     }
     ```
   - **Green-API Notification Failure Recovery**: If Green-API returns HTTP 5xx or fails network fetch, the error is logged (`console.error`), but the response still returns HTTP 200 OK with `messageId: null` (or `success: true`). This preserves webhook idempotency and prevents external services from retrying points crediting repeatedly.
   - **Unhandled Server Errors**: Any catastrophic unhandled exception returns HTTP 500:
     `{ "success": false, "error": "Internal server error" }`.

---

## 3. Caveats

- Environment variables `GREEN_API_INSTANCE_ID` and `GREEN_API_API_TOKEN` are not yet populated in a `.env.local` file. The Green-API integration wrapper MUST include a mock fallback mode when credentials are missing or equal to `"mock"` to allow off-line development and automated build testing.
- Firestore user collection currently uses `uid` as document key. Querying by `phone` requires adding a phone query index or mapping phone numbers to user profiles.

---

## 4. Conclusion

The specification and architecture for `POST /api/whatsapp/webhook` is complete, compliant with `PROJECT.md`, and ready for worker implementation at `app/api/whatsapp/webhook/route.ts` and `lib/greenApi.ts`.

---

## 5. Verification Method

To verify the implementation once created:

1. Start development server: `npm run dev`.
2. Execute valid POST request:
   ```bash
   curl -X POST http://localhost:3000/api/whatsapp/webhook \
     -H "Content-Type: application/json" \
     -d '{"phone": "+79991234567", "points": 50, "action": "add_points"}'
   ```
   **Expected output**: HTTP status `200 OK` with JSON envelope:
   `{"success": true, "phone": "79991234567", "newBalance": 50, "messageId": "..."}`.

3. Execute invalid POST request (bad phone format):
   ```bash
   curl -X POST http://localhost:3000/api/whatsapp/webhook \
     -H "Content-Type: application/json" \
     -d '{"phone": "123", "points": 50}'
   ```
   **Expected output**: HTTP status `400 Bad Request` with JSON:
   `{"success": false, "error": "Invalid phone number format: expected 10 to 15 digits"}`.

4. Execute invalid POST request (non-numeric points):
   ```bash
   curl -X POST http://localhost:3000/api/whatsapp/webhook \
     -H "Content-Type: application/json" \
     -d '{"phone": "+79991234567", "points": "fifty"}'
   ```
   **Expected output**: HTTP status `400 Bad Request` with JSON:
   `{"success": false, "error": "Invalid points value: expected a finite number"}`.
