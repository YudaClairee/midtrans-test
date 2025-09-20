# E-commerce Demo dengan Midtrans Payment Gateway

E-commerce sederhana dengan 1 produk laptop gaming dan integrasi payment gateway Midtrans menggunakan Next.js 15, JavaScript, dan Tailwind CSS V4.

## 🚀 Fitur

- ✅ **UI Modern**: Menggunakan Tailwind CSS V4 dengan desain responsive
- ✅ **JavaScript**: Simple development dengan JavaScript ES6+
- ✅ **Midtrans SNAP**: Integrasi payment gateway dengan UI siap pakai
- ✅ **Payment Callbacks**: Halaman success, error, dan pending
- ✅ **Webhook Support**: Endpoint untuk menerima notifikasi payment status
- ✅ **Real-time Loading**: Status loading untuk payment system dan transaksi

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Runtime**: Bun
- **Language**: JavaScript ES6+
- **Styling**: Tailwind CSS V4
- **Payment**: Midtrans Payment Gateway
- **Libraries**: midtrans-client, uuid

## 📋 Prerequisites

- Node.js atau Bun runtime
- Akun Midtrans (Sandbox untuk testing)

## ⚙️ Setup

1. **Clone atau download project ini**

2. **Install dependencies**

   ```bash
   bun install
   ```

3. **Setup Environment Variables**

   Copy file `env.example` ke `.env.local`:

   ```bash
   cp env.example .env.local
   ```

4. **Konfigurasi Midtrans**

   - Daftar akun di [Midtrans Sandbox](https://dashboard.sandbox.midtrans.com/)
   - Login ke dashboard
   - Pergi ke **Settings > Access Keys**
   - Copy `Server Key` dan `Client Key`
   - Update file `.env.local`:

   ```env
   MIDTRANS_SERVER_KEY=SB-Mid-server-YOUR_ACTUAL_SERVER_KEY
   NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-YOUR_ACTUAL_CLIENT_KEY
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   MIDTRANS_ENVIRONMENT=sandbox
   ```

5. **Jalankan development server**

   ```bash
   bun dev
   ```

6. **Buka browser**
   ```
   http://localhost:3000
   ```

## 📱 Testing Payment

1. Klik tombol "Beli Sekarang dengan Midtrans"
2. Pilih metode pembayaran (Credit Card, Bank Transfer, E-Wallet, etc.)
3. Gunakan test credentials:

   **Credit Card Testing:**

   - Card Number: `4811 1111 1111 1114`
   - CVV: `123`
   - Exp Month: `01`
   - Exp Year: `2025`

   **Atau gunakan berbagai test cards yang tersedia di dokumentasi Midtrans**

## 🏗️ Struktur Project

```
src/
├── app/
│   ├── api/
│   │   ├── payment/
│   │   │   └── route.js          # API untuk create payment token
│   │   └── webhook/
│   │       └── route.js          # Webhook untuk notifikasi Midtrans
│   ├── payment/
│   │   ├── success/
│   │   │   └── page.js           # Halaman payment berhasil
│   │   ├── error/
│   │   │   └── page.js           # Halaman payment error
│   │   └── pending/
│   │       └── page.js           # Halaman payment pending
│   └── page.js                   # Halaman utama produk
```

## 🔧 API Endpoints

- `POST /api/payment` - Create payment token
- `POST /api/webhook` - Webhook untuk status notifikasi
- `GET /api/webhook` - Test webhook endpoint

## 🎨 Customization

### Mengubah Produk

Edit object `product` di `src/app/page.js`:

```javascript
const product = {
  id: "prod-001",
  name: "Nama Produk Anda",
  price: 1000000,
  description: "Deskripsi produk...",
  image: "/product-image.jpg",
};
```

### Mengubah Styling

Modifikasi classes Tailwind CSS di komponen yang diinginkan. Project ini menggunakan Tailwind CSS V4.

### Production Deployment

1. **Update environment variables untuk production:**

   ```env
   MIDTRANS_SERVER_KEY=Mid-server-YOUR_PRODUCTION_SERVER_KEY
   NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=Mid-client-YOUR_PRODUCTION_CLIENT_KEY
   NEXT_PUBLIC_BASE_URL=https://yourdomain.com
   MIDTRANS_ENVIRONMENT=production
   ```

2. **Update Midtrans script URL di `page.js`:**

   ```javascript
   // Ganti dari sandbox ke production
   src = "https://app.midtrans.com/snap/snap.js";
   ```

3. **Setup webhook URL di Midtrans Dashboard:**
   - Login ke Midtrans Production Dashboard
   - Pergi ke Settings > Configuration
   - Set Payment Notification URL: `https://yourdomain.com/api/webhook`

## 📚 Resources

- [Midtrans Documentation](https://docs.midtrans.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Midtrans Dashboard Sandbox](https://dashboard.sandbox.midtrans.com/)

## 🤝 Support

Jika ada pertanyaan atau masalah, silakan check:

1. Dokumentasi Midtrans
2. Console browser untuk error messages
3. Server logs untuk API errors

## 📄 License

MIT License - Feel free to use this project for learning or commercial purposes.
