# Electrical Design & Audit Suite (v8, Firebase)

Aplikasi web satu halaman untuk:
- rekabentuk dan audit pemasangan elektrik LV (JKR PT Ed.4, L‑S1, L‑S2, SS LV 2026);
- log masuk dengan Firebase Auth;
- simpanan projek dengan Firestore.

Aplikasi ini dihoskan secara percuma di Cloudflare Pages (repo GitHub private), dan Firebase menggunakan pelan Spark (RM0).

## Kandungan repositori
| Fail | Fungsi |
|---|---|
| `index.html` | Aplikasi penuh |
| `firebase-config.js` | Konfigurasi projek Firebase anda. Ini satu-satunya fail yang perlu diedit. |
| `firestore.rules` | Peraturan keselamatan. Salin ke Firebase Console. |

## Langkah 1: Cipta projek Firebase (±10 minit)
1. Buka https://console.firebase.google.com → **Add project**. Analytics tidak perlu.
2. Daftar aplikasi web:
   - Pergi ke **Project settings → General → Your apps → ikon Web `</>`**.
   - Berikan nama aplikasi, contohnya `edesign`, kemudian klik **Register**.
   - Salin objek `firebaseConfig` ke dalam `firebase-config.js`.
3. Aktifkan log masuk:
   - Pergi ke **Build → Authentication → Get started → Sign-in method**.
   - Aktifkan **Email/Password**.
   - Aktifkan **Google** jika mahu. Anda perlu memilih e-mel sokongan.
4. Cipta pangkalan data:
   - Pergi ke **Build → Firestore Database → Create database**.
   - Pilih lokasi `asia-southeast1` (Singapura) dan mula dalam **production mode**.
5. Pasang Security Rules:
   - Pergi ke **Firestore → Rules**.
   - Tampal kandungan `firestore.rules`, kemudian klik **Publish**.
6. Benarkan domain laman:
   - Pergi ke **Authentication → Settings → Authorized domains → Add domain**.
   - Masukkan domain Cloudflare Pages anda (lihat Langkah 2).

## Langkah 2: Terbitan (Cloudflare Pages, sedia ada)
Repositori `Uncle-Aben/jkr-kkm-edesign` sudah disambungkan ke Cloudflare Pages.
- Setiap *push* ke `main` akan diterbitkan secara automatik ke laman utama.
- Cabang lain, contohnya `v8-firebase`, mendapat URL **preview** sendiri, iaitu `https://v8-firebase.<projek>.pages.dev`. URL ini boleh digunakan untuk ujian sebelum digabung ke `main`.
- Repositori boleh kekal **private**. Cloudflare Pages percuma dan tidak memerlukan repositori public.

Selepas itu, tambah **semua domain** Cloudflare (`<projek>.pages.dev` dan domain tersuai jika ada) di Firebase → Authentication → Settings → Authorized domains. Domain preview juga perlu ditambah jika mahu menguji log masuk di URL preview.

## Langkah 3: Keselamatan tambahan (disyorkan)
- **Sekat API key mengikut domain:**
  - Pergi ke Google Cloud Console → APIs & Services → Credentials → *Browser key*.
  - Tetapkan Application restrictions = **Websites**.
  - Tambah `https://<projek>.pages.dev/*`, `https://*.<projek>.pages.dev/*` dan domain tersuai anda.
- **Firebase App Check (reCAPTCHA v3):** menghalang skrip luar menggunakan projek anda. Ia percuma.
- **Budget alert:** tidak perlu bagi pelan Spark kerana pelan ini tidak boleh dicaj. Pelan Spark berhenti apabila had dicapai.

## Struktur data Firestore
```
users/{uid}/projects/{autoId}   ← arkib projek (cipta/baca/padam; tiada kemas kini)
users/{uid}/drafts/current      ← draf auto-simpan, disegerakkan antara peranti
```
Setiap pengguna hanya boleh membaca dan menulis di bawah `users/{uid}` miliknya. Penulisan memerlukan e-mel yang telah disahkan.

## Had pelan Spark (percuma)
| Perkara | Had | Anggaran penggunaan |
|---|---|---|
| Auth e-mel/kata laluan | Tanpa had praktikal | — |
| Firestore: simpanan | 1 GiB | ±50 KB setiap projek, iaitu ±20,000 projek |
| Firestore: baca/tulis | 50k baca, 20k tulis sehari | Draf ditulis paling kerap sekali setiap 4 saat, dan hanya apabila ada perubahan |
| Cloud Storage | **Tidak termasuk** dalam Spark untuk projek baharu | Fail .xlsx tidak dimuat naik; aplikasi menjana semula Excel daripada rekod (butang "📥 Jana .xlsx") |

## Perubahan berbanding v7 (Supabase)
- Supabase diganti dengan Firebase Auth + Firestore.
- Ciri baharu:
  - pengesahan e-mel wajib;
  - "Lupa kata laluan";
  - Google Sign‑In (popup; redirect jika popup disekat).
- Senarai projek dikemas kini secara masa nyata (`onSnapshot`).
- Draf disegerakkan antara peranti. Jika draf lebih baharu datang dari peranti lain, banner akan muncul supaya anda boleh memilih untuk memuatnya.
- Mod luar talian (cache Firestore). Perubahan dihantar semula apabila talian pulih.
- Projek lama dalam Supabase **tidak** dipindahkan secara automatik. Buka setiap projek dalam v7, eksport Excel, kemudian import dalam v8.
