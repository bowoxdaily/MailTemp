# Supabase Setup Guide untuk MailTemp Admin Dashboard

## Langkah-langkah Setup

### 1. Buat Project di Supabase

1. Kunjungi [Supabase Dashboard](https://app.supabase.com/)
2. Klik "New Project"
3. Isi detail project:
   - Name: `mailtemp-admin`
   - Database Password: (simpan password ini dengan aman)
   - Region: Pilih yang terdekat dengan lokasi Anda
4. Tunggu hingga project selesai dibuat

### 2. Dapatkan API Credentials

1. Di Supabase Dashboard, buka project Anda
2. Klik "Settings" di sidebar
3. Pilih "API"
4. Copy:
   - **Project URL** (di bagian Configuration)
   - **anon public** key (di bagian Project API keys)

### 3. Setup Environment Variables

1. Buka file `.env.local` di root project
2. Replace placeholder dengan credentials Anda:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Jalankan SQL Setup

1. Di Supabase Dashboard, klik "SQL Editor" di sidebar
2. Klik "New Query"
3. Copy semua isi file `supabase/setup.sql` ke SQL Editor
4. Klik "RUN" untuk menjalankan query

SQL ini akan membuat:
- Tabel `profiles` untuk menyimpan data user dan role
- Row Level Security (RLS) policies
- Triggers untuk auto-create profile saat user register
- Fungsi helper

### 5. Buat Admin User Pertama

Ada 2 cara untuk membuat admin user:

#### Cara 1: Via Authentication UI (Recommended untuk development)
1. Di Supabase Dashboard, klik "Authentication" → "Users"
2. Klik "Add user" → "Create new user"
3. Isi email dan password
4. Klik "Create user"
5. Copy User ID yang baru dibuat
6. Buka "SQL Editor" dan jalankan query:
```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = 'paste-user-id-here';
```

#### Cara 2: Via Sign Up di Aplikasi
1. Daftarkan user baru melalui aplikasi (jika ada fitur register)
2. Dapatkan User ID dari tabel `auth.users` di Supabase
3. Update role menjadi admin dengan query di atas

### 6. Setup Email Authentication (Optional)

Jika ingin mengaktifkan Email Confirmation:

1. Di Supabase Dashboard → "Authentication" → "Email"
2. Aktifkan "Enable email confirmations"
3. Customize email template jika diperlukan

### 7. Test Login

1. Jalankan aplikasi Next.js:
```bash
npm run dev
```

2. Buka `http://localhost:3000/login`
3. Login dengan email dan password admin yang sudah dibuat
4. Jika berhasil, Anda akan diarahkan ke dashboard

## Troubleshooting

### Error: "Invalid API credentials"
- Pastikan environment variables sudah benar
- Restart development server setelah mengubah `.env.local`

### Error: "Access denied. Admin privileges required"
- Pastikan user sudah di-set sebagai admin di tabel profiles
- Cek dengan query:
  ```sql
  SELECT * FROM public.profiles WHERE email = 'your-email@example.com';
  ```

### Error: "Profile not found"
- Trigger auto-create profile mungkin belum berjalan
- Buat profile manual:
  ```sql
  INSERT INTO public.profiles (id, email, role)
  VALUES ('user-id-here', 'email@example.com', 'admin');
  ```

## Database Schema

### Tabel: profiles

| Kolom | Tipe | Deskripsi |
|-------|------|-----------|
| id | UUID | Primary key, referensi ke auth.users |
| email | TEXT | Email user |
| role | TEXT | Role user ('user' atau 'admin') |
| created_at | TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | Waktu terakhir diupdate |

## Security

- Dashboard hanya bisa diakses oleh user dengan role 'admin'
- Middleware akan redirect user non-admin ke login page
- Row Level Security (RLS) diaktifkan untuk melindungi data
- Session management menggunakan secure cookies

## Next Steps

Setelah setup selesai, Anda bisa:
1. Tambah fitur manage users di dashboard
2. Tambah fitur manage temporary emails
3. Implementasi role-based permissions lebih kompleks
4. Setup email templates untuk password reset
