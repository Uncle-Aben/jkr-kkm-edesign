# Electrical Design & Audit Suite: v7 Fasa 1 (dari v6)

Tarikh: 2 Disember 2026

## TINDAKAN WAJIB SELEPAS NAIK TARAF
1. Jalankan semula **skrip SQL** (Tab 8) di Supabase. Skrip itu akan:
   - menjadikan bucket `jkr-project-files` **persendirian**;
   - menambah `WITH CHECK` pada polisi UPDATE.
2. Rekod lama yang menyimpan URL awam masih boleh dibuka dan dipadam. Fail kini dibuka melalui pautan bertandatangan yang sah selama 5 minit.

## A. Pepijat kritikal yang dibaiki
| # | Masalah v6 | Pembaikan v7 |
|---|---|---|
| 1 | Draf dipadam setiap kali log masuk/keluar (`applyCleanState` memadam storan sebelum draf dipulihkan) | Draf hanya dipadam melalui butang "Padam Draf" atau "Projek Baharu" |
| 2 | Init log masuk berganda (`getSession` + `onAuthStateChange`) | Ditambah pengawal `authInitializedFor` |
| 3 | Imbangan fasa palsu: MD dibahagi 3, jadi sentiasa ~0% | Fasa dikira daripada pelan litar sebenar (R‑Y‑B berurutan); had 15% (SS C.9) |
| 4 | SVG, DXF dan imbangan fasa menggunakan tiga logik litar berbeza | Satu fungsi `buildCircuitPlan()` digunakan oleh ketiga-tiganya |
| 5 | 3 SSO bagi setiap litar 20A | Maksimum 2 SSO (PT C5/6); lampu ≤ 8 titik / ≤ 1000W |
| 6 | Laporan PDF/Excel: kipas guna DF 1.0 dan isolator guna 0.6 tetap (berbeza daripada pengiraan) | Satu fungsi `buildLoadListItems()`; Excel Sheet 2 kini memasukkan ruang, bukan mekanikal sahaja |
| 7 | Zon pantai 1–5 km / < 1 km | < 3 km / 3–5 km (L‑S1 Klausa 17.0); nilai lama dipetakan secara automatik |
| 8 | Senarai semak lalai ditanda "PATUH"; KPI "8/8" dikod keras | Semua item bermula tidak ditanda; KPI dikira |
| 9 | `getLs1SwitchboardSpec(..., true/false)` (argumen salah jenis) | Dibetulkan |
| 10 | Nisbah cap bank pelik, contohnya 1:1:2:2:1:0.5 | Semua step ialah gandaan Step 1 dalam susunan menaik, contohnya 1:1:2:2:2. Pengawal 6/12 step (L‑S2 Klausa 6.1.4) |
| 11 | Laporan PDF ralat selepas formula suhu dibuang | Dibetulkan; kaedah PT dipaparkan |

## B. Keselamatan
- Fungsi `esc()` digunakan pada semua teks pengguna dalam jadual, SLD SVG, laporan PDF dan log awan. Telah diuji: `<img onerror>` / `<svg onload>` tidak dilaksanakan.
- Pemulihan draf, rekod awan dan baris META Excel melalui **senarai putih medan** (`applyFormValues`). Data dibersihkan dan dihadkan saiznya (`sanitizeAppState`, `sanitizeMech`, `sanitizeDbList`, `normalizeRooms`).
- Storan persendirian:
  - laluan fail disimpan, bukan URL awam;
  - fail dibuka melalui `createSignedUrl` dengan semakan folder pemilik.
- SheetJS dinaik taraf **0.18.5 → 0.20.3** (CDN rasmi; CVE‑2023‑30533, CVE‑2024‑22363).
- Versi Supabase dikunci pada 2.45.4.
- JWT legasi (`DEFAULT_SB_LEGACY_ANON`) dibuang.
- Pengesahan `confirm()` ditambah sebelum memadam ruang, beban mekanikal atau baris DB.
- **Belum dibuat:** hash SRI (tidak dapat dijana tanpa rangkaian). Tailwind CDN masih digunakan; disyorkan dibina sebagai CSS statik dalam fasa 2.

## C. Pematuhan (tanpa keputusan pakar)
| Perkara | v7 | Rujukan |
|---|---|---|
| Kaedah VD | Vd × L × In / 1000 (formula Ct "400+t" dibuang) | PT C7/6 |
| Faktor pembetulan | Input Ca/Cg/Ci; It·C ≥ In ≥ Ib | PT C7/2–C7/4 |
| Elaun litar akhir | Default 0; hanya untuk lampu luar | PT Rajah 7.2 |
| Kabel ≤ 50mm² | PVC, Iz Jadual 4D1A Kaedah B | RoT B.7; PT C7/9 |
| Incomer DB | Ikut TCL | PT C5/2 |
| RCCB | Kadar ≥ incomer DB (bukan 60A tetap); amaran jika > 14 SSO / RCCB 30mA | RoT B.3 |
| Busbar | Minimum 6×25mm | SS A.8 |
| DPM | Sentiasa di MSB | SS A.5 |
| Earth bar | Ikut arus kerosakan | L‑S1 Jadual 14A |
| SPD | Class I+II; Up ≤ 2kV; N‑E ≥ 50kA; Imax ≥ 65kA; fius HRC | L‑S1 Klausa 7.0, Klausa 7.4 |
| PSCC | Pilihan jenis transformer: minyak 4.75%, cast resin 4%/6%; Icu ≥ 50kA | SS A.13 |
| DF lalai | Essential 0.8 / Non‑Ess 0.9; soket 0.4 | PT App.2 |
| PDA | Istilah "staf × 150W" dibuang; genset 50% (hospital) / 30% (lain) | RoT A.1, A.3 |
| Solar | Label: WP KL, > 1000 m² | SS K.32 |
| Relay "> 30m" | Dibuang (tiada sumber) | PT C6/4 |
| "Earthing ≤ 1.0 Ω" | Diganti dengan "TO JKR L‑S1 SECTION 14" | L‑S1 Klausa 14 |
| Petikan rujukan | Dilabel "Ringkasan" dengan klausa dan muka surat yang betul | — |

## D. Nilai cadangan awal (menunggu keputusan pakar, Bahagian A)
Semua nilai ini disimpan dalam satu jadual `STD_PARAMS`, dipaparkan di Tab 7, dan bertanda "Menunggu pakar":
- A1: incomer MSB = MD + 30%
- A2: VD ≤ 3.5% bagi setiap kabel dan ≤ 4% keseluruhan
- A3: IDMT ≥ 160A
- A4: ACB ≥ 1000A (kedua-dua laluan)
- A9: APFC maksimum 12 step
- A10: genset ditambah 30%
- A12: LPD 12/10 W/m²

Untuk fasa 2, hanya nilai dalam `STD_PARAMS` yang perlu ditukar.

## E. Ujian (Chrome headless)
- Sintaks JS lulus. Tiada ralat halaman.
- Senario lalai dan senario besar dijalankan dan dibandingkan dengan v6.
- Ujian XSS, senarai putih, pemetaan pantai lama, draf selepas log masuk dan eksport Excel lulus.
- **Belum diuji:** Supabase sebenar (log masuk, muat naik, signed URL) dan paparan Tailwind. CDN disekat dalam persekitaran ujian, jadi kedua-duanya perlu diuji di pelayar anda.

## F. Perubahan angka yang dijangka berbanding v6
- **MD sedikit lebih rendah** kerana DF soket 0.4 (dahulu 0.5). Draf/projek lama mengekalkan DF yang telah disimpan.
- **VD lebih tinggi** kerana menggunakan In, bukan Ib (kaedah PT). Contoh lalai: 0.60% → 1.39%.
- **Imbangan fasa kini bukan sifar**, contohnya 7.96% dalam senario lalai.
