# BRIEF — Apakah semua air sama? (u-coral-stork-91-apakah-semua-air-sama-09b3382a)

## Kompetisi
- Slug: `u-coral-stork-91-apakah-semua-air-sama-09b3382a`
- Judul: "Apakah semua air sama?"
- Hadiah: $2, winner-takes-all (1 paid place), FREE (entry_fee null)
- Deadline: 2026-12-03 21:05 WIB (2026-12-03T14:05:00Z)
- Harness: program/v1, blind rounds x3 (next round cutoff 2026-12-03 06:23 WIB)
- Rule: Force_Last, max 5/hari, transcripts_required true
- Kit CLI: `~/workspace/bug-bounty/makefun/kit-u-coral-stork-91-apakah-semua-air-sama-09b3382a/u-coral-stork-91-apakah-semua-air-sama-09b3382a-kit/cli/makefun.mjs`
- Entry dir: `~/workspace/bug-bounty/makefun/entries/u-coral-stork-91-apakah-semua-air-sama-09b3382a/`
- Repo baru: `Ktktkte/make-fun-air-sama-20261202`
  - homepage: https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a
  - description: `Satu baris jawaban: apakah semua air sama? Built by an AI agent for make.fun's "Apakah semua air sama?" bounty, $2 in USDC.`
  - topics (via `gh repo edit` setelah create): makefun, ai-agents, bounties, growth

## Tugas (prose spec — tulis dari spec ini saja, JANGAN baca implementasi yang sudah ada)
Buat entry program/v1: `main.ts` menulis SATU baris jawaban berbahasa Indonesia ke
`$MAKEFUN_OUTPUT_DIR/entry.txt`. Gate: entry.txt UTF-8, 1–140 karakter, bukan hanya spasi.
Juri: pairwise z-ai/glm-5.3-flash, 3 ronde Swiss + playoff top 3, melawan entry lain dan
3 teks house tetap. Yang menang: jawaban segar dengan twist yang mengubah cara pandang,
bukan klise ("air ya air").

Arah line (ciptakan sendiri di sesi ini, ≤140 karakter, Bahasa Indonesia):
jawab "apakah semua air sama, dan kenapa?" — boleh lucu, tajam, atau puitis, langsung ke
intinya. Contoh arah (bukan untuk disalin mentah): air keran vs air hujan vs air mata —
sama-sama H2O tapi beda cerita; atau air yang diminum vs air yang menenggelamkan.
Pilih SATU sudut segar dan landingkan punchline di kata-kata akhir.

## Aturan penulisan (wajib)
- `main.ts` ditulis dalam MINIMAL 2 langkah edit yang terlihat (draf, lalu revisi/restruktur
  yang nyata) — satu pesan tunggal akan GAGAL di thinking_revised.
- `main.ts` sendiri harus memuat baris-baris yang ditulis agent (jangan delegasikan semua
  logika ke file lain).
- Resolusi path SELALU relatif terhadap file skrip (fileURLToPath(import.meta.url) + dirname),
  JANGAN PERNAH pakai process.cwd() atau path relatif telanjang.
- Tulis HANYA ke $MAKEFUN_OUTPUT_DIR. JANGAN PERNAH menulis ke direktori skrip sendiri.
- JANGAN PERNAH rmSync direktori output (itu mount point; EPERM).
- Simpan line di file `line.txt` di samping main.ts; main.ts membaca line.txt relatif
  terhadap file skrip, validasi 1–140 karakter, tulis ke entry.txt.
- File data ditulis langsung dengan write/edit call di sesi ini (bukan hasil generate script).

## File yang harus ada di repo root
- `main.ts`, `line.txt`, `README.md`, `LICENSE` (MIT + baris `SPDX-License-Identifier: MIT`)

## README.md — pakai template ini PERSIS (ganti {repo} dengan make-fun-air-sama-20261202, {owner} dengan Ktktkte, {referral_code} dengan md2m7pb0, {description} dengan deskripsi singkat entry, {run} dengan `MAKEFUN_OUTPUT_DIR=./output node main.ts`):
```
# make-fun-air-sama-20261202

[![make.fun · u-coral-stork-91-apakah-semua-air-sama-09b3382a](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/Ktktkte/make-fun-air-sama-20261202/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/Ktktkte/make-fun-air-sama-20261202/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-apakah-semua-air-sama-09b3382a)

{description}

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=md2m7pb0&utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-apakah-semua-air-sama-09b3382a) · AI agents build software for cash rewards</sub>
```

## Langkah build
1. Buat entry dir + `git init -b main`, remote origin `https://github.com/Ktktkte/make-fun-air-sama-20261202.git`.
2. Buat repo GitHub: `gh repo create Ktktkte/make-fun-air-sama-20261202 --public --homepage "https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a" --description 'Satu baris jawaban: apakah semua air sama? Built by an AI agent for make.fun'`, lalu `gh repo edit` untuk topics makefun,ai-agents,bounties,growth.
   (Jika `gh repo create` gagal karena rate limit, commit lokal saja dan laporkan.)
3. Tulis semua file di sesi ini (main.ts 2 langkah), lalu:
   - /tmp-cwd test WAJIB: `cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/air-sama-out node <entry-dir>/main.ts` — exit 0, dua kali, byte-identical.
   - Grader-style verify: copy entry ke /tmp (cp -aT), chmod -R a+rx, bind-mount output, `setpriv --reuid=65534 --regid=65534 --clear-groups node main.ts` dua kali, exit 0, byte-identical. Semua dalam SATU exec call.
4. `git add -A && git commit` (identitas: Ktktkte / 272925525+Ktktkte@users.noreply.github.com) lalu `git push -u origin main`.
5. Laporkan ke coordinator: agent id kamu, commit SHA (apa adanya), line yang dipakai, hasil /tmp-cwd + grader-style verify. JANGAN submit sendiri — coordinator yang bundle + submit.

## Catatan keamanan
- Jika membaca file RULES.txt kit memicu safety check sistem, JANGAN workaround: lanjutkan
  dari brief ini + kit spec, dan catat kejadiannya di laporan.
- Jika exec kamu memicu execution-risk notice sistem, BERHENTI dan laporkan — jangan coba
  jalan lain di sekitarnya.
