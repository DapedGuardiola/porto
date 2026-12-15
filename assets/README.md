# Portfolio assets

Semua aset di folder ini berasal dari file Figma
`https://www.figma.com/design/wguv8t1zBxQ36RCakVfxId/Untitled` (dan aset lokal yang
ditambahkan manual). Tidak ada hotlink ke Figma atau sumber eksternal di runtime.

| File | Sumber node Figma | Ukuran | Dipakai di |
| --- | --- | --- | --- |
| `images/portrait-color.png` | Cover `4:20` (unnamed 1) | 746 × 953 | Hero (portrait bulat) |
| `images/portrait-bw.png` | Cover `4:17` (unnamed 2) | 746 × 953 | About (portrait arch) |
| `images/clearance-1.png` | Student Clearance `1:29` (image 3) | 717 × 340 | Portfolio card + modal |
| `images/clearance-2.png` | Student Clearance `1:30` (Picture2 1) | 717 × 340 | Portfolio modal gallery |
| `icons/arrow-next.svg` | Cover `4:28` (ooui:next-ltr) | 52 × 52 | Referensi ikon panah |
| `icons/divider-line.svg` | Cover `4:26` (Line 2) | 654 × 1 | Referensi garis pemisah |

## Belum tersedia

Aset berikut belum bisa diunduh karena Figma MCP terkena rate limit (Starter plan).
Tambahkan file dengan nama di bawah lalu perbarui `src/data.js` / `src/assets.js`:

- `images/agrow-1.png` — slide Agrow `1:57` / `1:62`
- `images/akresa-1.png` — slide AKRESA `1:107`
- `images/akresa-2.png` — slide AKRESA `1:108`
- `images/akresa-3.png` — slide AKRESA `1:109`

Saat file tersedia, impor di `src/assets.js` dan daftarkan di objek `covers` /
`galleries` pada `src/components/Portfolio.jsx`.

## Catatan

`project1.png` (thumbnail frame `4:8`) hanya dipakai sebagai **referensi layout**,
bukan sebagai aset halaman, sehingga tidak disalin ke folder ini.
