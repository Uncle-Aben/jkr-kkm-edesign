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

## G. Semakan silang rujukan (3 pusingan, 2 Dis 2026)
Pusingan 1 mengekstrak semua rujukan dalam `index.html`. Pusingan 2 menyemak setiap rujukan dengan teks dokumen SKE_RUJUKAN. Pusingan 3 menjalankan semakan automatik: 53 klausa disemak pada halaman PDF masing-masing, dan semuanya sepadan. Dalam aplikasi, "ms" bermaksud nombor halaman PDF.

| Perkara | Sebelum | Selepas (sumber) |
|---|---|---|
| EIS di tangga bomba | Rules of Thumb B.5 (B.5 sebenarnya ialah had 80 m dari DB ke beban) | SS LV 2026 K.2 (ms 21) |
| Titik lampu ≤ 10 / ≤ 1000 W | PT C5/4 (ms 78) | PT C5/3 Klausa 5.3(1) (ms 77) |
| Step 1 kapasitor ≤ 5% | PT C8/13 item 4 | PT C8/13 item 5 (ms 123) |
| Rajah 7.2 (lampu luar 0.5%) | C7/5 | C7/6 (ms 104) |
| Faktor pembetulan Ca/Cg/Ci | C7/2–C7/4 | C7/3–C7/4 (ms 101–102) |
| Jadual 7A SPD | L-S1 Klausa 7.0 | L-S1 Klausa 7.8 (ms 31); fius pada Klausa 7.4 (ms 30) |
| Elektrod bumi | L-S1 14.14 (ms 90) | L-S1 14.14 (ms 91); Jadual 14A pada 14.11 (ms 90) |
| Solar PV K.32 | ms 26 | ms 24 |
| RoT B.7 | ms 2 | ms 3 |
| RoT B.3 (≤ 14 soket / RCCB 30mA) | Dikenakan secara umum | Dilabel sebagai panduan makmal komputer (B.3(ii)) |
| LPD D&B | FEERE 3(ii) sahaja | FEERE 3(ii) (ms 60) dan Appendix EERE 4.1 (ms 178) |
| Incomer MSB +30% | RoT B.6, PT C5/2 | Ditambah KKM EDP Jadual 9-1 (ms 95) |
| Label butang rujukan | "L-S3", "D&B NS 5.1.2.5" (ialah Power Points), "L-S1 (Starter)" | PT C7/5–C7/6 & SS K.1; RoT B.7 & PT C7/9; "Amalan rekabentuk (Starter)" |
| Rujukan kabel submain | "JKR Standard Spec. L-S (Table 4E1A)", "ST Guidelines" | RoT B.7 + BS 7671 Jadual 4D1A (PVC ≤ 50mm²), 4E1A (XLPE), 4E4A (berperisai) |
| Form 2b/4b | MS IEC 61439-2 sahaja | Ditambah L-S1 2.3.1.6 / 2.3.1.8 (ms 9) |

**Perubahan nilai (ikut dokumen):**
- **DF isolator / soket 15A:** 0.6 → **1.0**, ikut PT Ed.4 Appendix 2, ruang Kesihatan (ms 88). Akibatnya MD naik sedikit. Contoh lalai: 28.01 → 28.61 kW.
- **Busbar 1250A:** 2×(6×60) mm → **2×(10×50) mm**. Saiz lama hanya 720 mm² (1080 A) pada 1.5 A/mm², sedangkan L-S1 2.4.2 (ms 11) menetapkan ketumpatan arus ≤ 1.5 A/mm².

**Diperjelas, nilai tidak diubah:** IDMT. SS B.9 menetapkan ambang ≥ 160A, manakala D&B 5.1.2.1.13 meminta IDMT bagi semua incomer MSB. Ini kekal sebagai item pakar A3.

## H. Kaedah susut voltan, faktor pembetulan & bekalan TNB (2 Dis 2026)

**Susut voltan**
- Tiga kaedah susut voltan boleh dipilih:
  - **Schedule D11** (lalai): Ib, suhu konduktor & pf; sama seperti borang D11 JKR.
  - **ST**: Garis Panduan ST, Lampiran VII (mV/A/m × Ib × L).
  - **PT Ed.4 C7/6**: mV/A/m × In × L.
- Ketiga-tiga keputusan dipaparkan; kaedah yang dipilih menentukan lulus/gagal (item pakar A2).

**Faktor pembetulan Ca / Cg / Ci**
- Kini dipilih dengan senarai:
  - **Ca**: suhu udara sekeliling 30–50°C (BS 7671 Jadual 4B1; PVC 70°C / XLPE 90°C);
  - **Cg**: bilangan litar berkumpul (Jadual 4C1);
  - **Ci**: penebat haba (Jadual 52.2).
- Penerangan ringkas ditambah dalam aplikasi.

**Jenis kabel ikut kaedah pemasangan** (ST Jadual 8.6)
- **Konduit/trunking**: PVC teras tunggal.
- **Tray/diklip**: PVC/PVC atau XLPE/PVC dwi-tebat.
- **Bawah tanah/duct**: XLPE/SWA/PVC berperisai.
- Pilihan berasingan untuk kabel masuk dan kabel submain.

**Bekalan TNB**
- Medan baharu: "Had Bekalan Diluluskan TNB (A)".
- Semakan baharu: MD berbanding bekalan TNB, termasuk kes incomer lebih besar daripada bekalan (contoh 1600A berbanding 1200A).

**Pembetulan pepijat dan nilai**
- Lencana "BEKALAN MENCUKUPI ✓" kini dikemas kini mengikut keputusan sebenar. Sebelum ini ia teks tetap.
- Warna status cap bank dan genset kini ikut lulus/gagal.
- CPC bagi kabel 150 mm² dibetulkan: 70 → 95 mm² (ST Jadual 8.3: S/2 = 75 mm²).

## I. Penambahbaikan tanpa menunggu penilai pakar (Dis 2026)

**CPC submain — Jadual 8.3 + formula adiabatik** (ST Garis Panduan 8.4, ms 29)
- Jadual 8.3 kekal sebagai nilai lalai.
- Semakan adiabatik S = √(I²t)/k dipaparkan bagi setiap feeder di Tab 5.3 dan dalam laporan.
- I = arus kerosakan fasa-bumi di hujung kabel (Ze daripada PSCC 5.2 + R1+R2 kuprum × 1.20).
- t boleh dipilih (lalai 0.1 s); jika I < 10 × In, t = 5 s digunakan.
- k boleh dipilih: 143 / 176 / 115 (MS IEC 60364-5-54 Lampiran A).
- Kabel berperisai (bawah tanah) dan kabel selari ≥ 630A ditanda "semak katalog perisai".

**Icu ikut kedudukan papan** (L-S1 ms 18)
- Papan disambung ke transformer: min. 50 kA.
- Papan berikutnya (skop tapping): min. 25 kA.
- Kedua-duanya tidak kurang daripada PSCC.

**Kadar piawai tambahan**
- Incomer 125A dan 150A.
- Genset 125 kVA.

**Cap bank**
- Had Step 1 (≤ 5%, PT C8/13) dirujuk kepada incomer papan yang menempatkan cap bank.
- Syarat wajib (> 200A) dirujuk kepada incomer titik bekalan.
- Modul Step 1 dipilih supaya jumlah step sama dengan saiz bank. Contoh: 75 kVAR = 5+5+10+10+10+15+20.

**Beban lain di DB**
- Jenis beban baharu: Motor / A/C / Pemanas Air / Lain-lain.
- Butang pratetap "+ Titik A/C" dan "+ Pemanas Air".
- Pemanas air ditanda "RCD ≤10mA + MCB 20/32A, suis DK" (PPE 1994 Per. 36; ST GP 9.1(h), ms 34).
- Jenis beban turut dieksport/diimport melalui Excel (lajur ke-7 baris MECH).

**DF soket semua ruang**
- Pilihan sekali klik: 0.4 (PT Ed.4) atau 0.6 (amalan reka bentuk).
- Nilai setiap ruang masih boleh diubah.

**RCCB 30mA**
- Jika > 14 SSO, aplikasi mencadangkan bilangan RCCB 2P (min. 3, satu bagi setiap fasa).

**Senarai semak**
- Item a9 (pemanas air / A/C) dan a10 (CPC adiabatik) ditambah.

## J. Rujukan dihadkan kepada folder Drive "Rujukan" sahaja (2 Dis 2026)

Dokumen yang dibenarkan:
- PT Ed.4 (2011)
- Hospital Planning Norms & Guidelines (KKM 2023)
- Spesifikasi L-S (L-S1, L-S2, L-S10, L-S17, L-S27, L-S29, L-S38, L-S39)
- BS 7671:2018 Jadual 4D1A/B, 4E1A/B, 4E4A/B

Rujukan berikut dibuang:
- Senarai Semak LV 2026
- Rules of Thumb
- D&B 2025
- KKM EDP
- Garis Panduan ST
- PPE 1994
- MS 1525
- CIBSE, HTM, UBBL

**Kabel**
- Jadual kabel diganti dengan nilai sebenar BS 7671 dalam folder:
  - Jadual 4D1A/4D1B: PVC dalam konduit.
  - Jadual 4E4A/4E4B: XLPE/SWA atas tray (Kaedah E) atau dalam duct (Kaedah D1).
- Nilai lama yang salah dibetulkan, contohnya 70mm² 268A untuk konduit dan 240mm² 607A untuk duct.
- Saiz kabel kini dikira ikut PT Bab 7:
  - pilih saiz terkecil dengan It·Ca·Cg·Ci ≥ In (Iz > In > Ib);
  - naikkan saiz jika jumlah VD melebihi 4%;
  - jadual padanan RoT B.7 tidak digunakan lagi.
- VD hanya ikut kaedah PT C7/6: Vd × L × In / 1000. Kaedah D11 dan ST dibuang. Nilai berdasarkan Ib dipaparkan sebagai maklumat sahaja.
- Had VD:
  - jumlah ≤ 4% (PT C7/5);
  - agihan panduan 2.5% (MSB/sumber → SSB) dan 1.5% (SSB → DB), ikut Rajah 7.1 dan contoh rasmi Hospital Besut;
  - had 3.5% sekabel (Senarai Semak) dibuang.
- Ci ikut PT 7.2(c): 0.75 atau 0.5. Ca dan Cg ditanda andaian kerana Jadual 4B1/4C1 belum ada dalam folder.
- CPC ikut L-S1 Klausa 14.5/14.9, Jadual 54.3. Semakan adiabatik dibuang kerana nilai k tiada dalam folder.

**Papan suis**
- ELR + ZCT bagi 20–250A; OC/EF (IDMT) bagi > 250A (PT C6/4). Ambang lama 160A dibuang.
- Busbar dikira dengan ketumpatan ≤ 1.5 A/mm² (L-S1 2.4.2). Syarat "minimum 6×25" (Senarai Semak) dibuang.
- Impedans transformer ikut saiz:
  - jenis minyak: 4.75%, 5.5% atau 6% (L-S10 5.4);
  - jenis kering: 4% atau 6% (L-S17 Jadual 2).
- Genset = beban + 20% (PT C9/3), sebelum ini +30% (D&B).

**Beban (PT Bab 5 Appendix 1)**
- Soket 13A: 250W.
- Soket 15A: 500W (sebelum ini 1.5 kW).
- Kipas ekzos: 40W (sebelum ini 61W).
- Kipas siling: 80W.
- A/C 2hp: 1492W.
- Pemanas air: 3kW, dengan MCB 32A dan RCBO 10mA (PT C5/9–C5/10).
- DF mekanikal: 1.0 (PT C5/9).

**Lux (Norms KKM Jadual 30)**
- ICU: 500.
- Klinik/pejabat dan M&E: 300.
- Tandas/stor: 150.

**RCCB**
- 30mA hanya menampung ±10 komputer; lebih daripada itu guna 100mA (PT C5/7). Peraturan "14 soket" (RoT) dibuang.

**Andaian aplikasi (tiada sumber dalam folder, ditanda dengan jelas)**
- W/m² dan nisbah genset awal (Tab 1).
- Ambang ACB 1000A.
- Had fasa 15%.
- LPD D&B 10 W/m².
- Had kW starter motor.
- Faktor 0.93 cap bank.
- Solar 0.20 kWp/m² dan syarat 30%.
- Had tapping 85%/90%.
- Ketumpatan soket/m².
- Bilangan ELV.
- EIS.

## K. Skop: in-house konvensional sahaja (2 Dis 2026)

- Tab 1.2 "Anggaran PDA" (W/m², nisbah genset awal; asalnya Rules of Thumb) dibuang. Beban kini hanya dikira ikut ruang dalam Tab 2–3.
- Tab 1.2 kini menerangkan skop aplikasi dan panduan bekalan masuk TNB (PT C2/1).
- Laluan "Design & Build (D&B 2025)" dan had LPD 10 W/m² dibuang. Laluan kontrak kini "In-house Konvensional (PT Ed.4)" sahaja.
- Tab 5.0 (tapping): had semakan kini input yang boleh ditetapkan jurutera, dan disimpan bersama projek:
  - guna MSB maksimum (lalai 85%);
  - guna genset maksimum (lalai 85%);
  - cap bank sedia ada minimum (lalai 90% keperluan).

## L. Had tapping ikut PT Ed.4 & paparan kapasiti (2 Dis 2026)

**Had lalai baharu (masih boleh diubah):**
- MSB sedia ada: beban ≤ 77% incomer, iaitu 100 ÷ 130 (PT C5/2 D.1(b)(i): MD + 30%, ms 76). Sebelum ini 85%.
- Genset sedia ada: beban ≤ 83% kadar, iaitu 100 ÷ 120 (PT C9/3: beban + 20%, ms 127). Sebelum ini 85%.
- Cap bank sedia ada: kekal input jurutera (lalai 90%), kerana tiada nilai dalam PT.

**Paparan Tab 5.0:**
- Bar kapasiti bagi MSB dan genset: beban lama (kelabu), beban baharu (biru, atau merah jika melebihi), dan garis putus-putus pada had.
- Mesej mudah: "Masih boleh tambah ±X kW (≈ Y A)" atau "Melebihi had sebanyak X kW".

**Tab 7:** dua parameter baharu (tapMsbMaxPct, tapGensetMaxPct) dengan sumber PT.

## M. Bar "Keputusan Projek" (2 Dis 2026)

**Bar baharu di bawah kad KPI, kelihatan pada semua tab:**
- Setiap semakan dipaparkan sebagai butang: hijau ✓ lulus, merah ✗ perlu tindakan. Klik butang untuk terus ke tab berkenaan.
- Item yang perlu tindakan disusun paling atas.
- Tajuk bar menyatakan bilangan item yang perlu tindakan.

**Semakan yang dipaparkan:**
- LPD dan lampu pendarfluor.
- Imbangan fasa.
- Kabel masuk (Iz) dan VD.
- Submain (bilangan yang gagal).
- Cap bank (hanya bila wajib, iaitu > 200A).
- Bekalan TNB.
- MSB, genset dan cap bank sedia ada (skop tapping).
- Senarai semak Tab 7.

**Label dikemas kini:**
- "1. Profil & Anggaran PDA" → "1. Profil Projek".
- Pil mod: "In-house Konvensional (PT Ed.4)".
- KPI genset: "+20%".

## N. Voltage drop ikut nota pakar 12 langkah (2 Dis 2026)

Sumber: folder Drive "Step Pengiraan volatge drop" (Nota_Saiz_Kabel_dan_Voltage_Drop.docx), serta BS 7671 Jadual 4B1 dan 4C1 dalam folder Table.

**Jenis kabel menentukan jadual (langkah 3–4):**

| Jenis kabel | Jadual |
|---|---|
| PVC dalam konduit | 4D1A/B Kaedah B |
| PVC/PVC dalam trunking | 4D1A/B Kaedah B |
| PVC/PVC atas tray/ladder | 4D1A/B Kaedah C |
| XLPE/PVC atas tray | 4E1A/B Kaedah C |
| XLPE/SWA/PVC 4C atas tray | 4E4A/B Kaedah E |
| XLPE/SWA/PVC 4C dalam duct | 4E4A/B Kaedah D1 |
| XLPE/SWA/PVC 4C ditanam terus | 4E4A/B Kaedah D2 |

- XLPE/PVC/AWA/PVC 1C dipaparkan tetapi dilumpuhkan, kerana Jadual 4E3A belum ada dalam folder.
- Nilai projek lama (konduit / tray / tanah) masih diterima.

**Pengiraan:**
- Langkah 5–7: Iz = It × Ca × Cg × Ci > In > Ib, dengan saiz dinaikkan satu demi satu.
- Langkah 10: VD = Vd × L × **Ib** ÷ 1000. Kiraan dengan In (kaedah PT C7/6) dipaparkan sebagai maklumat sahaja.
- Langkah 11–12: % = VD ÷ 400 × 100. Lulus jika jumlah MSB → DB ≤ 4% (PT C7/5).

**Faktor pembetulan:**
- Ca: Jadual 4B1, kini termasuk 25°C.
- Cg: Jadual 4C1, ikut susunan kabel:
  - berkumpul;
  - satu lapisan pada dinding;
  - atas tray berlubang;
  - atas ladder;
  - berjarak > 2 × diameter (tiada faktor, Nota 2).
- Bilangan litar Cg: 1–20.
- Ca dan Cg kini bersumber (sebelum ini andaian).

## O. Ujian silang dengan spreadsheet rasmi Hospital Besut & agihan VD pengguna (2 Dis 2026)

**Ujian baris 1–7 tab VOLTAGE DROP:**
- It, Vd (mV/A/m) dan VD (V) aplikasi sama tepat dengan spreadsheet apabila asas In digunakan.

**Perubahan:**
- Pilihan baharu "Arus untuk kiraan VD":
  - Ib, ikut nota pakar (lalai);
  - In, ikut PT C7/6 dan spreadsheet rasmi.
- Agihan had VD kini input di Tab 5.1:
  - MSB → SSB: 1%;
  - SSB → DB: 2.5%;
  - DB → titik akhir: 0.5%.

  Setiap peringkat mesti lulus hadnya sendiri, dan jumlah mesti ≤ 4%.
- Jika In < Ib, aplikasi kini memaparkan "naikkan kadar pemutus". Sebelum ini ia mencadangkan kabel selari yang tidak munasabah.
- Susunan Cg (cfArrangement) dan agihan VD kini disimpan bersama projek.

## P. Asas VD lalai = In; saiz submain boleh dipilih (2 Dis 2026)

- Arus lalai untuk kiraan VD kini In (kadar MCCB), ikut nota pakar langkah 10, PT C7/6 dan spreadsheet rasmi. Ib masih boleh dipilih sebagai semakan.
- Tab 5.3: setiap baris submain kini ada pilihan saiz kabel, iaitu Auto (kiraan) atau saiz reka bentuk. Saiz yang dipilih disimpan bersama projek (submainSizes).
- Ujian Wad 1 (Besut): 4C 25mm² XLPE/SWA/PVC atas tray, 90 m, In 80A.
  - VD = 1.65 × 90 × 80 ÷ 1000 = 11.88 V = 2.97%, sama dengan spreadsheet.
  - Saiz Auto (had 2.5%): 35mm², VD 2.07%.

## Q. Pemilihan jenis kabel automatik ikut laluan (2 Dis 2026)

Pengguna hanya memilih laluan kabel. Aplikasi memilih jenis kabel dan jadual, ikut nota pakar langkah 3–4:

| Laluan | Jenis kabel | Jadual |
|---|---|---|
| Dalam konduit GS/uPVC | PVC 1C | 4D1A/B Kaedah B |
| Dalam bangunan — trunking | PVC/PVC 1C | 4D1A/B Kaedah B |
| Dalam bangunan — tray/ladder | PVC/PVC 1C | 4D1A/B Kaedah C |
| Overhead / luar bangunan | XLPE/PVC 1C | 4E1A/B Kaedah C |
| Bawah tanah — duct | XLPE/SWA/PVC 4C | 4E4A/B D1 |
| Bawah tanah — ditanam terus | XLPE/SWA/PVC 4C | 4E4A/B D2 |

- Pilihan "Manual" membuka semula pilihan jenis kabel penuh.
- Bagi kabel masuk, susunan Cg (Jadual 4C1) turut diset secara automatik: tray → "atas tray berlubang"; lain-lain → "berkumpul".
- Projek lama yang tidak menyimpan laluan dibuka dalam mod Manual, supaya jenis kabel asalnya kekal.

## R. Kemas antara muka (2 Dis 2026)
- Teks dalaman dibuang daripada paparan: "nota pakar / langkah", "folder rujukan", "andaian", "spreadsheet". Penggantinya ialah "Rujukan" dan "Amalan rekabentuk".
- Tab 5.1:
  - susunan input: Laluan Kabel → Saiz → Arus VD;
  - faktor Ca·Cg·Ci kini dalam panel yang boleh dibuka, dengan jumlah faktornya dipaparkan di tajuk panel;
  - keputusan dipaparkan sebagai jadual 3 semakan (kadar arus, VD peringkat, jumlah VD) dengan ✓/✗ serta LULUS/GAGAL.
- Tab 5.3: kotak kaedah panjang dibuang; tajuk lajur dipendekkan.
- Banner mod dipendekkan kepada satu baris.
- Kad KPI "Status Pematuhan" ditukar kepada "Senarai Semak x/10 ditanda", supaya selaras dengan bar Keputusan Projek.
- Senarai semak VD dikemas kini kepada agihan 1% + 2.5% + 0.5%.
- Label butang DF serta arahan Tab 6 dibetulkan.

## S. Penambahbaikan menyeluruh sistem (2 Dis 2026)
1. **Skop & Status Sistem dipindah ke Tab 1 (1.2).** Termasuk:
   - jenis skop;
   - status kabel masuk, cap bank, genset dan papan suis;
   - had bekalan TNB;
   - panduan bekalan.

   Panel semakan kapasiti sedia ada menjadi 1.3. Ia dipaparkan apabila skop ialah tapping atau penggantian.
2. **Senarai semak separa automatik.** Item a1, a3, a4, a5, a6, a9 dan a10 disemak terus daripada pengiraan, dengan keputusan LULUS / GAGAL / T/B. Item a2 (EIS), a7 (RCCB/SPD) dan a8 (pembumian) kekal sebagai semakan manual. Jadual parameter dilipat.
3. **Satu jalur ringkasan.** Tujuh KPI dan keputusan projek digabung dalam satu kad. Hanya item yang gagal dipaparkan; item lulus disembunyikan di bawah butang "✓ n lulus".
4. **Paparan telefon.**
   - Menu sisi menjadi laci dengan butang ☰.
   - Limpahan mendatar dihapuskan: diuji 0 elemen terkeluar di 390 px pada semua tab.
5. **Nama tab dan label dalam satu bahasa.** Contohnya:
   - "Ruang, Lampu & Soket";
   - "Kabel, Susut Voltan & Cap Bank".

   Terjemahan dalam kurungan dibuang.
6. **Teks chip VD kabel masuk** kini membandingkan nilai dengan had peringkat (1%), bukan dengan 4%. Rekod arkib menggunakan "LENGKAP / n PERLU TINDAKAN".

## T. Buang rujukan projek luar (3 Dis 2026)
- Pilihan "DF soket 0.6" (amalan projek luar) dibuang. Butang kini hanya menetapkan DF soket 0.4 ikut PT Ed.4 Bab 5 Appendix 2.
