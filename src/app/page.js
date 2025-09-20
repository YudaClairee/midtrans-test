"use client";

import { useState } from "react";
import Script from "next/script";

const product = [
  {
    id: "prod-001",
    name: "Laptop Gaming ROG Strix",
    price: 15999000,
    description:
      "Laptop gaming powerful dengan AMD Ryzen 7, RTX 4060, RAM 16GB, dan SSD 512GB. Perfect untuk gaming dan produktivitas.",
    image: "/laptop.jpg",
  },
  {
    id: "prod-002",
    name: "Laptop Lenovo ThinkPad X1 Carbon",
    price: 10999000,
    description:
      "Laptop powerful dengan AMD Ryzen 7, RTX 4060, RAM 16GB, dan SSD 512GB. Perfect untuk gaming dan produktivitas.",
    image: "/laptop.jpg",
  },
];

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSnapReady, setIsSnapReady] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleBuyNow = async (selectedProduct) => {
    if (!isSnapReady) {
      alert("Payment system sedang dimuat, silakan tunggu sebentar...");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: selectedProduct.id,
          productName: selectedProduct.name,
          price: selectedProduct.price,
          quantity: 1,
        }),
      });

      const data = await response.json();

      if (data.token) {
        // Redirect to Midtrans payment page
        window.snap.pay(data.token, {
          onSuccess: function (result) {
            console.log("Payment success:", result);
            window.location.href = `/payment/success?order_id=${data.order_id}&transaction_status=success`;
          },
          onPending: function (result) {
            console.log("Payment pending:", result);
            window.location.href = `/payment/pending?order_id=${data.order_id}&transaction_status=pending`;
          },
          onError: function (result) {
            console.log("Payment error:", result);
            window.location.href = `/payment/error?order_id=${data.order_id}&status_message=Payment failed`;
          },
          onClose: function () {
            console.log("Payment popup closed");
          },
        });
      } else {
        throw new Error(data.error || "Failed to create payment token");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Terjadi kesalahan, silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Load Midtrans SNAP script */}
      <Script
        src="https://app.sandbox.midtrans.com/snap/snap.js"
        data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
        onLoad={() => setIsSnapReady(true)}
        strategy="lazyOnload"
      />

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
        {/* Header */}
        <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                TechStore
              </h1>
              <div className="flex items-center gap-4">
                <span className="text-sm text-slate-600 dark:text-slate-300">
                  E-commerce Demo
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="space-y-8">
            {/* Products Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {product.map((productItem, index) => (
                <div
                  key={productItem.id}
                  className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden"
                >
                  {/* Product Image */}
                  <div className="relative h-64 bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className="w-24 h-24 mx-auto bg-slate-300 dark:bg-slate-600 rounded-lg flex items-center justify-center mb-3">
                        <svg
                          className="w-12 h-12 text-slate-500 dark:text-slate-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {productItem.name}
                      </p>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-6">
                    <div className="space-y-4">
                      <div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                          {productItem.name}
                        </h2>
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          {formatPrice(productItem.price)}
                        </p>
                      </div>

                      <div className="prose prose-slate dark:prose-invert">
                        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed line-clamp-3">
                          {productItem.description}
                        </p>
                      </div>

                      {/* Features */}
                      <div className="space-y-2">
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                          Spesifikasi:
                        </h3>
                        <ul className="space-y-1">
                          <li className="flex items-center gap-2">
                            <svg
                              className="w-4 h-4 text-green-500"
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
                            <span className="text-slate-600 dark:text-slate-300 text-sm">
                              {index === 0 ? "AMD Ryzen 7" : "Intel Core i7"}{" "}
                              Processor
                            </span>
                          </li>
                          <li className="flex items-center gap-2">
                            <svg
                              className="w-4 h-4 text-green-500"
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
                            <span className="text-slate-600 dark:text-slate-300 text-sm">
                              {index === 0
                                ? "NVIDIA RTX 4060"
                                : "Intel Iris Xe"}{" "}
                              Graphics
                            </span>
                          </li>
                          <li className="flex items-center gap-2">
                            <svg
                              className="w-4 h-4 text-green-500"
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
                            <span className="text-slate-600 dark:text-slate-300 text-sm">
                              16GB RAM DDR4
                            </span>
                          </li>
                          <li className="flex items-center gap-2">
                            <svg
                              className="w-4 h-4 text-green-500"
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
                            <span className="text-slate-600 dark:text-slate-300 text-sm">
                              512GB SSD NVMe
                            </span>
                          </li>
                        </ul>
                      </div>

                      {/* Buy Button */}
                      <div className="pt-4">
                        <button
                          onClick={() => handleBuyNow(productItem)}
                          disabled={isLoading || !isSnapReady}
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-slate-400 disabled:to-slate-500 text-white font-bold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100 shadow-lg hover:shadow-xl disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                          {isLoading ? (
                            <>
                              <svg
                                className="animate-spin h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                              >
                                <circle
                                  className="opacity-25"
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="currentColor"
                                  strokeWidth="4"
                                ></circle>
                                <path
                                  className="opacity-75"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                ></path>
                              </svg>
                              Memproses...
                            </>
                          ) : !isSnapReady ? (
                            <>
                              <svg
                                className="animate-spin h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                              >
                                <circle
                                  className="opacity-25"
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  stroke="currentColor"
                                  strokeWidth="4"
                                ></circle>
                                <path
                                  className="opacity-75"
                                  fill="currentColor"
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                ></path>
                              </svg>
                              Loading...
                            </>
                          ) : (
                            <>
                              <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 3H3M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6"
                                />
                              </svg>
                              Beli Sekarang
                            </>
                          )}
                        </button>

                        <div className="mt-2 text-center">
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Pembayaran aman via Midtrans
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <p className="text-slate-600 dark:text-slate-300">
                Demo E-commerce dengan Midtrans Payment Gateway
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                Powered by Next.js 15, Tailwind CSS V4, dan Midtrans
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
