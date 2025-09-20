"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function PendingContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id");
  const transactionStatus = searchParams.get("transaction_status");

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900 dark:to-yellow-800 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 text-center">
        {/* Pending Icon */}
        <div className="w-20 h-20 mx-auto bg-yellow-100 dark:bg-yellow-800 rounded-full flex items-center justify-center mb-6">
          <svg
            className="w-10 h-10 text-yellow-600 dark:text-yellow-400 animate-pulse"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.232 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Pembayaran Pending
        </h1>

        {/* Description */}
        <p className="text-slate-600 dark:text-slate-300 mb-6">
          Pembayaran Anda sedang diproses. Mohon tunggu konfirmasi dari sistem
          pembayaran.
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
                <p className="text-sm font-semibold text-yellow-600 dark:text-yellow-400 capitalize">
                  {transactionStatus}
                </p>
              </>
            )}
          </div>
        )}

        {/* Instructions */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
          <h3 className="text-sm font-semibold text-blue-800 dark:text-blue-200 mb-2">
            Instruksi:
          </h3>
          <ul className="text-xs text-blue-700 dark:text-blue-300 space-y-1 text-left">
            <li>• Jangan menutup halaman pembayaran jika masih terbuka</li>
            <li>• Selesaikan proses pembayaran sesuai metode yang dipilih</li>
            <li>
              • Status akan otomatis terupdate setelah pembayaran dikonfirmasi
            </li>
            <li>• Cek email untuk notifikasi status pembayaran</li>
          </ul>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce"></div>
            <div
              className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce"
              style={{ animationDelay: "0.1s" }}
            ></div>
            <div
              className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce"
              style={{ animationDelay: "0.2s" }}
            ></div>
          </div>
          <span className="text-sm text-slate-600 dark:text-slate-300">
            Memproses pembayaran...
          </span>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => window.location.reload()}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
          >
            Refresh Status
          </button>

          <Link
            href="/"
            className="w-full bg-slate-200 hover:bg-slate-300 dark:bg-slate-600 dark:hover:bg-slate-500 text-slate-800 dark:text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 inline-block"
          >
            Kembali ke Beranda
          </Link>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-xs text-slate-500 dark:text-slate-400">
          <p>Pembayaran pending akan expired dalam 24 jam.</p>
          <p className="mt-1">Hubungi customer service jika ada pertanyaan.</p>
        </div>
      </div>
    </div>
  );
}

export default function PaymentPendingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      }
    >
      <PendingContent />
    </Suspense>
  );
}
