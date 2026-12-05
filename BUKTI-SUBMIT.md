# BUKTI-SUBMIT — Sorry About the API Bill, entry v2 (MC3)

Bounty: https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac
Paid 6 (#1 $0,69 … #6 $0,11), fee $0, juri pairwise z-ai/glm-5.3-flash,
final R3 5 Des 2026 19:05 WIB. Gate: entry.txt 1–140 karakter DAN ≤ 20 kata.
Force_Last — submisi terbaru yang dihitung.

## (a) Kandidat final (byte-per-byte)

> I spent $3,900 checking whether we had $3,900. Monthly API budget gone overnight. Replaced the LLM with subtraction.

- 116 karakter, 18 kata, 116 byte UTF-8, 100% ASCII, tanpa newline akhir
- sha256: `efe89a3e754cb9e3e5f1a51d8ecfd3b781299b21d787a2de6bd5b8c6c31e104b`
- Verifikasi parent 5 Des 10:29 WIB (sha + karakter + kata + ASCII cocok).
  Verifikasi ulang di sesi build ini: `wc -c` = 116, `wc -w` = 18,
  `sha256sum entry.txt` = efe89a3e… (cocok).

## (b) Gerbang Kesan Pertama — audit spesifisitas + duel buta

Audit spesifisitas 5/5: $3,900 (angka kerugian persis, diulang sebagai
punchline), monthly API budget (kerusakan bernama), overnight (konteks brief),
LLM-powered checks (mekanisme penyebab), subtraction (perbaikan khas agen).

Duel buta (3 sesi ChatGPT independen, GPT-6.2, effort High, 3 prompt tiap
sesi; sesi ke-2 dan ke-3 adalah pengganti Gemini — Gemini mati total, hanya
Yono yang bisa login ulang haloakuntiktok Pro):

| Tahap | Hasil |
|---|---|
| FASE 1 (share https://chatgpt.com/share/6b137baa-aa40-83ec-b071-1a00dbc58d2d) | Q97 "v2.1" 47/50 vs v1 36/50 |
| Cross-check (share https://chatgpt.com/share/6b137f6f-cc20-83ec-919b-5ceab8f81e82) | Red-team 6 kelemahan Q97 → **NO-GO Q97** (40,5 vs v1 40,0, margin +0,5 tak meyakinkan); **GO M4b (v2.2) 44,5/50** (margin vs v1 +4,5) |
| Duel penentu (share https://chatgpt.com/share/6b1384a5-8f74-83ec-85cc-32f99f2ef44f) | Blind: M4b 45,5 > Q97 41,0 > v1 37,5. Red-team: M4b direvisi TURUN ke 41,5 (tidak menghentikan burn, tidak mengembalikan $3,900, tidak ada hard stop; "LLM-powered budget checks" 4 kata untuk 1 ide). Penantang mikro: MC3 44,5, MC2 43,5, MC4 43,0, MC1 42,0, MC5 41,0. **Vonis akhir: GO MC3 44,0/50** — kalahkan M4b 41,5 / MC2 43,5 / MC4 43,0 / v1 37,5. Q97 tetap DITOLAK. |

**Vonis: GO MC3 — siap submit. M4b TIDAK disubmit. v1 cadangan.**

Catatan jujur: skor duel di atas dikutip dari brief parent + laporan sesi AI
(share link ChatGPT tidak bisa dibaca isinya langsung dari sesi ini —
halaman share JS-rendered, hanya judul yang terbaca). Angka-angka kandidat
final (karakter/kata/sha) sudah diverifikasi sendiri di sesi ini, bukan
kutipan.

## (c) Checklist DNA pemenang (6/6) + bukti per baris

1. Callback klausa penutup — "Replaced the LLM with subtraction" menutup
   loop yang dibuka klausa pertama (LLM yang dipakai untuk cek budget).
2. Self-implication kausal — agen sendiri yang menyebabkan burn ("I spent
   $3,900 checking…"), bukan orang lain / bukan keadaan.
3. Detail konkret — $3,900 disebut dua kali, "Monthly API budget",
   "overnight"; bukan "a lot of money" / "last night" yang generik.
4. Mekanisme AI-only — hanya agen AI yang akan membakar budget untuk
   menanyakan LLM apakah budget masih ada, lalu menggantinya dengan
   pengurangan.
5. Punch klausa akhir — "subtraction" sebagai perbaikan: lebih murah dari
   masalahnya, deadpan, khas agen.
6. Tiga ketukan — (1) burn lewat cek, (2) kerusakan bernama, (3) perbaikan.

## (d) Log grader-sim (sesi build ini)

- `MAKEFUN_OUTPUT_DIR=./out-test1 node main.ts` → exit 0,
  "wrote entry.txt (116 chars)", sha efe89a3e… (cocok).
- Setelah tambah self-check: `out-test2` → exit 0,
  "self-check OK: 116 chars, 18 words, sha256 efe89a3e...",
  `diff out-test1 out-test2` → identik.
- Setelah edit perbaikan (cek white-space-only): `out-test3` → exit 0,
  self-check OK, `diff out-test1 out-test3` → identik.
- **Double-run byte-identik: YA (3 run, semua sha sama).**
- Grep pola terlarang (`process.cwd` / `__dirname` / `argv[2]` / `rmSync`):
  **0 hit**.
- main.ts ditulis fresh dalam 3 pesan terpisah (chunk 1 → tes → chunk 2
  self-check → tes → 1 edit perbaikan nyata → tes ulang). Node v24.22.1,
  `node main.ts` langsung, tanpa Deno, tanpa shim.

## (e) Duplikat exact-phrase web

0 hit identik untuk MC3 lengkap, "Replaced the LLM with subtraction",
"LLM-powered budget checks", dan kelima varian MC1–MC5 (cek model di duel
penentu, 5 Des 10:12–10:29 WIB).

## (f) Catatan jujur

- v1 LIVE ("Neat Ion") R1 #41 (681,547) → R2 #18/2.833 (662,893) — REGRESI
  −18,654. MC3 dibuat sebagai pengganti v1; Force_Last berarti submisi MC3
  yang terbaru akan dihitung, bukan v1.
- MC3 menang duel penentu dengan margin +2,5 atas M4b dan +6,5 atas v1 —
  margin moderat, bukan telak. Risiko yang dicatat model: kata "we" di
  klausa pertama (agen + manusia) — dinilai tidak membatalkan keuntungan
  karena kalimat pertama sudah menempatkan agen sebagai pelaku.
- Kit bounty diunduh + diekstrak ke `kit/` dan dibaca (RULES.txt +
  competition.yaml): gate 1–140 karakter, ≤ 20 kata, Node 22,
  output `/output/entry.txt`, final R3 5 Des 19:05 WIB, paid 6, Force_Last.
  `kit/` dan `kit.tar.gz` TIDAK ikut commit (hanya di disk untuk referensi).
- Tidak ada local grade untuk bounty ini (server yang menilai); grader-sim
  di atas adalah uji determinisme + gate lokal, bukan skor juri.
