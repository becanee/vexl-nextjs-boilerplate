export const id = {
  "language.label": "Bahasa",
  "language.id": "Bahasa Indonesia",
  "language.en": "English",
  "language.jp": "日本語",
  "language.fr": "Français",

  "common.or": "atau",
  "common.close": "Tutup",

  "auth.banner.workspace": "Boilerplate",
  "auth.email.label": "Email",
  "auth.email.placeholder": "nama@domain.com",
  "auth.password.label": "Kata sandi",
  "auth.password.show": "Tampilkan kata sandi",
  "auth.password.hide": "Sembunyikan kata sandi",

  "login.metadata.title": "Masuk",
  "login.metadata.description": "Masuk ke akun VEXL.",
  "login.formLabel": "Form masuk",
  "login.title": "Masuk",
  "login.subtitle": "Gunakan email dan kata sandi akun VEXL-mu.",
  "login.password.placeholder": "Masukkan kata sandi",
  "login.forgot": "Lupa kata sandi?",
  "login.forgot.title": "Atur ulang kata sandi",
  "login.forgot.description":
    "Pemulihan mandiri lewat email belum tersedia di tahap ini. Hubungi pengelola akun untuk mengatur ulang kata sandi, atau masuk dulu dengan akun Google bila terdaftar.",
  "login.hint":
    "Belum punya akun? Buat akun dulu lewat halaman daftar, lalu masuk di sini.",
  "login.submit": "Masuk ke akun",
  "login.submitBusy": "Memeriksa data...",
  "login.noAccount": "Belum punya akun?",
  "login.noAccountLink": "Buat akun",
  "login.banner.heading": "Masuk",
  "login.banner.description":
    "Dibangun dengan NextJs + Shadcn/UI + Tailwind + Drizzle ORM + Postgres + Google OAuth",
  "login.banner.footer": "© 2027 Vexl",

  "register.metadata.title": "Daftar",
  "register.metadata.description": "Buat akun VEXL.",
  "register.formLabel": "Form daftar",
  "register.title": "Buat akun",
  "register.subtitle": "Daftar dengan email dan kata sandi, atau pakai akun Google.",
  "register.password.placeholder": "Minimal {min} karakter",
  "register.confirm.label": "Konfirmasi kata sandi",
  "register.confirm.placeholder": "Ulangi kata sandi",
  "register.hint":
    "Pengguna pertama yang mendaftar di database ini menjadi Superadmin.",
  "register.submit": "Buat akun",
  "register.submitBusy": "Membuat akun...",
  "register.hasAccount": "Sudah punya akun?",
  "register.hasAccountLink": "Masuk di sini",
  "register.banner.heading": "Daftar",
  "register.banner.description":
    "Dibangun dengan NextJs + Shadcn/UI + Tailwind + Drizzle ORM + Postgres + Google OAuth.",
  "register.banner.footer": "© 2027 Vexl",

  "validation.email.required": "Email wajib diisi.",
  "validation.email.invalid":
    "Format email belum benar. Contoh: nama@domain.com",
  "validation.password.required": "Kata sandi wajib diisi.",
  "validation.password.min": "Kata sandi minimal {min} karakter.",
  "validation.confirm.required": "Konfirmasi kata sandi wajib diisi.",
  "validation.confirm.mismatch": "Konfirmasi kata sandi tidak sama.",

  "error.login.failed":
    "Gagal masuk. Periksa email dan kata sandi lalu coba lagi.",
  "error.register.failed": "Gagal membuat akun. Coba lagi sebentar.",
  "error.google.loginFailed":
    "Login Google gagal. Coba lagi atau pakai email dan kata sandi.",
  "error.google.registerFailed":
    "Daftar dengan Google gagal. Coba lagi atau pakai email dan kata sandi.",
  "error.google.popupClosedLogin":
    "Popup Google ditutup atau gagal. Coba lagi bila masih ingin masuk dengan Google.",
  "error.google.popupClosedRegister":
    "Popup Google ditutup atau gagal. Coba lagi bila masih ingin daftar dengan Google.",
  "error.network": "Server tidak dapat dihubungi. Periksa koneksi lalu coba lagi.",
  "error.logout.failed": "Keluar gagal. Coba lagi sebentar.",
  "error.google.notConfigured": "Google belum dikonfigurasi",
  "error.google.configHint":
    "Isi GOOGLE_CLIENT_ID dan NEXT_PUBLIC_GOOGLE_CLIENT_ID di .env.local untuk mengaktifkan.",

  "dash.metadata.title": "Dashboard",
  "dash.metadata.description": "Ruang kerja VEXL.",
  "dash.signedIn": "Sudah masuk",
  "dash.greeting": "Hallo, {name}",
  "dash.fallbackName": "pengguna VEXL",
  "dash.account.title": "Detail akun",
  "dash.account.email": "Email",
  "dash.account.role": "Peran",
  "dash.account.created": "Terdaftar",
  "dash.account.google": "Google terhubung",
  "dash.yes": "Ya",
  "dash.no": "Belum",
  "dash.note":
    "Halaman ini hanya menampilkan data sesi yang sedang aktif. Dashboard penuh belum dibangun.",
  "dash.logout": "Keluar",
  "dash.loggingOut": "Mengeluarkan...",
  "api.invalid_origin": "Permintaan lintas situs ditolak.",
  "api.invalid_body": "Body permintaan bukan JSON yang valid.",
  "api.invalid_input": "Email dan kata sandi wajib berupa teks.",
  "api.invalid_email": "Format email belum benar.",
  "api.invalid_password": "Kata sandi minimal {min} karakter.",
  "api.password_required": "Kata sandi wajib diisi.",
  "api.account_not_found": "Akun tidak ditemukan. Daftar dulu lewat halaman daftar.",
  "api.account_inactive": "Akun ini sedang dinonaktifkan. Hubungi pengelola akun.",
  "api.invalid_credentials": "Email atau kata sandi tidak cocok. Periksa kembali keduanya.",
  "api.email_exists": "Email ini sudah terdaftar. Masuk lewat halaman masuk.",
  "api.invalid_google_token": "Token Google tidak valid atau sudah kedaluwarsa. Coba masuk lagi.",
  "api.google_email_unverified": "Akun Google ini belum punya email terverifikasi. Gunakan akun Google lain.",
  "api.google_not_configured": "Login Google belum dikonfigurasi di server.",
  "api.database_unavailable": "Layanan database tidak tersedia. Coba lagi nanti.",
  "api.internal_error": "Terjadi kesalahan di server. Coba lagi.",
  "api.unauthenticated": "Sesi tidak valid atau sudah berakhir. Silakan masuk lagi.",
  "api.invalid_credential": "Credential Google wajib dikirim.",
} as const

export type Messages = Record<keyof typeof id, string>
