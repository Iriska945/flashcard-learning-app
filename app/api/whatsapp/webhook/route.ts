import { NextResponse } from "next/server";
import { updateUserLoyaltyPoints } from "@/lib/firebase/userService";
import { sendWhatsAppMessage } from "@/lib/greenapi";

export async function POST(request: Request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch (_e) {
      return NextResponse.json(
        { success: false, error: "Invalid JSON payload" },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Payload must be a JSON object" },
        { status: 400 }
      );
    }

    const { phone, points, action } = body;

    // Validate phone: must be string and non-empty
    if (typeof phone !== "string" || !phone.trim()) {
      return NextResponse.json(
        { success: false, error: "Invalid phone number: must be a non-empty string" },
        { status: 400 }
      );
    }

    const digits = phone.replace(/\D/g, "");
    if (!digits) {
      return NextResponse.json(
        { success: false, error: "Invalid phone number: must contain digits" },
        { status: 400 }
      );
    }

    // Validate points: must be a valid finite number
    if (typeof points !== "number" || isNaN(points) || !isFinite(points)) {
      return NextResponse.json(
        { success: false, error: "Invalid points: must be a valid number" },
        { status: 400 }
      );
    }

    const actionType: "add_points" | "set_points" =
      action === "set_points" ? "set_points" : "add_points";

    // Update loyalty points in store / service
    const newBalance = await updateUserLoyaltyPoints(phone, points, actionType);

    // Send WhatsApp notification
    const notificationMessage = `Начисление баллов! ${
      actionType === "set_points"
        ? `Ваш баланс установлен: ${newBalance} б.`
        : `Добавлено: ${points} б. Новый баланс: ${newBalance} б.`
    }`;

    const waResponse = await sendWhatsAppMessage({
      phone,
      message: notificationMessage,
    });

    return NextResponse.json(
      {
        success: true,
        phone: phone.trim(),
        newBalance,
        messageId: waResponse.messageId || "sent",
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
