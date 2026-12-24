25 Juli 2025
                 SabilSigma
                 CSS
                 15 menit baca

                CSS
                Media Queries
                Responsive Design
                Mobile First

### Daftar Isi

- 1. Pengenalan Media Queries

- 2. Syntax Media Queries

- 3. Common Breakpoints

- 4. Mobile First Approach

- 5. Contoh Praktis

- 6. Tips dan Best Practices

## Sesi 1

### Pengenalan Media Queries

Media Queries adalah fitur CSS yang memungkinkan kita menerapkan styling berbeda berdasarkan karakteristik device seperti ukuran layar, orientasi, dan resolusi. Ini adalah fondasi dari responsive web design modern.

### Mengapa Media Queries Penting?

- Multi-Device Support: Satu website bisa optimal di semua device

- Better UX: User experience yang konsisten di berbagai platform

- SEO Friendly: Google mengutamakan mobile-responsive websites

- Cost Effective: Tidak perlu membuat aplikasi terpisah

 Viewport Simulator

#### Responsive Layout

Ukuran layar saat ini: Mobile

Item 1

Item 2

Item 3

### Syntax Media Queries

### Basic Syntax

                    

```css
@media media-type and (media-feature)  {
  /* CSS rules */
}
```

### 1. Media Types

                    

```css
/* Untuk layar (default) */
@media screen  {
  body  {
  font-size: 16px;
}
}

/* Untuk print */
@media print  {
  body  {
  color: black;
  background: white;
}
}

/* Untuk semua media */
@media all  {
  *  {
  box-sizing: border-box;
}
}
```

### 2. Media Features

                    

```css
/* Width-based */
@media (max-width: 768px)  {
  .container  {
  padding: 10px;
}
}

@media (min-width: 1024px)  {
  .container  {
  padding: 40px;
}
}

/* Height-based */
@media (max-height: 600px)  {
  .sidebar  {
  display: none;
}
}

/* Orientation */
@media (orientation: landscape)  {
  .hero  {
  height: 60vh;
}
}

@media (orientation: portrait)  {
  .hero  {
  height: 40vh;
}
}

/* Resolution */
@media (min-resolution: 2dppx)  {
  .logo  {
  background-image: url('logo@2x.png');
}
}
```

### 3. Logical Operators

                    

```css
/* AND - kedua kondisi harus terpenuhi */
@media screen and (min-width: 768px) and (max-width: 1023px)  {
  .tablet-only  {
  display: block;
}
}

/* OR - menggunakan koma */
@media (max-width: 767px), (orientation: portrait)  {
  .mobile-or-portrait  {
  font-size: 14px;
}
}

/* NOT - negasi */
@media not screen  {
  body  {
  display: none;
}
}

/* ONLY - untuk browser lama */
@media only screen and (max-width: 480px)  {
  .mobile-specific  {
  display: block;
}
}
```


## Sesi 2

### Common Breakpoints

Breakpoints adalah titik-titik di mana layout website berubah untuk mengakomodasi ukuran layar yang berbeda.

| Device | Breakpoint | Media Query | Common Use |
| --- | --- | --- | --- |
|  Mobile | 320px - 767px | @media (max-width: 767px) | Single column, stacked navigation |
|  Tablet | 768px - 1023px | @media (min-width: 768px) | Two columns, compact navigation |
|  Desktop | 1024px - 1199px | @media (min-width: 1024px) | Multi-column, full navigation |
|  Large Desktop | 1200px+ | @media (min-width: 1200px) | Wide layouts, sidebars |

### Bootstrap 5 Breakpoints

                    

```css
/* Extra small devices (phones) */
@media (max-width: 575.98px)  {
  ...
}

/* Small devices (landscape phones) */
@media (min-width: 576px) and (max-width: 767.98px)  {
  ...
}

/* Medium devices (tablets) */
@media (min-width: 768px) and (max-width: 991.98px)  {
  ...
}

/* Large devices (desktops) */
@media (min-width: 992px) and (max-width: 1199.98px)  {
  ...
}

/* Extra large devices (large desktops) */
@media (min-width: 1200px)  {
  ...
}
```


## Sesi 3

### Mobile First Approach

Mobile First adalah metodologi design di mana kita mulai mendesain untuk device terkecil (mobile) kemudian scale up ke device yang lebih besar.

### Keuntungan Mobile First:

- Performance lebih baik di mobile device

- Fokus pada konten yang penting

- Progressive enhancement

- SEO friendly (Google mobile-first indexing)

                    

```css
/* Mobile First Approach */

/* Base styles (Mobile) */
.container  {
  width: 100%;
  padding: 15px;
  margin: 0 auto;
}

.grid  {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.nav-menu  {
  display: none;
}

.hamburger  {
  display: block;
}

/* Tablet and up */
@media (min-width: 768px)  {
  .container  {
  max-width: 750px;
  padding: 20px;
}

.grid  {
  flex-direction: row;
  gap: 2rem;
}
}

/* Desktop and up */
@media (min-width: 1024px)  {
  .container  {
  max-width: 1200px;
  padding: 40px;
}

.nav-menu  {
  display: flex;
}

.hamburger  {
  display: none;
}
}

/* Large screens */
@media (min-width: 1400px)  {
  .container  {
  max-width: 1320px;
}
}
```

### Desktop First vs Mobile First

                    

```css
/* Desktop First (tidak disarankan) */
.sidebar  {
  width: 300px;
  float: left;
}

@media (max-width: 768px)  {
  .sidebar  {
  width: 100%;
  float: none;
}
}

/* Mobile First (disarankan) */
.sidebar  {
  width: 100%;
}

@media (min-width: 769px)  {
  .sidebar  {
  width: 300px;
  float: left;
}
}
```


## Sesi 4

### Contoh Praktis

### 1. Responsive Navigation

                    

```css
/* Mobile Navigation */
.nav  {
  position: relative;
}

.nav-toggle  {
  display: block;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
}

.nav-menu  {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background: white;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.nav-menu.active  {
  display: block;
}

.nav-item  {
  display: block;
  padding: 1rem;
  border-bottom: 1px solid #eee;
  text-decoration: none;
  color: #333;
}

/* Desktop Navigation */
@media (min-width: 768px)  {
  .nav-toggle  {
  display: none;
}

.nav-menu  {
  display: flex !important;
  position: static;
  width: auto;
  background: transparent;
  box-shadow: none;
}

.nav-item  {
  border: none;
  padding: 0 1rem;
}
}
```

### 2. Responsive Grid System

                    

```css
/* Responsive Grid */
.row  {
  display: flex;
  flex-wrap: wrap;
  margin: 0 -15px;
}

.col  {
  padding: 0 15px;
  flex: 1;
}

/* Mobile: Stack columns */
@media (max-width: 767px)  {
  .col  {
  flex: 0 0 100%;
  margin-bottom: 1rem;
}
}

/* Tablet: 2 columns */
@media (min-width: 768px) and (max-width: 1023px)  {
  .col-md-6  {
  flex: 0 0 50%;
}

.col-md-4  {
  flex: 0 0 33.333%;
}
}

/* Desktop: 3+ columns */
@media (min-width: 1024px)  {
  .col-lg-3  {
  flex: 0 0 25%;
}

.col-lg-4  {
  flex: 0 0 33.333%;
}

.col-lg-6  {
  flex: 0 0 50%;
}
}
```

### 3. Responsive Typography

                    

```css
/* Responsive Typography */
html  {
  font-size: 14px;
  /* Mobile base */
}

h1  {
  font-size: 2rem;
  line-height: 1.2;
  margin-bottom: 1rem;
}

h2  {
  font-size: 1.5rem;
  margin-bottom: 0.8rem;
}

p  {
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 1rem;
}

/* Tablet */
@media (min-width: 768px)  {
  html  {
  font-size: 15px;
}

h1  {
  font-size: 2.5rem;
}

h2  {
  font-size: 1.8rem;
}
}

/* Desktop */
@media (min-width: 1024px)  {
  html  {
  font-size: 16px;
}

h1  {
  font-size: 3rem;
}

h2  {
  font-size: 2rem;
}
}
```

### 4. Responsive Images

                    

```css
/* Responsive Images */
img  {
  max-width: 100%;
  height: auto;
}

/* Art Direction dengan picture element */
.hero-image  {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

@media (min-width: 768px)  {
  .hero-image  {
  height: 300px;
}
}

@media (min-width: 1024px)  {
  .hero-image  {
  height: 400px;
}
}

/* Retina Display Support */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi)  {
  .logo  {
  background-image: url('logo@2x.png');
  background-size: 100px 50px;
}
}
```


## Sesi 5

### Tips dan Best Practices

### 1. Viewport Meta Tag

                    

```css
<!-- Wajib untuk responsive design --> <meta name="viewport" content="width=device-width, initial-scale=1.0"> <!-- Dengan kontrol zoom --> <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0"> <!-- Untuk PWA --> <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes">
```

### 2. CSS Container Queries (Modern)

                    

```css
/* Container Queries - Future of Responsive Design */
.card-container  {
  container-type: inline-size;
  container-name: card;
} @container card (min-width: 300px)  {
  .card  {
  display: flex;
  gap: 1rem;
}

.card-image  {
  flex: 0 0 100px;
}
} @container card (min-width: 500px)  {
  .card  {
  flex-direction: column;
}

.card-image  {
  flex: none;
  width: 100%;
}
}
```

### 3. Performance Tips

- Minimize Media Queries: Gunakan yang benar-benar diperlukan

- Use em/rem: Lebih fleksibel daripada px untuk breakpoints

- Avoid Overlapping: Hindari media queries yang overlap

- Test on Real Devices: Simulator tidak selalu akurat

                    

```css
/* Good - menggunakan em untuk breakpoints */
@media (min-width: 48em)  {
  /* 768px */
.container  {
  max-width: 1200px;
}
}

/* Avoid - overlapping queries */
@media (max-width: 767px)  {
  ...
}

@media (min-width: 768px)  {
  ...
}

/* Good */
@media (max-width: 768px)  {
  ...
}

/* Bad - overlap */
@media (min-width: 768px)  {
  ...
}
```

### 4. Common Pitfalls

                    

```css
/* Pitfall: Fixed heights */
.hero  {
  height: 500px;
  /* Bad - tidak fleksibel */
}

/* Better: Relative heights */
.hero  {
  min-height: 50vh;
  padding: 4rem 0;
}

/* Pitfall: Absolute positioning tanpa fallback */
.popup  {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 90vw;
  /* Good - responsive width */
max-width: 500px;
}

/* Pitfall: Ignoring touch targets */
@media (max-width: 767px)  {
  .btn  {
  min-height: 44px;
  /* Minimum touch target */
min-width: 44px;
  padding: 12px 20px;
}
}
```

### 5. Debugging Media Queries

                    

```css
/* Debug helper - tampilkan breakpoint aktif */
body::before  {
  content: "Mobile";
  position: fixed;
  top: 0;
  right: 0;
  background: red;
  color: white;
  padding: 5px 10px;
  font-size: 12px;
  z-index: 9999;
}

@media (min-width: 768px)  {
  body::before  {
  content: "Tablet";
  background: orange;
}
}

@media (min-width: 1024px)  {
  body::before  {
  content: "Desktop";
  background: green;
}
}

@media (min-width: 1200px)  {
  body::before  {
  content: "Large Desktop";
  background: blue;
}
}
```

### 6. Progressive Enhancement

                    

```css
/* Progressive Enhancement Example */

/* Base: Works everywhere */
.gallery  {
  display: block;
}

.gallery-item  {
  margin-bottom: 1rem;
}

/* Enhancement: Flexbox support */
@supports (display: flex)  {
  .gallery  {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.gallery-item  {
  flex: 1 1 300px;
  margin-bottom: 0;
}
}

/* Enhancement: Grid support */
@supports (display: grid)  {
  @media (min-width: 768px)  {
  .gallery  {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.gallery-item  {
  flex: none;
}
}
}
```

### 7. Accessibility dalam Responsive Design

                    

```css
/* Respect user preferences */
@media (prefers-reduced-motion: reduce)  {
  *  {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}
}

@media (prefers-color-scheme: dark)  {
  body  {
  background: #121212;
  color: white;
}
}

/* High contrast mode */
@media (prefers-contrast: high)  {
  .btn  {
  border: 2px solid;
}
}

/* Focus management untuk mobile */
@media (max-width: 767px)  {
  .skip-link:focus  {
  top: 0;
  left: 0;
  z-index: 10000;
}

/* Touch-friendly focus indicators */
button:focus, a:focus  {
  outline: 3px solid #4A90E2;
  outline-offset: 2px;
}
}
```

 Cheat Sheet: Media Query Quick Reference

                            

```css
/* Mobile First Template */

/* Base (Mobile) */
.element  {
  /* styles */
}

/* Small tablets */
@media (min-width: 576px)  {
}

/* Tablets */
@media (min-width: 768px)  {
}

/* Desktop */
@media (min-width: 992px)  {
}

/* Large Desktop */
@media (min-width: 1200px)  {
}

/* Extra Large */
@media (min-width: 1400px)  {
}

/* Orientation */
@media (orientation: landscape)  {
}

@media (orientation: portrait)  {
}

/* Print */
@media print  {
}

/* Dark mode */
@media (prefers-color-scheme: dark)  {
}
```

### Kesimpulan

Media Queries adalah tool yang powerful untuk membuat website responsive. Dengan menguasai konsep mobile-first, breakpoints yang tepat, dan best practices, Anda dapat membuat website yang optimal di semua device.

- Selalu gunakan viewport meta tag

- Terapkan mobile-first approach

- Gunakan breakpoints yang konsisten

- Test di real devices

- Pertimbangkan accessibility

- Optimize untuk performance

 Selamat! Anda sudah menguasai Responsive Web Design

                            Happy Coding dengan Media Queries!
