import { NextRequest, NextResponse } from "next/server";
import midtransClient from "midtrans-client";
import { v4 as uuidv4 } from "uuid";

// Initialize Midtrans Snap client
const snap = new midtransClient.Snap({
  isProduction: false, // Set to true for production
  serverKey: process.env.MIDTRANS_SERVER_KEY,
});

export async function POST(request) {
  try {
    const body = await request.json();

    // Generate unique order ID
    const orderId = `ORDER-${Date.now()}-${uuidv4().slice(0, 8)}`;

    // Calculate total amount
    const grossAmount = body.price * body.quantity;

    // Create transaction parameter
    const parameter = {
      transaction_details: {
        order_id: orderId,
        gross_amount: grossAmount,
      },
      credit_card: {
        secure: true,
      },
      item_details: [
        {
          id: body.productId,
          price: body.price,
          quantity: body.quantity,
          name: body.productName,
        },
      ],
      customer_details: {
        first_name: "Customer",
        last_name: "Demo",
        email: "customer@example.com",
        phone: "+628123456789",
      },
      callbacks: {
        finish: `${
          process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
        }/payment/success`,
        error: `${
          process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
        }/payment/error`,
        pending: `${
          process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"
        }/payment/pending`,
      },
    };

    // Create transaction token
    const transaction = await snap.createTransaction(parameter);

    return NextResponse.json({
      token: transaction.token,
      redirect_url: transaction.redirect_url,
      order_id: orderId,
    });
  } catch (error) {
    console.error("Payment API Error:", error);
    return NextResponse.json(
      { error: "Failed to create payment transaction" },
      { status: 500 }
    );
  }
}
