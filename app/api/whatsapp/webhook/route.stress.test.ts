import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { POST } from "./route";
import { resetMemoryPointsStore, getInMemoryLoyaltyPoints } from "@/lib/firebase/userService";
import { formatChatId, sendWhatsAppMessage } from "@/lib/greenapi";

describe("Milestone 1 Empirical Stress & Concurrency Suite", () => {
  beforeEach(() => {
    resetMemoryPointsStore();
  });

  describe("1. Concurrency Testing", () => {
    it("handles 100 concurrent add_points requests for the same user without race conditions", async () => {
      const phone = "+7 (900) 111-22-33";
      const requests = Array.from({ length: 100 }, () => 
        POST(
          new Request("http://localhost:3000/api/whatsapp/webhook", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              phone,
              points: 10,
              action: "add_points",
            }),
          })
        )
      );

      const responses = await Promise.all(requests);

      for (const res of responses) {
        assert.equal(res.status, 200);
        const json = await res.json();
        assert.equal(json.success, true);
      }

      const finalBalance = getInMemoryLoyaltyPoints(phone);
      assert.equal(finalBalance, 1000, "100 concurrent requests of 10 points must sum to 1000");
    });

    it("handles 50 concurrent requests across 10 different phone numbers simultaneously", async () => {
      const phones = Array.from({ length: 10 }, (_, i) => `7900000000${i}`);
      const requests = [];

      for (let reqIdx = 0; reqIdx < 50; reqIdx++) {
        const phone = phones[reqIdx % phones.length];
        requests.push(
          POST(
            new Request("http://localhost:3000/api/whatsapp/webhook", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                phone,
                points: 5,
                action: "add_points",
              }),
            })
          )
        );
      }

      const responses = await Promise.all(requests);
      assert.equal(responses.length, 50);

      for (const res of responses) {
        assert.equal(res.status, 200);
      }

      for (const phone of phones) {
        assert.equal(getInMemoryLoyaltyPoints(phone), 25, "Each phone should accumulate exactly 25 points");
      }
    });
  });

  describe("2. Mock State Updates & Mutations", () => {
    it("interleaves add_points and set_points correctly under rapid state updates", async () => {
      await POST(
        new Request("http://localhost:3000/api/whatsapp/webhook", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone: "79111111111", points: 100, action: "add_points" }),
        })
      );
      assert.equal(getInMemoryLoyaltyPoints("79111111111"), 100);

      await POST(
        new Request("http://localhost:3000/api/whatsapp/webhook", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone: "79111111111", points: 500, action: "set_points" }),
        })
      );
      assert.equal(getInMemoryLoyaltyPoints("79111111111"), 500);

      await POST(
        new Request("http://localhost:3000/api/whatsapp/webhook", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone: "79111111111", points: 50, action: "add_points" }),
        })
      );
      assert.equal(getInMemoryLoyaltyPoints("79111111111"), 550);
    });
  });

  describe("3. Mock Message ID Generation & Format Normalization", () => {
    it("generates 100% unique mock message IDs across 100 rapid concurrent calls", async () => {
      const calls = Array.from({ length: 100 }, () =>
        sendWhatsAppMessage({ phone: "79998887766", message: "Concurrent test" })
      );

      const results = await Promise.all(calls);
      const messageIds = new Set<string>();

      for (const res of results) {
        assert.equal(res.success, true);
        assert.ok(res.messageId);
        assert.ok(res.messageId.startsWith("mock_wa_"));
        messageIds.add(res.messageId);
      }

      assert.equal(messageIds.size, 100, "All 100 mock message IDs should be unique");
    });

    it("formatChatId correctly normalizes phone numbers and suffixes", () => {
      assert.equal(formatChatId("89001234567"), "79001234567@c.us");
      assert.equal(formatChatId("+7 (900) 123-45-67"), "79001234567@c.us");
      assert.equal(formatChatId("79991234567@c.us"), "79991234567@c.us");
      assert.equal(formatChatId(""), "");
      assert.equal(formatChatId("   "), "");
    });
  });

  describe("4. Edge Cases & Error Boundaries", () => {
    it("rejects non-numeric points or NaN or Infinity", async () => {
      for (const invalidPoints of ["100", null, undefined, NaN, Infinity, -Infinity]) {
        const req = new Request("http://localhost:3000/api/whatsapp/webhook", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone: "79991234567", points: invalidPoints }),
        });
        const res = await POST(req);
        assert.equal(res.status, 400);
        const json = await res.json();
        assert.equal(json.success, false);
      }
    });

    it("rejects invalid phone numbers", async () => {
      for (const invalidPhone of ["", "   ", "no-digits-here!"]) {
        const req = new Request("http://localhost:3000/api/whatsapp/webhook", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ phone: invalidPhone, points: 10 }),
        });
        const res = await POST(req);
        assert.equal(res.status, 400);
        const json = await res.json();
        assert.equal(json.success, false);
      }
    });

    it("handles malformed JSON body gracefully without unhandled promise rejections", async () => {
      const req = new Request("http://localhost:3000/api/whatsapp/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{ bad json ",
      });
      const res = await POST(req);
      assert.equal(res.status, 400);
      const json = await res.json();
      assert.equal(json.success, false);
      assert.equal(json.error, "Invalid JSON payload");
    });
  });
});
