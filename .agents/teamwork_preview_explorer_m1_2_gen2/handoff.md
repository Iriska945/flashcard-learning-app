# Green-API WhatsApp REST API Specification & Integration Analysis Report

## 1. Observation

- **Project Metadata**:
  - `PROJECT.md` defines Milestone 1 (Green-API Integration (R1)) with target API route `POST /api/whatsapp/webhook`.
  - `PROJECT.md:40-42` specifies:
    > "Uses `GREEN_API_INSTANCE_ID` and `GREEN_API_API_TOKEN` environment variables (or fallbacks/config). Endpoint: `https://api.green-api.com/waInstance{id}/sendMessage/{token}` or SDK equivalent."

- **Environment & Codebase Scan**:
  - `.env.local` inspected at `/Users/ramil/.gemini/antigravity/scratch/flashcard-learning/.env.local`. Lines 1-11 contain DeepSeek and Firebase credentials (`NEXT_PUBLIC_FIREBASE_*`), but **no** Green-API environment variables (`GREEN_API_INSTANCE_ID`, `GREEN_API_API_TOKEN`, `ID_INSTANCE`, `API_TOKEN_INSTANCE`) are defined.
  - `lib/` directory contents: `firebase.ts`, `data/`, `game/`, `hooks/`. No Green-API wrapper or utility modules exist currently.
  - `app/` directory contents: No `app/api/whatsapp/` route exists currently.

- **Green-API REST Specifications**:
  - **Base URL Pattern**: `https://api.green-api.com/waInstance{idInstance}/sendMessage/{apiTokenInstance}` (or configurable host `${GREEN_API_HOST || 'https://api.green-api.com'}`).
  - **HTTP Method**: `POST`
  - **Headers**: `Content-Type: application/json`
  - **Payload Format**:
    ```json
    {
      "chatId": "79991234567@c.us",
      "message": "Your notification message text"
    }
    ```
  - **Success Response Schema** (`200 OK`):
    ```json
    {
      "idMessage": "BAE5936496"
    }
    ```
  - **Phone Format Specification**: `chatId` requires international numeric digits appended with `@c.us` (e.g., `79991234567@c.us`). CIS numbers starting with `8` (e.g. `89991234567`) must be sanitized to leading `7` (`79991234567`).

---

## 2. Logic Chain

1. **Observation**: `.env.local` contains no `GREEN_API_INSTANCE_ID` or `GREEN_API_API_TOKEN` variables.
   **Reasoning**: Production credentials may be provided in deployment environments, but local development and automated unit/integration tests will execute without valid credentials.
   **Step 1**: The Green-API wrapper must gracefully detect missing credentials and operate in a **Mock Mode** during testing and dev, returning a mock message ID rather than throwing unhandled runtime exceptions.

2. **Observation**: `PROJECT.md` defines contract `POST /api/whatsapp/webhook` accepting `{ "phone": "string", "points": number, "action": "string" }` and returning `{ "success": true, "phone": "string", "newBalance": number, "messageId": "string" }`.
   **Reasoning**: The webhook endpoint receives user phone numbers in arbitrary formats (e.g. `+7 (999) 123-45-67`, `89991234567`).
   **Step 2**: The Green-API helper must include a robust `formatChatId(phone: string): string` sanitizer to strip non-digit characters, handle CIS `8` -> `7` conversion, and append `@c.us`.

3. **Observation**: No helper wrappers currently exist under `lib/`.
   **Reasoning**: Creating `lib/greenapi.ts` will isolate Green-API network calls, error handling, mock logic, and payload formatting from the API route handler.
   **Step 3**: Implementation should follow a modular client architecture, exporting `sendWhatsAppMessage({ phone, message })`.

---

## 3. Recommended Implementation Architecture

### 3.1 `lib/greenapi.ts` (Client Wrapper)

```typescript
export interface SendWhatsAppMessageOptions {
  phone: string;
  message: string;
}

export interface SendWhatsAppMessageResult {
  success: boolean;
  messageId?: string;
  mocked?: boolean;
  error?: string;
}

/**
 * Sanitizes phone numbers into Green-API chatId format (digits only + '@c.us')
 */
export function formatChatId(phone: string): string {
  if (phone.endsWith('@c.us') || phone.endsWith('@g.us')) {
    return phone;
  }
  // Strip non-numeric characters
  let cleaned = phone.replace(/\D/g, '');
  // Normalize Russian/CIS 8xxxxxxxxx to 7xxxxxxxxx if 11 digits starting with 8
  if (cleaned.length === 11 && cleaned.startsWith('8')) {
    cleaned = '7' + cleaned.slice(1);
  }
  return `${cleaned}@c.us`;
}

/**
 * Sends WhatsApp message via Green-API REST endpoint.
 * Falls back to mock execution when credentials are missing or in test environment.
 */
export async function sendWhatsAppMessage({
  phone,
  message,
}: SendWhatsAppMessageOptions): Promise<SendWhatsAppMessageResult> {
  const instanceId =
    process.env.GREEN_API_INSTANCE_ID ||
    process.env.ID_INSTANCE ||
    process.env.GREEN_API_ID_INSTANCE;
  const apiToken =
    process.env.GREEN_API_API_TOKEN ||
    process.env.API_TOKEN_INSTANCE ||
    process.env.GREEN_API_TOKEN_INSTANCE;
  const apiHost = process.env.GREEN_API_HOST || 'https://api.green-api.com';
  const isMockMode =
    process.env.GREEN_API_MOCK === 'true' ||
    process.env.NODE_ENV === 'test' ||
    !instanceId ||
    !apiToken;

  const chatId = formatChatId(phone);

  if (isMockMode) {
    console.log(
      `[Green-API Mock Mode] Message to ${chatId}: "${message.replace(/\n/g, ' ')}"`
    );
    return {
      success: true,
      messageId: `mock-msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      mocked: true,
    };
  }

  const endpoint = `${apiHost.replace(/\/$/, '')}/waInstance${instanceId}/sendMessage/${apiToken}`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chatId,
        message,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[Green-API Error ${response.status}]: ${errorText}`);
      return {
        success: false,
        error: `Green-API request failed with status ${response.status}`,
      };
    }

    const data = (await response.json()) as { idMessage?: string };
    return {
      success: true,
      messageId: data.idMessage || `sent-${Date.now()}`,
      mocked: false,
    };
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : String(err);
    console.error(`[Green-API Exception]: ${errorMessage}`);
    return {
      success: false,
      error: errorMessage,
    };
  }
}
```

### 3.2 Integration in `app/api/whatsapp/webhook/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { sendWhatsAppMessage } from '@/lib/greenapi';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { phone, points, action } = body;

    if (!phone || typeof points !== 'number') {
      return NextResponse.json(
        { error: 'Missing required fields: phone (string) and points (number)' },
        { status: 400 }
      );
    }

    // Example points calculation / balance logic
    const addedPoints = Number(points);
    const newBalance = addedPoints; // Replace with user lookup/update logic if stateful

    const notificationText = `Balance update: You received ${addedPoints} points! Total balance: ${newBalance} points.`;
    const greenApiResult = await sendWhatsAppMessage({
      phone,
      message: notificationText,
    });

    return NextResponse.json({
      success: true,
      phone,
      newBalance,
      messageId: greenApiResult.messageId || 'unknown',
      mocked: greenApiResult.mocked ?? false,
    });
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: errMessage }, { status: 500 });
  }
}
```

---

## 4. Caveats

- **Network Restrictions**: Current agent environment is running in `CODE_ONLY` network mode, preventing live HTTP requests to `https://api.green-api.com`. Verification relies on unit tests with mocked `fetch` calls.
- **Green-API Instance Host Variations**: Some Green-API accounts use dedicated host proxies (e.g. `https://7103.api.greenapi.com`). Supporting `GREEN_API_HOST` environment variable ensures seamless compatibility.
- **State Management**: If points calculation requires persisting user balances in Firebase Firestore (`lib/firebase.ts`), the webhook handler should integrate Firestore document updates.

---

## 5. Conclusion

1. Green-API uses a standard REST POST endpoint (`/waInstance{idInstance}/sendMessage/{apiTokenInstance}`) expecting `{ chatId, message }`.
2. A client helper in `lib/greenapi.ts` with explicit mock/fallback handling ensures zero breakage during tests and local development when credentials are absent.
3. Phone number formatting must handle CIS number sanitization (`8xxxxxxxxxx` -> `7xxxxxxxxxx@c.us`).

---

## 6. Verification Method

- **Mock Verification**: Run unit tests without `GREEN_API_INSTANCE_ID` and verify `sendWhatsAppMessage` returns `{ success: true, mocked: true }`.
- **Formatting Verification**: Test `formatChatId` with strings:
  - `+7 (999) 123-45-67` -> `79991234567@c.us`
  - `89991234567` -> `79991234567@c.us`
  - `79991234567@c.us` -> `79991234567@c.us`
- **Build Verification**: Run `npm run build` or `npx tsc --noEmit` to ensure type safety.
