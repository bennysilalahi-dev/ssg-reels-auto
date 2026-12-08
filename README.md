# SSG Reels Auto

Setiap hari pukul **18:00 WIB** GitHub Actions membuat satu Reel 60 detik (1080×1920) dari drill aplikasi *Small Sided Games Practice*, lalu langsung mempostingnya ke Instagram beserta caption dan hashtag. Semua teks di layar, voice-over, dan caption berbahasa Inggris. Semua alat yang dipakai gratis.

```
queue.txt ──► engine/reel.html + drills/<id>.js ──► video.mp4  (animasi 3D Three.js, Chrome headless)
                                     meta.json ──► vo.wav     (Kokoro TTS, gratis & offline)
                                                ──► music + sfx (disintesis, bebas royalti)
                                                ──► reel.mp4   (VO otomatis menurunkan volume musik)
                                                ──► Instagram Graph API (upload Reels resumable)
                                                ──► state/posted.json (supaya drill tidak terposting dua kali)
```

## Isi repo

| Path | Fungsi |
|---|---|
| `engine/reel.html` | Engine animasi: lapangan, stadion malam, pemain 3D, bola, kamera, teks, kartu akhir hijau |
| `engine/drills/*.js` | Satu file per drill: gerakan pemain, umpan, kamera, teks di layar, naskah VO, caption IG |
| `queue.txt` | Urutan drill yang akan diposting |
| `pipeline/render.py` | Merender video (dibagi per segmen, paralel) |
| `pipeline/voice.py` | Voice-over Kokoro (`am_michael`); cadangannya edge-tts |
| `pipeline/mix.py` | Musik sporty + sfx bola + ducking |
| `pipeline/publish_ig.py` | Posting ke Instagram |
| `pipeline/run_daily.py` | Menjalankan semua langkah di atas |
| `.github/workflows/daily-reel.yml` | Jadwal harian (bisa juga dijalankan manual) |
| `.github/workflows/refresh-token.yml` | Memperpanjang token IG setiap minggu |

## Menghubungkan Instagram (sekali saja)

Akun IG harus berupa **akun Profesional** (Creator atau Bisnis). Pilih **salah satu** cara di bawah.

### Cara A: Instagram Login (paling mudah, tanpa Halaman Facebook)
1. Buka https://developers.facebook.com, pilih **My Apps**, lalu **Create App** dengan tipe *Business*.
2. Tambahkan produk **Instagram**, pilih **API setup with Instagram login**.
3. Di bagian *Generate access tokens*, klik **Add account** dan login dengan akun IG Anda. Izinkan `instagram_business_basic` dan `instagram_business_content_publish`.
4. Klik **Generate token**, lalu salin token tersebut (berlaku 60 hari dan diperpanjang otomatis oleh workflow).
5. Ambil ID akun IG Anda: buka `https://graph.instagram.com/v21.0/me?fields=user_id,username&access_token=TOKEN`. Gunakan nilai `user_id`.
6. Di repo GitHub, buka **Settings → Secrets and variables → Actions**:
   - Secret `IG_USER_ID` diisi `user_id` dari langkah 5
   - Secret `IG_TOKEN` diisi token dari langkah 4
   - Tab **Variables**: `IG_API_HOST` = `graph.instagram.com`

### Cara B: Facebook Login (akun IG yang tertaut ke Halaman Facebook)
1. Buat app tipe *Business* di developers.facebook.com.
2. Buka **Graph API Explorer**, pilih app Anda, lalu tambahkan izin `instagram_basic`, `instagram_content_publish`, `pages_show_list`, `pages_read_engagement`, `business_management`. Klik **Generate Access Token**.
3. Tukar token tersebut menjadi long-lived token (60 hari) melalui **Access Token Debugger** dengan tombol *Extend Access Token*.
4. Ambil ID IG: buka `me/accounts?fields=instagram_business_account{id,username}` di Explorer.
5. Isi secret `IG_USER_ID`, `IG_TOKEN`, `FB_APP_ID`, dan `FB_APP_SECRET`. Variable `IG_API_HOST` tidak perlu diisi.
   *(Alternatif yang tidak pernah kedaluwarsa: token **System User** dari Meta Business Suite.)*

### Perpanjangan token otomatis
Buat *fine-grained personal access token* di GitHub (Settings → Developer settings) khusus untuk repo ini, dengan izin **Secrets: Read and write**. Simpan sebagai secret `GH_PAT`. Setelah itu workflow *Refresh Instagram token* akan memperbarui `IG_TOKEN` setiap Senin.

## Uji coba pertama
Buka tab **Actions**, pilih **Daily SSG Reel**, lalu klik **Run workflow**. Hilangkan centang *Publish to Instagram* bila hanya ingin melihat hasilnya dulu. Setelah run selesai (sekitar 50 menit), file `reel.mp4` dan `caption.txt` bisa diunduh di bagian **Artifacts** pada halaman run.

## Kuota GitHub Actions
Satu reel memakan sekitar 50 menit runner, jadi 30 reel per bulan menghabiskan sekitar 1.500 menit. Repo private mendapat 2.000 menit gratis per bulan, sehingga posting harian masih muat. Repo public tidak dibatasi.

## Menambah drill
1. Salin salah satu file di `engine/drills/`, lalu ubah `SNAP`/`KF` (posisi pemain per detik), `PASSES`, `CAM`, `TAGS`, `HEADERS`, `CAPS`, `outro`, `vo`, dan `ig`.
2. Tambahkan id drill tersebut ke `queue.txt`.
3. Coba render beberapa frame secara lokal: `python pipeline/render.py <id> out/<id> --still 150,600,1150,1700`

Suara lain yang bisa dipakai lewat variable `VOICE`: `am_michael`, `am_adam`, `bm_george`, `bm_lewis`, `af_heart`, `bf_emma`.
