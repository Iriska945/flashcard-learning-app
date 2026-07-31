export interface SendWhatsAppMessageParams {
  phone: string;
  message: string;
}

export interface SendWhatsAppMessageResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

/**
 * Normalizes phone digits:
 * - Strips non-digits
 * - Converts Russian 8xxxxxxxxxx (11 digits starting with 8) -> 7xxxxxxxxxx
 * - Appends @c.us
 */
export function formatChatId(phone: string): string {
  if (!phone || typeof phone !== "string") return "";

  let cleanPhone = phone.trim();
  let suffix = "@c.us";

  if (cleanPhone.endsWith("@g.us")) {
    suffix = "@g.us";
    cleanPhone = cleanPhone.slice(0, -5);
  } else if (cleanPhone.endsWith("@c.us")) {
    suffix = "@c.us";
    cleanPhone = cleanPhone.slice(0, -5);
  }

  const digitsOnly = cleanPhone.replace(/\D/g, "");
  if (!digitsOnly) return "";

  let normalizedDigits = digitsOnly;
  if (normalizedDigits.length === 11 && normalizedDigits.startsWith("8")) {
    normalizedDigits = "7" + normalizedDigits.slice(1);
  }

  return `${normalizedDigits}${suffix}`;
}

/**
 * Sends a WhatsApp message via Green-API REST endpoint.
 * Includes a mock fallback when process.env credentials (GREEN_API_INSTANCE_ID, GREEN_API_API_TOKEN)
 * are not configured or when running in a test environment.
 */
export async function sendWhatsAppMessage({
  phone,
  message,
}: SendWhatsAppMessageParams): Promise<SendWhatsAppMessageResult> {
  const chatId = formatChatId(phone);
  if (!chatId) {
    return {
      success: false,
      error: "Invalid phone number provided",
    };
  }

  const instanceId = process.env.GREEN_API_INSTANCE_ID;
  const apiToken = process.env.GREEN_API_API_TOKEN;
  const isTestEnv = process.env.NODE_ENV === "test";

  // Mock fallback when process.env credentials are missing or during testing
  if (!instanceId || !apiToken || isTestEnv) {
    const mockMessageId = `mock_wa_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    return {
      success: true,
      messageId: mockMessageId,
    };
  }

  try {
    const url = `https://api.green-api.com/waInstance${instanceId}/sendMessage/${apiToken}`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chatId,
        message,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return {
        success: false,
        error: `Green-API error (${response.status}): ${errorText || response.statusText}`,
      };
    }

    const data = await response.json();
    return {
      success: true,
      messageId: data.idMessage || data.messageId || "sent",
    };
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Unknown network error";
    return {
      success: false,
      error: `Failed to send WhatsApp message: ${errorMessage}`,
    };
  }
}
