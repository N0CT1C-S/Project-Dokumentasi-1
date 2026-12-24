CSS Grid Layout - Panduan Lengkap untuk Pemula | SigmaWebsite

                 15 Januari 2024
                 SabilSigma
                 CSS
                 15 menit baca

                CSS
                Grid
                Layout
                Responsive

### Daftar Isi

- 1. Pengenalan CSS Grid Layout

- 2. Konsep Dasar Grid

- 3. Properti Grid Container

- 4. Properti Grid Items

- 5. Contoh Praktis

- 6. Membuat Layout Responsive

- 7. Tips dan Best Practices

## Sesi 1

### Pengenalan CSS Grid Layout

CSS Grid Layout adalah sistem tata letak dua dimensi yang revolusioner dalam dunia web development. Berbeda dengan Flexbox yang bekerja dalam satu dimensi (baik horizontal atau vertikal), CSS Grid memungkinkan kita untuk mengatur elemen dalam dua dimensi sekaligus - baris dan kolom.

Video tutorial CSS Grid Layout untuk pemula

Grid Layout memberikan kontrol yang sangat presisi dalam mengatur posisi elemen-elemen di halaman web. Dengan Grid, kita bisa membuat layout yang kompleks dengan kode yang lebih sederhana dan mudah dipahami.

### Keunggulan CSS Grid:

- Kontrol 2D: Mengatur elemen dalam baris dan kolom sekaligus

- Fleksibilitas: Mudah membuat layout yang responsif

- Kesederhanaan: Kode yang lebih bersih dan mudah dipahami

- Kekuatan: Dapat menangani layout yang sangat kompleks

### Konsep Dasar Grid

Sebelum mulai coding, penting untuk memahami terminologi dan konsep dasar dalam CSS Grid:

![CSS Grid Terminology](https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop)

Ilustrasi terminologi CSS Grid Layout

### Terminologi Penting:

- Grid Container: Elemen parent yang memiliki `display: grid`

- Grid Items: Elemen-elemen child dari grid container

- Grid Lines: Garis-garis yang membagi grid (horizontal dan vertikal)

- Grid Tracks: Ruang antara dua grid lines (baris atau kolom)

- Grid Cells: Ruang yang dibentuk oleh perpotongan baris dan kolom

- Grid Areas: Kumpulan grid cells yang membentuk area persegi

 Visualisasi Grid Dasar

Item 1

Item 2

Item 3

Item 4

Item 5

Item 6


## Sesi 2

### Properti Grid Container

Grid container adalah elemen parent yang mengontrol layout grid. Berikut adalah properti-properti penting yang bisa digunakan:

### 1. display: grid

Properti pertama yang harus didefinisikan untuk membuat grid container:

                    

```css
.container  {
  display: grid;
}
```

### 2. grid-template-columns & grid-template-rows

Mendefinisikan ukuran kolom dan baris dalam grid:

                    

```css
/* Membuat 3 kolom dengan lebar yang sama */
.container  {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  /* atau bisa ditulis: */
grid-template-columns: repeat(3, 1fr);
}

/* Membuat kolom dengan ukuran berbeda */
.container  {
  grid-template-columns: 200px 1fr 100px;
  grid-template-rows: 100px 200px;
}
```

A

B

C

D

E

F

### 3. gap (grid-gap)

Mengatur jarak antara grid items:

                    

```css
.container  {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  /* jarak 20px untuk semua arah */

/* atau */
gap: 20px 10px;
  /* 20px vertikal, 10px horizontal */
}
```

### 4. grid-template-areas

Cara yang sangat intuitif untuk mendefinisikan layout dengan nama area:

                    

```css
.container  {
  display: grid;
  grid-template-areas: "header header header" "sidebar main main" "footer footer footer";
  grid-template-columns: 200px 1fr 1fr;
  grid-template-rows: 60px 1fr 60px;
  gap: 10px;
}
```

 Contoh Layout dengan Grid Areas

Header

Sidebar

Main Content

Footer


## Sesi 3

### Properti Grid Items

Grid items adalah elemen-elemen child yang bisa diposisikan dalam grid dengan berbagai cara:

### 1. grid-column & grid-row

Mengatur posisi item berdasarkan garis grid:

                    

```css
.item1  {
  grid-column: 1 / 3;
  /* dari garis 1 sampai 3 */
grid-row: 1 / 2;
}

/* Shorthand */
.item2  {
  grid-column: span 2;
  /* span 2 kolom */
grid-row: span 1;
}
```

### 2. grid-area

Menempatkan item ke area yang sudah didefinisikan:

                    

```css
.header  {
  grid-area: header;
}

.sidebar  {
  grid-area: sidebar;
}

.main  {
  grid-area: main;
}

.footer  {
  grid-area: footer;
}
```

![CSS Grid Areas](https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&h=400&fit=crop)

Visualisasi grid areas dalam layout web

### Contoh Praktis

Mari kita buat contoh website sederhana menggunakan CSS Grid:

                    

```css
<div class="website-container"> <header class="header">Header</header> <nav class="navigation">Navigation</nav> <main class="content">Main Content</main> <aside class="sidebar">Sidebar</aside> <footer class="footer">Footer</footer> </div>
```

                    

```css
.website-container  {
  display: grid;
  grid-template-areas: "header header header" "nav content sidebar" "footer footer footer";
  grid-template-columns: 200px 1fr 250px;
  grid-template-rows: 80px 1fr 60px;
  min-height: 100vh;
  gap: 10px;
}

.header  {
  grid-area: header;
  background: #667eea;
}

.navigation  {
  grid-area: nav;
  background: #764ba2;
}

.content  {
  grid-area: content;
  background: #f093fb;
}

.sidebar  {
  grid-area: sidebar;
  background: #4facfe;
}

.footer  {
  grid-area: footer;
  background: #43e97b;
}
```

Tutorial praktek membuat layout website dengan CSS Grid


## Sesi 4

### Membuat Layout Responsive

CSS Grid sangat powerful untuk membuat layout responsive. Kita bisa menggunakan media queries untuk mengubah grid template:

                    

```css
/* Desktop */
.container  {
  display: grid;
  grid-template-areas: "header header header" "sidebar main main" "footer footer footer";
  grid-template-columns: 250px 1fr 1fr;
}

/* Tablet */
@media (max-width: 768px)  {
  .container  {
  grid-template-areas: "header header" "main main" "sidebar sidebar" "footer footer";
  grid-template-columns: 1fr 1fr;
}
}

/* Mobile */
@media (max-width: 480px)  {
  .container  {
  grid-template-areas: "header" "main" "sidebar" "footer";
  grid-template-columns: 1fr;
}
}
```

### Fungsi Auto-fit dan Auto-fill

Untuk membuat grid yang benar-benar responsif tanpa media queries:

                    

```css
/* Grid akan menyesuaikan jumlah kolom berdasarkan lebar container */
.responsive-grid  {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}
```

![Responsive Design](https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=800&h=400&fit=crop)

Implementasi responsive design dengan CSS Grid


## Sesi 5

### Tips dan Best Practices

### 1. Gunakan fr Unit

Unit `fr` (fraction) sangat berguna untuk membuat kolom yang fleksibel:

                    

```css
/* Lebih fleksibel daripada persentase */
.container  {
  grid-template-columns: 1fr 2fr 1fr;
  /* kolom tengah 2x lebih besar */
}
```

### 2. Kombinasikan dengan Flexbox

Grid untuk layout utama, Flexbox untuk komponen kecil:

                    

```css
.grid-item  {
  display: flex;
  align-items: center;
  justify-content: center;
}
```

### 3. Manfaatkan Grid DevTools

Browser modern memiliki DevTools yang sangat membantu untuk debugging grid layout. Chrome dan Firefox menyediakan visualisasi grid yang sangat berguna.

### 4. Fallback untuk Browser Lama

Selalu sediakan fallback untuk browser yang belum support grid:

                    

```css
/* Fallback */
.item  {
  float: left;
  width: 33.33%;
}

/* Grid untuk browser modern */
@supports (display: grid)  {
  .container  {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}

.item  {
  float: none;
  width: auto;
}
}
```

**Yang perlu diingat:**

- Grid cocok untuk layout 2D (baris dan kolom)

- Gunakan grid-template-areas untuk layout yang mudah dipahami

- Kombinasikan dengan media queries untuk responsive design

- Jangan lupa fallback untuk browser lama

- Manfaatkan DevTools untuk debugging
