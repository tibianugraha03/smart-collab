# Smart Collaboration Task App (SmartCollab) 🚀

Aplikasi Manajemen Tugas Tim (Task Management) berbasis web modern (PWA) yang ditenagai oleh Kecerdasan Buatan (AI). Aplikasi ini dirancang untuk memecah tugas proyek berskala besar menjadi sub-task yang terukur secara otomatis menggunakan Gemini API, lalu mendistribusikannya secara cerdas kepada anggota tim berdasarkan profil kemampuan individu (*Skill Assessment*) dan beban kerja saat ini.

Proyek ini dibangun menggunakan arsitektur mutakhir **Next.js 14 App Router**, sistem backend-as-a-service dari **Supabase**, manajemen state global **Zustand**, dan dipoles dengan komponen antarmuka **Shadcn UI** berestetika modern *SaaS-style* yang siap mendukung *Dark Mode*.

---

## 📌 Status Pengembangan & Riwayat Pengerjaan (Step 1 - Step 7)

Seluruh fondasi utama aplikasi, arsitektur database, sistem otentikasi, keamanan data, dan modul penilaian keahlian pengguna telah berhasil diselesaikan dan diuji coba dengan status **Lulus QA Lokal (End-to-End)**. Berikut adalah rincian pengerjaan teknis dari awal hingga progres saat ini:

### FASE 1 — Project Setup & Fondasi

#### Step 1 — Inisialisasi Proyek Next.js
* **Inisialisasi Framework:** Membuat kerangka dasar proyek Next.js 14 menggunakan perintah `npx create-next-app@latest` dengan konfigurasi ketat TypeScript, TailwindCSS untuk styling, ESLint untuk linting kode, mengaktifkan App Router, direktori `/src`, serta pengaturan alias import absolut `@/*`.
* **Instalasi Paket Inti:** Memasang dependensi utama ekosistem aplikasi seperti `@supabase/supabase-js` & `@supabase/ssr` untuk interaksi database, `zustand` untuk state management klien, `@tanstack/react-query` untuk sinkronisasi state server, serta `react-hook-form` dan `zod` untuk penanganan form.
* **Integrasi Desain Komponen:** Menginisialisasi Shadcn UI menggunakan CLI versi terbaru (`npx shadcn@latest init`) dengan memilih preset **Nova** yang menghasilkan layout sangat ringkas (*compact padding*) dan tipografi elegan berbasis font Google Inter yang sangat cocok untuk visualisasi dasbor.
* **Pemasangan Komponen & Resolusi Deprecated:** Memasang komponen atomik Shadcn seperti `button`, `input`, `card`, `table`, `badge`, `avatar`, `progress`, `dialog`, `sheet`, `select`, dan `slider`. Menangani pesan *deprecated* dari komponen bawaan `toast` dengan menggantinya ke pustaka modern **Sonner** (`npx shadcn@latest add sonner`) serta memasang `next-themes` untuk kebutuhan manajemen tema.
* **Library Pendukung:** Menginstal pustaka utilitas tambahan meliputi `lucide-react` (koleksi ikon), `recharts` (grafik visual), `next-pwa` (konfigurasi Progressive Web App), `clsx` & `tailwind-merge` (utilitas penggabungan class Tailwind), serta `date-fns` (manipulasi tanggal).

#### Step 2 — Konfigurasi Supabase & Environment
* **Setup Cloud Infrastructure:** Membuat proyek cloud baru bernama `smart-collab` di platform Supabase dengan penempatan server di wilayah Singapore untuk meminimalkan waktu latensi akses data dari Indonesia.
* **Manajemen Kunci Rahasia:** Membuat file lingkungan lokal `.env.local` untuk menyimpan kredensial proyek (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, dan `GEMINI_API_KEY`).
* **Bugfix Resolusi URL:** Menyelesaikan kendala error pemicu *"Invalid path specified in request URL"* dengan memastikan URL Supabase di berkas `.env.local` bersih tanpa menyertakan imbuhan path bawaan `/rest/v1/` di ujung stringnya.
* **Arsitektur Supabase Client & Breaking Changes Next.js:** Membangun berkas koneksi klien ganda memanfaatkan paket `@supabase/ssr`. Membuat Browser Client di `src/lib/supabase/client.ts` (`createBrowserClient`) dan Server Client di `src/lib/supabase/server.ts` (`createServerClient`). Guna mengatasi pembaruan internal Next.js 14/15 terkait penanganan cookie, fungsi `createClient()` pada berkas server diperbarui menjadi berbasis *asynchronous* dengan menambahkan sintaksis `async/await cookies()`.
* **Middleware Keamanan Rute:** Membuat file `middleware.ts` tepat di root folder aplikasi untuk mengintersepsi setiap request masuk, menyegarkan (*refresh*) session pengguna aktif secara otomatis di latar belakang, serta mengamankan rute terproteksi (secara otomatis mengalihkan pengguna anonim ke rute `/login` jika mencoba mengakses halaman dasbor).

#### Step 3 — Struktur Folder & Konfigurasi Global
* **Standardisasi Direktori:** Merapikan arsitektur kode dengan menyusun folder khusus: `src/app/(auth)/`, `src/app/(app)/`, `src/components/shared/`, `src/components/features/`, `src/hooks/`, `src/store/`, `src/types/`.
* **Type Safety & Kontrak Data:** Mendefinisikan interface data TypeScript global di dalam berkas `src/types/index.ts` untuk memetakan objek data entitas bisnis aplikasi: `User`, `Workspace`, `Member`, `Task`, dan `Skill`.
* **Global State Store:** Membangun manajemen state global klien menggunakan Zustand melalui berkas `src/store/authStore.ts` (untuk menyimpan session, data user login, dan aksi clear auth) serta `src/store/uiStore.ts` (untuk mengontrol visibilitas sidebar dan id workspace aktif).
* **Global App Wrapper:** Memperbarui berkas `src/app/providers.tsx` untuk membungkus seluruh children aplikasi dengan komponen `QueryClientProvider` dari React Query dan melampirkan wadah notifikasi `<Toaster />` dari Sonner. Seluruh provider ini kemudian diintegrasikan ke dalam berkas tata letak utama aplikasi di `src/app/layout.tsx`.
* **Layout Shells:** Menyusun kerangka visual halaman otentikasi (tata letak kartu simetris di tengah layar) pada `src/app/(auth)/layout.tsx` dan cangkang visual aplikasi utama pada `src/app/(app)/layout.tsx`. Berkas komponen bersama global seperti `Navbar.tsx` dan `WorkspaceSidebar.tsx` telah disiapkan dalam bentuk file penampung (*placeholder*) yang siap diisi.

### FASE 2 — Autentikasi & Profil Pengguna

#### Step 4 — Migrasi Database (Tabel Users & Skills)
* **Skema Penyimpanan Profil:** Menjalankan migrasi SQL di Supabase SQL Editor untuk membentuk tabel `skills` (menampung indikator keahlian pengguna) dan tabel `profiles` di skema publik (menyimpan data profil tambahan pengguna).
* **Row Level Security (RLS) & Isolasasi Data:** Mengaktifkan proteksi RLS pada tabel `skills` dan menerapkan kebijakan (`Policy`) keamanan ketat bernama `own_skills`. Kebijakan ini memastikan pengguna hanya memiliki hak akses penuh (CRUD) eksklusif atas data baris yang memiliki nilai `user_id` yang cocok dengan ID otentikasi mereka sendiri (`auth.uid()`).
* **Automasi Sinkronisasi User (PostgreSQL Trigger):** Membangun fungsi pemicu database internal `public.handle_new_user()` menggunakan bahasa pemrograman procedural `plpgsql` dengan hak akses eksekusi `SECURITY DEFINER`. Fungsi ini dikaitkan ke trigger `on_auth_user_created` yang bertugas menyalin secara otomatis data nama pengguna (`name`) dan link foto (`avatar_url`) dari skema internal manajemen user `auth.users` ke tabel publik `profiles` sesaat setelah pengguna menyelesaikan pendaftaran di aplikasi.
* **Bugfix Penghapusan User Uji Coba:** Mengubah pengaturan relasi kunci asing (Foreign Key) pada tabel `profiles` menjadi menggunakan aturan `ON DELETE CASCADE`. Hal ini menyelesaikan kendala *Database error deleting user* ketika admin mencoba menghapus user uji coba langsung dari menu grafis dashboard Supabase Auth.

#### Step 5 — Halaman Register & Login
* **Komponen Form Terkendali:** Membangun berkas form antarmuka `LoginForm.tsx` dan `RegisterForm.tsx` di folder `src/components/features/auth/` memanfaatkan perpaduan `react-hook-form` dan resolver validasi dari `zod` untuk memastikan data yang dikirimkan bebas dari kesalahan ketik sebelum dilempar ke server.
* **Koneksi Fitur Otentikasi:** Mengintegrasikan form ke layanan otentikasi cloud Supabase via metode `supabase.auth.signInWithPassword()` untuk alur masuk aplikasi dan `supabase.auth.signUp()` untuk pendaftaran akun baru lengkap dengan pengiriman meta-data nama pengguna.
* **Desain Split-Layout Modern:** Mengimplementasikan visualisasi halaman `src/app/(auth)/login/page.tsx` dan `src/app/(auth)/register/page.tsx` dengan konsep *split-layout* yang mewah: sisi kiri berupa blok visual gelap navy (`bg-slate-900`) berisi branding aplikasi, dan sisi kanan berisi komponen form yang bersih dan kontras.
* **Bypass Verifikasi Email Lokal:** Mengonfigurasi modul **Supabase Auth > Providers > Email** dengan menonaktifkan (*disable*) opsi **Confirm email**. Langkah ini krusial untuk mempercepat proses pengembangan lokal sehingga pengguna yang mendaftar di localhost bisa langsung melakukan login instan tanpa perlu memverifikasi kotak masuk email asli.

#### Step 6 — Halaman Profil & Skill Assessment
* **Asesmen Mandiri yang Reusable:** Membuat komponen slider keahlian yang fleksibel (`SkillSlider.tsx`) berbasis komponen slider milik Shadcn UI untuk memanipulasi 6 indikator kemampuan utama tim: Writing, Design, Coding, Public Speaking, Research, dan Editing dalam skala nilai 1 sampai 10.
* **Visualisasi Jaring Laba-laba Terintegrasi:** Membangun komponen interaktif grafik jaring laba-laba (`SkillRadarChart.tsx`) berbasis pustaka `recharts`. Komponen ini dikonfigurasi secara reaktif agar bentuk jaring radarnya dapat memuai dan menyusut secara *real-time* di layar saat pengguna menggeser slider nilai keahlian.
* **Sinkronisasi Dua Arah Persisten:** Menyusun halaman utama asesmen di rute `src/app/(app)/profile/skills/page.tsx`. Logika halaman dikonfigurasi untuk memuat data lama pengguna dari database ketika halaman dibuka (melalui query `.eq('user_id', user.id)`). Saat tombol "Simpan Profil Skill" diklik, sistem akan menjalankan operasi penghapusan data lama terlebih dahulu lalu memasukkan batch data array keahlian yang baru secara atomik (`upsert-emulation`) untuk menghindari duplikasi data.

### FASE 3 — Workspace & AI Task Breakdown

#### Step 7 — Migrasi Database Fitur Kolaboratif (Workspace, Members, Tasks)
* **Skema Data Kolaborasi Proyek:** Mengeksekusi blok query migrasi SQL tahap kedua di Supabase untuk mendirikan fondasi utama sistem manajemen tugas kelompok:
    * `workspaces`: Menyimpan nama proyek besar, deskripsi, tenggat waktu proyek (`deadline`), pembuat ruang kerja, serta token undangan unik.
    * `members`: Tabel perantara (junction table) untuk memetakan pengguna ke dalam ruang kerja proyek tertentu, memuat kolom peran (`role: leader/member`), akumulasi skor gamifikasi (`points`), serta indeks performa tim (`contribution_score`).
    * `tasks`: Menyimpan data pekerjaan tim, memuat kunci relasi ke penanggung jawab tugas (`assigned_to`), tenggat waktu tugas, status alur kerja (`todo`, `in_progress`, `review`, `done`), persentase kemajuan (`progress`), serta label prasyarat keahlian khusus (`skill_required`) yang akan dibaca oleh AI.
* **Kebijakan Isolasi Data Tim (Granular RLS Policies):** Mengaktifkan pengamanan RLS pada ketiga tabel kolaborasi tersebut dan menuliskan instruksi kebijakan kustom berbasis sub-query. Sebagai contoh, kebijakan `Tasks visible to members` dikonfigurasi untuk membatasi hak akses baca dan tulis data tugas secara ketat, hanya mengizinkan pengguna yang ID-nya terdaftar sah sebagai anggota di dalam `workspace_id` terkait.
* **Automasi Kode Undangan Unik (PostgreSQL Trigger):** Membuat fungsi database pemicu `generate_invite_token()` untuk mencetak string acak berbasis format UUID. Fungsi ini dipasang pada trigger `set_invite_token` yang bekerja secara otomatis menyisipkan token undangan ke kolom `invite_token` sesaat sebelum baris data workspace baru disimpan (`BEFORE INSERT`).

---

## 🛠️ Ringkasan Teknologi & Dependensi Utama

* **Framework Inti:** Next.js 14 (App Router, React 18, TypeScript)
* **UI & Styling:** TailwindCSS, Shadcn UI CLI (Nova Preset, Inter Font Theme)
* **Database & Auth Link:** `@supabase/ssr` & `@supabase/supabase-js` v2
* **State Management:** Zustand (Client Side Store) & TanStack React Query v5 (Server State Cache)
* **Form & Validasi:** React Hook Form & Zod Schema Validation
* **Grafik Konten:** Recharts (Modul Responsive Radar Chart)
* **Komponen Atomik Tambahan:** Sonner Toast, Next-Themes, Lucide React, Clsx, Tailwind-Merge, Date-fns

---

## 🚀 Langkah Instalasi Lokal (Setup dari Nol)

Bagi Anda yang baru saja meng-clone repositori ini untuk melanjutkan pengerjaan proyek, silakan ikuti panduan instalasi berikut:

### 1. Kloning Repositori & Pasang Dependensi
```bash
git clone <url-repositori-github-anda>
cd smart-collab
npm install
