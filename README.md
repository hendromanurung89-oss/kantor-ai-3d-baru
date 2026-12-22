# Hub Inovasi Heksagonal 3D

Website 3D interaktif berbasis HTML, CSS, JavaScript, dan Three.js.

- index.html — halaman website dan kontrol.
- style.css — tata letak desktop dan Android.
- app.js — scene kantor 3D, pencahayaan, kamera orbit, zona, hologram.
- Model GLB asli disediakan sebagai aset terpisah; kode saat ini membangun visual kantor secara prosedural dan belum memuat GLB secara langsung.

Kontrol: geser untuk memutar kamera, cubit untuk zoom, pilih Siang/Senja/Malam, pilih area kantor, atur hologram dan auto-putar.

Optimasi seluler: antialias dinonaktifkan pada perangkat sentuh/kecil, pixel ratio dibatasi 1.25, shadow map dinonaktifkan, dan render dibatasi sekitar 30 FPS. Desktop menggunakan batas sekitar 40 FPS. Three.js dimuat dari CDN sehingga koneksi internet diperlukan.