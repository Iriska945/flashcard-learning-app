import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { POST } from "./route";
import { resetMemoryPointsStore, getInMemoryLoyaltyPoints } from "@/lib/firebase/userService";
import { formatChatId, sendWhatsAppMessage } from "@/lib/greenapi";

describe("Green-API Helper Unit Tests", () => {
  it("formatChatId normalizes Russian 8xxxxxxxxxx to 7xxxxxxxxxx@c.us", () => {
    assert.equal(formatChatId("89991234567"), "79991234567@c.us");
  });

  it("formatChatId strips non-digit characters from phone number", () => {
    assert.equal(formatChatId("+7 (999) 123-45-67"), "79991234567@c.us");
  });

  it("formatChatId preserves phone numbers and handles existing suffixes", () => {
    assert.equal(formatChatId("14155552671"), "14155552671@c.us");
    assert.equal(formatChatId("79991234567@c.us"), "79991234567@c.us");
  });

  it("sendWhatsAppMessage returns mock fallback response during testing", async () => {
    const res = await sendWhatsAppMessage({ phone: "79991234567", message: "Test message" });
    assert.equal(res.success, true);
    assert.ok(res.messageId);
    assert.ok(res.messageId.startsWith("mock_wa_"));
  });
});

describe("WhatsApp Webhook API Route Tests", () => {
  beforeEach(() => {
    resetMemoryPointsStore();
  });

  it("POST /api/whatsapp/webhook with valid payload adds points and returns 200 OK envelope", async () => {
    const req = new Request("http://localhost:3000/api/whatsapp/webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        phone: "+7 (999) 123-45-67",
        points: 50,
        action: "add_points",
      }),
    });

    const res = await POST(req);
    assert.equal(res.status, 200);

    const json = await res.json();
    assert.equal(json.success, true);
    assert.equal(json.phone, "+7 (999) 123-45-67");
    assert.equal(json.newBalance, 50);
    assert.ok(json.messageId);

    // Verify points updated in store
    assert.equal(getInMemoryLoyaltyPoints("+7 (999) 123-45-67"), 50);
  });

  it("POST /api/whatsapp/webhook supports set_points action", async () => {
    const req1 = new Request("http://localhost:3000/api/whatsapp/webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone: "79991234567", points: 100 }),
    });
    await POST(req1);

    const req2 = new Request("http://localhost:3000/api/whatsapp/webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone: "79991234567", points: 250, action: "set_points" }),
    });
    const res2 = await POST(req2);
    assert.equal(res2.status, 200);

    const json2 = await res2.json();
    assert.equal(json2.success, true);
    assert.equal(json2.newBalance, 250);
  });

  it("POST /api/whatsapp/webhook with missing or invalid phone returns 400 Bad Request", async () => {
    const reqNoPhone = new Request("http://localhost:3000/api/whatsapp/webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ points: 50 }),
    });
    const resNoPhone = await POST(reqNoPhone);
    assert.equal(resNoPhone.status, 400);

    const jsonNoPhone = await resNoPhone.json();
    assert.equal(jsonNoPhone.success, false);
    assert.ok(jsonNoPhone.error);

    const reqNoDigits = new Request("http://localhost:3000/api/whatsapp/webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone: "   ", points: 50 }),
    });
    const resNoDigits = await POST(reqNoDigits);
    assert.equal(resNoDigits.status, 400);
  });

  it("POST /api/whatsapp/webhook with missing or invalid points returns 400 Bad Request", async () => {
    const reqNoPoints = new Request("http://localhost:3000/api/whatsapp/webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone: "79991234567" }),
    });
    const resNoPoints = await POST(reqNoPoints);
    assert.equal(resNoPoints.status, 400);

    const jsonNoPoints = await resNoPoints.json();
    assert.equal(jsonNoPoints.success, false);

    const reqNanPoints = new Request("http://localhost:3000/api/whatsapp/webhook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone: "79991234567", points: "abc" }),
    });
    const resNanPoints = await POST(reqNanPoints);
    assert.equal(resNanPoints.status, 400);
  });
});
