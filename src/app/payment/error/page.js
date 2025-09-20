"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ErrorContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id");
  const statusMessage = searchParams.get("status_message");

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900 dark:to-red-800 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 text-center">
        {/* Error Icon */}
        <div className="w-20 h-20 mx-auto bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center mb-6">
          <svg
            className="w-10 h-10 text-red-600 dark:text-red-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          Pembayaran Gagal
        </h1>

        {/* Description */}
        <p className="text-slate-600 dark:text-slate-300 mb-6">
          Maaf, terjadi kesalahan saat memproses pembayaran Anda.
        </p>

        {/* Error Details */}
        {(orderId || statusMessage) && (
          <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4 mb-6">
            {orderId && (
              <>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-1">
                  Order ID:
                </p>
                <p className="font-mono text-sm font-semibold text-slate-900 dark:text-white mb-3">
                  {orderId}
                </p>
              </>
            )}
            {statusMessage && (
              <>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-1">
                  Pesan Error:
                </p>
                <p className="text-sm text-red-600 dark:text-red-400">
                  {statusMessage}
                </p>
              </>
            )}
          </div>
        )}

        {/* Common Error Reasons */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-6">
          <h3 className="text-sm font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
            Kemungkinan Penyebab:
          </h3>
          <ul className="text-xs text-yellow-700 dark:text-yellow-300 space-y-1 text-left">
            <li>• Saldo tidak mencukupi</li>
            <li>• Kartu kredit/debit expired</li>
            <li>• Informasi pembayaran tidak valid</li>
            <li>• Jaringan internet bermasalah</li>
            <li>• Transaksi ditolak oleh bank</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link
            href="/"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 inline-block"
          >
            Coba Lagi
          </Link>

          <Link
            href="/contact"
            className="w-full bg-slate-200 hover:bg-slate-300 dark:bg-slate-600 dark:hover:bg-slate-500 text-slate-800 dark:text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 inline-block"
          >
            Hubungi Customer Service
          </Link>
        </div>

        {/* Additional Info */}
        <div className="mt-6 text-xs text-slate-500 dark:text-slate-400">
          <p>Jika masalah berlanjut, silakan hubungi customer service kami.</p>
          <p className="mt-1">
            Tidak ada biaya yang dikenakan untuk transaksi yang gagal.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function PaymentErrorPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      }
    >
      <ErrorContent />
    </Suspense>
  );
}
