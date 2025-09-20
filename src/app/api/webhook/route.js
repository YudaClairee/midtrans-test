import { NextResponse } from "next/server";
import midtransClient from "midtrans-client";
import crypto from "crypto";

// Initialize Midtrans Core API client
const core = new midtransClient.CoreApi({
  isProduction: false, // Set to true for production
  serverKey: process.env.MIDTRANS_SERVER_KEY,
  clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY,
});

// Function to verify notification signature
function verifySignature(orderId, statusCode, grossAmount, serverKey) {
  const input = orderId + statusCode + grossAmount + serverKey;
  return crypto.createHash("sha512").update(input).digest("hex");
}

export async function POST(request) {
  try {
    const notification = await request.json();

    const {
      order_id,
      status_code,
      gross_amount,
      signature_key,
      transaction_status,
      fraud_status,
    } = notification;

    // Verify signature
    const serverKey = process.env.MIDTRANS_SERVER_KEY;
    const expectedSignature = verifySignature(
      order_id,
      status_code,
      gross_amount,
      serverKey
    );

    if (signature_key !== expectedSignature) {
      console.error("Invalid signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    // Get transaction status from Midtrans
    const statusResponse = await core.transaction.status(order_id);

    console.log("Notification received:", {
      order_id,
      transaction_status,
      fraud_status,
      status_response: statusResponse,
    });

    // Handle different transaction statuses
    if (transaction_status === "capture") {
      if (fraud_status === "challenge") {
        // Transaction is challenged, review manually
        console.log(`Transaction ${order_id} is challenged`);
      } else if (fraud_status === "accept") {
        // Transaction is successful
        console.log(`Transaction ${order_id} is successful`);
        // TODO: Update order status in database
        // updateOrderStatus(order_id, 'paid');
      }
    } else if (transaction_status === "settlement") {
      // Transaction is settled
      console.log(`Transaction ${order_id} is settled`);
      // TODO: Update order status in database
      // updateOrderStatus(order_id, 'paid');
    } else if (transaction_status === "pending") {
      // Transaction is pending
      console.log(`Transaction ${order_id} is pending`);
      // TODO: Update order status in database
      // updateOrderStatus(order_id, 'pending');
    } else if (transaction_status === "deny") {
      // Transaction is denied
      console.log(`Transaction ${order_id} is denied`);
      // TODO: Update order status in database
      // updateOrderStatus(order_id, 'denied');
    } else if (
      transaction_status === "cancel" ||
      transaction_status === "expire"
    ) {
      // Transaction is cancelled or expired
      console.log(`Transaction ${order_id} is ${transaction_status}`);
      // TODO: Update order status in database
      // updateOrderStatus(order_id, 'cancelled');
    }

    return NextResponse.json({ message: "OK" });
  } catch (error) {
    console.error("Webhook Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Handle GET request for testing
export async function GET() {
  return NextResponse.json({
    message: "Midtrans webhook endpoint is working",
    timestamp: new Date().toISOString(),
  });
}
