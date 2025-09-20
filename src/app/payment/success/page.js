"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id");
  const transactionStatus = searchParams.get("transaction_status");

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 mx-auto bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mb-6">
          <svg
            className="w-10 h-10 text-green-600 dark:text-green-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Pembayaran Berhasil!
        </h1>

        {/* Description */}
        <p className="text-slate-600 dark:text-slate-300 mb-6">
          Terima kasih! Pembayaran Anda telah berhasil diproses.
        </p>

        {/* Order Details */}
        {orderId && (
          <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4 mb-6">
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-1">
              Order ID:
            </p>
            <p className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
              {orderId}
            </p>
            {transactionStatus && (
              <>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-1 mt-2">
                  Status:
                </p>
                <p className="text-sm font-semibold text-green-600 dark:text-green-400 capitalize">
                  {transactionStatus}
                </p>
              </>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link
            href="/"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 inline-block"
          >
            Kembali ke Beranda
          </Link>

          <button
            onClick={() => window.print()}
            className="w-full bg-slate-200 hover:bg-slate-300 dark:bg-slate-600 dark:hover:bg-slate-500 text-slate-800 dark:text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Cetak Receipt
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-xs text-slate-500 dark:text-slate-400">
          <p>Email konfirmasi akan dikirim ke alamat email Anda.</p>
          <p className="mt-1">
            Jika ada pertanyaan, hubungi customer service kami.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
