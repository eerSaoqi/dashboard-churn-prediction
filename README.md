# 🛡️ Churn360 - Dashboard Prediksi Churn Berbasis AI

![Dashboard Preview](https://via.placeholder.com/1200x600?text=Churn360+Dashboard)

**Churn360** adalah platform dashboard modern berbasis AI yang dirancang untuk memprediksi risiko churn pelanggan secara real-time. Dibangun dengan Next.js, Supabase, dan terintegrasi dengan model AI kustom dari Hugging Face, platform ini membantu bisnis mengambil tindakan retensi yang proaktif.

## 🚀 Fitur Utama

- **📊 Dashboard Real-time**: Visualisasi tren churn, distribusi risiko, dan metrik kunci secara instan.
- **🤖 Integrasi AI**: Sinkronisasi data pengguna dengan model ML Hugging Face untuk mendapatkan prediksi probabilitas churn yang akurat (High/Medium/Low).
- **⚡ Backend Supabase**: Penanganan database yang tangguh dengan langganan Realtime untuk pembaruan langsung.
- **📱 Desain Responsif**: UI yang sepenuhnya responsif dengan sidebar yang kokoh (fixed) dan tata letak ramah seluler.
- **🌗 Mode Gelap/Terang**: Tema yang dibuat dengan indah untuk kondisi pencahayaan apa pun.
- **🛠️ Alat Admin**:
  - **Generate Data Demo**: Isi database secara instan dengan data pengguna dummy yang realistis (tombol Generate 20).
  - **Reset Database**: Bersihkan data dengan satu klik (fitur hapus total).
  - **Export CSV**: Unduh data pengguna untuk analisis offline.

## 🛠️ Teknologi yang Digunakan

- **Frontend**: [Next.js 14](https://nextjs.org/) (App Router), [React](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/)
- **Backend & Database**: [Supabase](https://supabase.com/) (PostgreSQL)
- **AI/ML**: [Hugging Face Inference API](https://huggingface.co/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **UI Components**: [Sonner](https://sonner.emilkowal.ski/) (Toasts), [Framer Motion](https://www.framer.com/motion/)

## ⚙️ Cara Install & Setup

1.  **Clone Repository**
    ```bash
    git clone https://github.com/eerSaoqi/dashboard-churn-prediction.git
    cd dashboard-churn-prediction
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Konfigurasi Environment Variables**
    Buat file `.env.local` di direktori root dan tambahkan key Anda:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=url_supabase_anda
    NEXT_PUBLIC_SUPABASE_ANON_KEY=key_supabase_anon_anda
    HF_API_KEY=key_api_huggingface_anda
    NEXT_PUBLIC_HF_API_URL=url_model_huggingface_anda
    ```

4.  **Jalankan Server Development**
    ```bash
    npm run dev
    ```
    Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## 📂 Struktur Proyek

- `src/app`: Halaman-halaman Next.js App Router (Dashboard, Users, API routes).
- `src/components`: Komponen UI yang dapat digunakan kembali (Sidebar, Charts, StatsCard).
- `src/lib`: Konfigurasi klien Supabase.
- `src/types`: Definisi TypeScript.

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan fork repositori ini dan kirimkan pull request.

## 📄 Lisensi

Proyek ini dilisensikan di bawah Lisensi MIT.
