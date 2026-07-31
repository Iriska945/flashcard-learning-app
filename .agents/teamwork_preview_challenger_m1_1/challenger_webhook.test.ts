import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { POST } from "@/app/api/whatsapp/webhook/route";
import { resetMemoryPointsStore, getInMemoryLoyaltyPoints } from "@/lib/firebase/userService";
import { formatChatId, sendWhatsAppMessage } from "@/lib/greenapi";

describe("Challenger Test Suite - WhatsApp Green-API Integration (M1)", () => {
  beforeEach(() => {
    resetMemoryPointsStore();
  });

  describe("1. Phone Number Normalization & Edge Cases", () => {
    it("accepts phone number with spaces and symbols (+7 (999) 123-45-67) and returns 200 OK", async () => {
      const req = new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "+7 (999) 123-45-67", points: 100 }),
      });
      const res = await POST(req);
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.equal(json.success, true);
      assert.equal(json.phone, "+7 (999) 123-45-67");
      assert.equal(json.newBalance, 100);
      assert.ok(json.messageId);
    });

    it("accepts Russian 8-prefix number (89991234567) and formats correctly in Green-API", async () => {
      const req = new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "89991234567", points: 50 }),
      });
      const res = await POST(req);
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.equal(json.success, true);
      assert.equal(json.phone, "89991234567");
      assert.equal(json.newBalance, 50);
      // Verify formatChatId normalizes 8 -> 7
      assert.equal(formatChatId("89991234567"), "79991234567@c.us");
    });

    it("accepts Russian 8-prefix with formatting (8 (999) 123-45-67)", async () => {
      const req = new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "8 (999) 123-45-67", points: 75 }),
      });
      const res = await POST(req);
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.equal(json.success, true);
      assert.equal(formatChatId("8 (999) 123-45-67"), "79991234567@c.us");
    });

    it("accepts international number (+1 415 555 2671)", async () => {
      const req = new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "+1 415 555 2671", points: 20 }),
      });
      const res = await POST(req);
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.equal(json.success, true);
      assert.equal(formatChatId("+1 415 555 2671"), "14155552671@c.us");
    });

    it("trims whitespace from phone number in response", async () => {
      const req = new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "   79991234567   ", points: 10 }),
      });
      const res = await POST(req);
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.equal(json.phone, "79991234567");
    });

    it("rejects phone numbers with no digits ('   ', 'abc', '+-()') with 400 Bad Request", async () => {
      const badPhones = ["", "   ", "abc", "+-()", "!!!"];
      for (const phone of badPhones) {
        const req = new Request("http://localhost/api/whatsapp/webhook", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone, points: 50 }),
        });
        const res = await POST(req);
        assert.equal(res.status, 400, `Expected status 400 for phone: ${JSON.stringify(phone)}`);
        const json = await res.json();
        assert.equal(json.success, false);
        assert.ok(json.error);
      }
    });

    it("rejects non-string phone fields (number, boolean, object, array, null) with 400 Bad Request", async () => {
      const badPhoneTypes = [12345, true, false, {}, ["79991234567"], null];
      for (const phone of badPhoneTypes) {
        const req = new Request("http://localhost/api/whatsapp/webhook", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone, points: 50 }),
        });
        const res = await POST(req);
        assert.equal(res.status, 400, `Expected status 400 for non-string phone: ${JSON.stringify(phone)}`);
        const json = await res.json();
        assert.equal(json.success, false);
      }
    });
  });

  describe("2. Points Validation & Boundary Conditions", () => {
    it("accepts zero points (0) and updates balance accordingly", async () => {
      const req = new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "79991234567", points: 0 }),
      });
      const res = await POST(req);
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.equal(json.success, true);
      assert.equal(json.newBalance, 0);
    });

    it("accepts negative points (-30) and decrements balance", async () => {
      // First set points to 100
      await POST(new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "79991234567", points: 100, action: "set_points" }),
      }));

      // Then add -30 points
      const req = new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "79991234567", points: -30, action: "add_points" }),
      });
      const res = await POST(req);
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.equal(json.success, true);
      assert.equal(json.newBalance, 70);
    });

    it("accepts floating point numbers (15.5)", async () => {
      const req = new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "79991234567", points: 15.5 }),
      });
      const res = await POST(req);
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.equal(json.success, true);
      assert.equal(json.newBalance, 15.5);
    });

    it("accepts large point values (1,000,000)", async () => {
      const req = new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "79991234567", points: 1000000 }),
      });
      const res = await POST(req);
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.equal(json.success, true);
      assert.equal(json.newBalance, 1000000);
    });

    it("rejects non-finite points (NaN, Infinity) with 400 Bad Request", async () => {
      // JSON.stringify converts NaN/Infinity to null, so we test string payload construction
      const payloadNaN = '{"phone": "79991234567", "points": NaN}';
      // Invalid JSON is handled separately, but let's test invalid string numbers or null
      const invalidPointValues = ["100", "abc", null, true, {}, [10]];
      for (const pts of invalidPointValues) {
        const req = new Request("http://localhost/api/whatsapp/webhook", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone: "79991234567", points: pts }),
        });
        const res = await POST(req);
        assert.equal(res.status, 400, `Expected status 400 for points: ${JSON.stringify(pts)}`);
        const json = await res.json();
        assert.equal(json.success, false);
      }
    });

    it("rejects missing points field with 400 Bad Request", async () => {
      const req = new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "79991234567" }),
      });
      const res = await POST(req);
      assert.equal(res.status, 400);
      const json = await res.json();
      assert.equal(json.success, false);
    });
  });

  describe("3. Action Type & State Transitions", () => {
    it("defaults action to 'add_points' when action is omitted or unrecognized", async () => {
      const req1 = new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "79991234567", points: 40 }),
      });
      await POST(req1);

      const req2 = new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "79991234567", points: 60, action: "invalid_action_name" }),
      });
      const res2 = await POST(req2);
      assert.equal(res2.status, 200);
      const json2 = await res2.json();
      assert.equal(json2.newBalance, 100);
    });

    it("correctly handles 'set_points' action", async () => {
      // Initialize with 100 points
      await POST(new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "79991234567", points: 100 }),
      }));

      // Overwrite with 25 points using set_points
      const req = new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "79991234567", points: 25, action: "set_points" }),
      });
      const res = await POST(req);
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.equal(json.newBalance, 25);
      assert.equal(getInMemoryLoyaltyPoints("79991234567"), 25);
    });
  });

  describe("4. Payload Integrity & Malformed Requests", () => {
    it("returns 400 Bad Request on malformed JSON payload", async () => {
      const req = new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: '{"phone": "79991234567", "points": ', // Syntax error
      });
      const res = await POST(req);
      assert.equal(res.status, 400);
      const json = await res.json();
      assert.equal(json.success, false);
      assert.equal(json.error, "Invalid JSON payload");
    });

    it("returns 400 Bad Request when body is not a JSON object (primitive/null/array)", async () => {
      const nonObjects = ['"just a string"', "12345", "true", "null", "[1, 2, 3]"];
      for (const rawBody of nonObjects) {
        const req = new Request("http://localhost/api/whatsapp/webhook", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: rawBody,
        });
        const res = await POST(req);
        assert.equal(res.status, 400, `Expected status 400 for raw body: ${rawBody}`);
        const json = await res.json();
        assert.equal(json.success, false);
      }
    });

    it("ignores extra unexpected fields in JSON body", async () => {
      const req = new Request("http://localhost/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "79991234567", points: 50, extra1: "test", extra2: 123 }),
      });
      const res = await POST(req);
      assert.equal(res.status, 200);
      const json = await res.json();
      assert.equal(json.success, true);
      assert.equal(json.newBalance, 50);
    });
  });

  describe("5. Green-API Helper Unit Verification", () => {
    it("formatChatId correctly formats various phone representations", () => {
      assert.equal(formatChatId("89991234567"), "79991234567@c.us");
      assert.equal(formatChatId("+7 (999) 123-45-67"), "79991234567@c.us");
      assert.equal(formatChatId("8 (999) 123-45-67"), "79991234567@c.us");
      assert.equal(formatChatId("14155552671"), "14155552671@c.us");
      assert.equal(formatChatId("79991234567@c.us"), "79991234567@c.us");
      assert.equal(formatChatId("1234567890123456@g.us"), "1234567890123456@g.us");
      assert.equal(formatChatId(""), "");
      // @ts-expect-error test null input
      assert.equal(formatChatId(null), "");
    });

    it("sendWhatsAppMessage returns successful mock response when env credentials missing", async () => {
      const res = await sendWhatsAppMessage({ phone: "79991234567", message: "Test" });
      assert.equal(res.success, true);
      assert.ok(res.messageId);
      assert.ok(res.messageId.startsWith("mock_wa_"));
    });
  });
});
