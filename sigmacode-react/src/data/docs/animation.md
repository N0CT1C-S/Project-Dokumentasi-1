20 Januari 2024
                 SabilSigma
                 CSS
                 45 menit baca

                CSS
                Animation
                Transition
                Keyframes
                UI/UX

### Daftar Isi

- 1. Pengenalan CSS Animation

- 2. CSS Transitions

- 3. CSS Keyframes Animation

- 4. Properti Animation

- 5. Contoh Praktis

- 6. Loading Animations

- 7. Performance & Best Practices

- 8. Tips Advanced

## Sesi 1

### Pengenalan CSS Animation

CSS Animation adalah teknologi yang memungkinkan kita membuat elemen HTML bergerak dan berubah secara bertahap. Dengan animasi, kita dapat menciptakan pengalaman pengguna yang lebih menarik, interaktif, dan modern.

Video tutorial CSS Animation untuk pemula

CSS Animation terdiri dari dua jenis utama: **Transitions** dan **Keyframe Animations**. Keduanya memiliki kelebihan dan penggunaan yang berbeda-beda.

### Keunggulan CSS Animation:

- Performance: Dioptimalkan oleh browser, lebih cepat dari JavaScript

- Smooth: Menggunakan hardware acceleration untuk hasil yang halus

- Declarative: Mudah dibaca dan dipahami

- Responsive: Dapat beradaptasi dengan berbagai ukuran layar

- Accessibility: Mendukung prefers-reduced-motion

 Preview Berbagai Jenis Animasi

Bounce

Rotate

Pulse

### CSS Transitions

Transitions adalah cara termudah untuk membuat animasi sederhana. Mereka menganimasikan perubahan properti CSS dari satu nilai ke nilai lainnya.

### 1. Syntax Dasar Transition

                    

```css
/* Syntax lengkap */
.element  {
  transition: property duration timing-function delay;
}

/* Contoh sederhana */
.button  {
  background-color: blue;
  transition: background-color 0.3s ease;
}

.button:hover  {
  background-color: red;
}
```

### 2. Properti Transition

                    

```css
/* transition-property: properti yang akan dianimasikan */
.element  {
  transition-property: background-color, transform, opacity;
}

/* transition-duration: durasi animasi */
.element  {
  transition-duration: 0.3s, 0.5s, 1s;
}

/* transition-timing-function: easing function */
.element  {
  transition-timing-function: ease, ease-in-out, cubic-bezier(0.25, 0.1, 0.25, 1);
}

/* transition-delay: penundaan sebelum animasi dimulai */
.element  {
  transition-delay: 0s, 0.1s, 0.2s;
}
```

### 3. Timing Functions

                    

```css
/* Predefined timing functions */
.ease  {
  transition-timing-function: ease;
}

.ease-in  {
  transition-timing-function: ease-in;
}

.ease-out  {
  transition-timing-function: ease-out;
}

.ease-in-out  {
  transition-timing-function: ease-in-out;
}

.linear  {
  transition-timing-function: linear;
}

/* Custom cubic-bezier */
.custom-ease  {
  transition-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

/* Steps function untuk animasi seperti sprite */
.steps-animation  {
  transition-timing-function: steps(5, end);
}
```

 Interactive Transition Demo

Hover Me!

### 4. Multiple Transitions

                    

```css
/* Animasi beberapa properti sekaligus */
.card  {
  background-color: white;
  transform: scale(1);
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  transition: background-color 0.3s ease, transform 0.3s ease-out, box-shadow 0.3s ease;
}

.card:hover  {
  background-color: #f0f0f0;
  transform: scale(1.05);
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

/* Shorthand untuk semua properti */
.all-properties  {
  transition: all 0.3s ease;
}
```

 Multiple Transition Demo

#### Hover This Card

Kartu ini menggunakan multiple transitions untuk background, transform, dan box-shadow secara bersamaan.


## Sesi 2

### CSS Keyframes Animation

Keyframes memungkinkan kita membuat animasi yang lebih kompleks dengan multiple steps dan kontrol penuh atas setiap tahap animasi.

### 1. Syntax Dasar Keyframes

                    

```css
/* Definisi keyframes */
@keyframes animationName  {
  0%  {
  /* Properti pada awal animasi */
transform: translateX(0);
  opacity: 0;
} 50%  {
  /* Properti di tengah animasi */
transform: translateX(50px);
  opacity: 0.5;
} 100%  {
  /* Properti pada akhir animasi */
transform: translateX(100px);
  opacity: 1;
}
}

/* Menggunakan keyframes */
.animated-element  {
  animation: animationName 2s ease-in-out infinite;
}
```

### 2. Cara Alternatif Mendefinisikan Keyframes

                    

```css
/* Menggunakan from dan to */
@keyframes fadeIn  {
  from  {
  opacity: 0;
  transform: translateY(20px);
}

to  {
  opacity: 1;
  transform: translateY(0);
}
}

/* Multiple keyframes dengan persentase */
@keyframes complexAnimation  {
  0%  {
  transform: scale(1) rotate(0deg);
} 25%  {
  transform: scale(1.2) rotate(90deg);
} 50%  {
  transform: scale(1) rotate(180deg);
} 75%  {
  transform: scale(0.8) rotate(270deg);
} 100%  {
  transform: scale(1) rotate(360deg);
}
}
```

 Keyframes Animation Examples

Fade

Slide

Scale

Flip

### Properti Animation

CSS Animation memiliki berbagai properti yang mengontrol perilaku animasi:

### 1. animation-name dan animation-duration

                    

```css
/* animation-name: nama keyframes yang akan digunakan */
.element  {
  animation-name: slideIn;
}

/* animation-duration: durasi animasi */
.element  {
  animation-duration: 2s;
  /* 2 detik */
animation-duration: 500ms;
  /* 500 milidetik */
}
```

### 2. animation-timing-function

                    

```css
/* Sama seperti transition timing function */
.element  {
  animation-timing-function: ease-in-out;
  animation-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  animation-timing-function: steps(10, end);
}
```

### 3. animation-delay

                    

```css
/* Menunda eksekusi animasi */
.element  {
  animation-delay: 1s;
  /* Dimulai setelah 1 detik */
animation-delay: -0.5s;
  /* Dimulai dari tengah-tengah animasi */
}
```

### 4. animation-iteration-count

                    

```css
/* Mengatur berapa kali animasi diulang */
.element  {
  animation-iteration-count: 1;
  /* Sekali saja (default) */
animation-iteration-count: 3;
  /* 3 kali */
animation-iteration-count: infinite;
  /* Terus menerus */
}
```

### 5. animation-direction

                    

```css
/* Mengatur arah animasi */
.element  {
  animation-direction: normal;
  /* 0% ke 100% (default) */
animation-direction: reverse;
  /* 100% ke 0% */
animation-direction: alternate;
  /* normal lalu reverse bergantian */
animation-direction: alternate-reverse;
  /* reverse lalu normal */
}
```

### 6. animation-fill-mode

                    

```css
/* Mengatur styling sebelum/sesudah animasi */
.element  {
  animation-fill-mode: none;
  /* Default, kembali ke style asli */
animation-fill-mode: forwards;
  /* Mempertahankan style akhir */
animation-fill-mode: backwards;
  /* Menggunakan style awal sebelum animasi */
animation-fill-mode: both;
  /* Kombinasi forwards dan backwards */
}
```

### 7. animation-play-state

                    

```css
/* Mengontrol apakah animasi berjalan atau berhenti */
.element  {
  animation-play-state: running;
  /* Default, animasi berjalan */
animation-play-state: paused;
  /* Animasi berhenti */
}

/* Contoh penggunaan untuk pause on hover */
.element:hover  {
  animation-play-state: paused;
}
```

### 8. Animation Shorthand

                    

```css
/* Syntax lengkap */
.element  {
  animation: name duration timing-function delay iteration-count direction fill-mode play-state;
}

/* Contoh praktis */
.element  {
  animation: slideIn 2s ease-in-out 0.5s infinite alternate both running;
}

/* Multiple animations */
.element  {
  animation: fadeIn 1s ease-out, slideUp 1s ease-out 0.5s, bounce 2s ease-in-out 1.5s infinite;
}
```

 Animation Properties Demo

Control Me!


## Sesi 3

### Contoh Praktis

Mari kita lihat berbagai contoh praktis penggunaan CSS Animation dalam pengembangan web:

### 1. Button Hover Effects

                    

```css
/* Button dengan efek hover menarik */
.btn-hover  {
  background: linear-gradient(45deg, #667eea, #764ba2);
  color: white;
  padding: 12px 30px;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}

.btn-hover::before  {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s;
}

.btn-hover:hover::before  {
  left: 100%;
}

.btn-hover:hover  {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
}
```

### 2. Card Flip Animation

                    

```css
/* 3D Card Flip Effect */
.flip-card  {
  background-color: transparent;
  width: 300px;
  height: 200px;
  perspective: 1000px;
}

.flip-card-inner  {
  position: relative;
  width: 100%;
  height: 100%;
  text-align: center;
  transition: transform 0.8s;
  transform-style: preserve-3d;
}

.flip-card:hover .flip-card-inner  {
  transform: rotateY(180deg);
}

.flip-card-front, .flip-card-back  {
  position: absolute;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.flip-card-front  {
  background-color: #bbb;
  color: black;
}

.flip-card-back  {
  background-color: #667eea;
  color: white;
  transform: rotateY(180deg);
}
```

### 3. Text Animation Effects

                    

```css
/* Typewriter Effect */
.typewriter  {
  overflow: hidden;
  border-right: .15em solid orange;
  white-space: nowrap;
  margin: 0 auto;
  letter-spacing: .15em;
  animation: typing 3.5s steps(40, end), blink-caret .75s step-end infinite;
} @keyframes typing  {
  from  {
  width: 0
}

to  {
  width: 100%
}
} @keyframes blink-caret  {
  from, to  {
  border-color: transparent
} 50%  {
  border-color: orange;
}
}

/* Gradient Text Animation */
.gradient-text  {
  background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
  background-size: 400% 400%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientShift 4s ease infinite;
} @keyframes gradientShift  {
  0%  {
  background-position: 0% 50%;
} 50%  {
  background-position: 100% 50%;
} 100%  {
  background-position: 0% 50%;
}
}
```

### 4. Modal Animation

                    

```css
/* Modal dengan animasi fade dan scale */
.modal  {
  display: none;
  position: fixed;
  z-index: 1000;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.5);
  animation: fadeIn 0.3s ease-out;
}

.modal.show  {
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-content  {
  background-color: white;
  padding: 20px;
  border-radius: 10px;
  max-width: 500px;
  transform: scale(0.8);
  animation: modalSlideIn 0.3s ease-out forwards;
} @keyframes fadeIn  {
  from  {
  opacity: 0;
}

to  {
  opacity: 1;
}
} @keyframes modalSlideIn  {
  from  {
  transform: scale(0.8) translateY(-50px);
  opacity: 0;
}

to  {
  transform: scale(1) translateY(0);
  opacity: 1;
}
}
```

 Text Animation Demo

                            Animated Gradient Text


## Sesi 4

### Loading Animations

Loading animations adalah salah satu penggunaan paling umum dari CSS Animation. Mereka memberikan feedback visual kepada pengguna bahwa sesuatu sedang berlangsung.

### 1. Spinner Animations

                    

```css
/* Classic Spinner */
.spinner  {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3498db;
  border-radius: 50%;
  animation: spin 2s linear infinite;
} @keyframes spin  {
  0%  {
  transform: rotate(0deg);
} 100%  {
  transform: rotate(360deg);
}
}

/* Pulsing Spinner */
.pulse-spinner  {
  width: 40px;
  height: 40px;
  background-color: #3498db;
  border-radius: 50%;
  animation: pulse-scale 1.5s ease-in-out infinite;
} @keyframes pulse-scale  {
  0%  {
  transform: scale(0);
  opacity: 1;
} 100%  {
  transform: scale(1);
  opacity: 0;
}
}
```

### 2. Dot Loading Animations

                    

```css
/* Three Bouncing Dots */
.dots-loading  {
  display: inline-block;
  position: relative;
  width: 80px;
  height: 80px;
}

.dots-loading div  {
  position: absolute;
  top: 33px;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #3498db;
  animation-timing-function: cubic-bezier(0, 1, 1, 0);
}

.dots-loading div:nth-child(1)  {
  left: 8px;
  animation: dots1 0.6s infinite;
}

.dots-loading div:nth-child(2)  {
  left: 8px;
  animation: dots2 0.6s infinite;
}

.dots-loading div:nth-child(3)  {
  left: 32px;
  animation: dots2 0.6s infinite;
}

.dots-loading div:nth-child(4)  {
  left: 56px;
  animation: dots3 0.6s infinite;
} @keyframes dots1  {
  0%  {
  transform: scale(0);
} 100%  {
  transform: scale(1);
}
} @keyframes dots3  {
  0%  {
  transform: scale(1);
} 100%  {
  transform: scale(0);
}
} @keyframes dots2  {
  0%  {
  transform: translate(0, 0);
} 100%  {
  transform: translate(24px, 0);
}
}
```

### 3. Progress Bar Animations

                    

```css
/* Animated Progress Bar */
.progress-bar  {
  width: 100%;
  height: 20px;
  background-color: #f0f0f0;
  border-radius: 10px;
  overflow: hidden;
}

.progress-fill  {
  height: 100%;
  background: linear-gradient(90deg, #667eea, #764ba2);
  border-radius: 10px;
  width: 0%;
  transition: width 0.3s ease;
  position: relative;
}

.progress-fill::after  {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  background: linear-gradient( 90deg, transparent, rgba(255, 255, 255, 0.2), transparent );
  animation: shimmer 2s infinite;
} @keyframes shimmer  {
  0%  {
  transform: translateX(-100%);
} 100%  {
  transform: translateX(100%);
}
}
```

 Loading Animations Showcase

### 4. Skeleton Loading

                    

```css
/* Skeleton Loading Animation */
.skeleton  {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s infinite;
} @keyframes skeleton-loading  {
  0%  {
  background-position: 200% 0;
} 100%  {
  background-position: -200% 0;
}
}

.skeleton-text  {
  height: 20px;
  margin-bottom: 10px;
  border-radius: 4px;
}

.skeleton-text:last-child  {
  width: 60%;
}
```

### Performance & Best Practices

Membuat animasi yang smooth dan performant adalah kunci untuk pengalaman pengguna yang baik. Berikut adalah tips dan best practices:

### 1. Properti yang Performant

                    **Gunakan properti yang dioptimalkan GPU:**

- `transform` - untuk posisi, rotasi, dan skala

- `opacity` - für transparansi

- `filter` - untuk efek visual

                    

```css
/*  Good - menggunakan transform */
.element  {
  transform: translateX(100px);
  transition: transform 0.3s ease;
}

/*  Bad - menggunakan positioning */
.element  {
  left: 100px;
  transition: left 0.3s ease;
}

/*  Good - menggunakan opacity */
.element  {
  opacity: 0;
  transition: opacity 0.3s ease;
}

/*  Bad - menggunakan visibility dengan display */
.element  {
  display: none;
}
```

### 2. Hardware Acceleration

                    

```css
/* Memaksa hardware acceleration */
.accelerated  {
  transform: translateZ(0);
  /* atau translate3d(0,0,0) */

/* Atau menggunakan will-change */
will-change: transform;
}

/* Untuk animasi kompleks */
.complex-animation  {
  will-change: transform, opacity;
  /* Jangan lupa untuk menghapus setelah animasi selesai */
}

/* Menghapus will-change setelah animasi */
.complex-animation.animation-finished  {
  will-change: auto;
}
```

### 3. Optimisasi untuk Mobile

                    

```css
/* Menggunakan media query untuk mengurangi animasi di device rendah */
@media (prefers-reduced-motion: reduce)  {
  *  {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}
}

/* Animasi yang lebih sederhana untuk mobile */
@media (max-width: 768px)  {
  .complex-animation  {
  animation: simpleAnimation 1s ease;
}
} @keyframes simpleAnimation  {
  from  {
  opacity: 0;
}

to  {
  opacity: 1;
}
}
```

                    **Hindari animasi pada properti ini:**

- `width`, `height` - menyebabkan layout reflow

- `padding`, `margin` - mempengaruhi layout

- `border` - dapat mempengaruhi paint

- `font-size` - menyebabkan reflow dan repaint

### 4. Debugging Performance

                    

```css
/* Menggunakan CSS untuk debugging */
*  {
  /* Highlight elemen yang menyebabkan repaint */
outline: 1px solid red;
}

/* Atau menggunakan border untuk melihat boundaries */
.debug *  {
  border: 1px solid blue !important;
}

/* Monitoring dengan JavaScript */
// Di browser dev tools, gunakan: // Performance tab untuk melihat frame rate // Rendering tab untuk highlight paint/layout
```

### 5. Best Practices Checklist

- Gunakan `transform` dan `opacity` untuk animasi

- Tambahkan `will-change` sebelum animasi kompleks

- Hapus `will-change` setelah animasi selesai

- Gunakan `prefers-reduced-motion` untuk aksesibilitas

- Test di device dengan spesifikasi rendah

- Batasi jumlah elemen yang dianimasikan bersamaan

- Gunakan animasi yang meaningful, bukan hanya dekoratif

- Jangan animate layout properties (width, height, padding)

- Jangan overuse animasi yang dapat mengganggu

- Jangan lupa fallback untuk browser lama


## Sesi 5

### Tips Advanced

### 1. Animation dengan JavaScript Integration

                    

```css
/* CSS untuk kontrolan JavaScript */
.js-animated  {
  transition: all 0.3s ease;
}

.js-animated.animate-in  {
  opacity: 1;
  transform: translateY(0);
}

.js-animated.animate-out  {
  opacity: 0;
  transform: translateY(-20px);
}

/* Intersection Observer animations */
.fade-in-up  {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.6s ease;
}

.fade-in-up.visible  {
  opacity: 1;
  transform: translateY(0);
}
```

                    

```css
// JavaScript untuk Intersection Observer const observerOptions =  {
  threshold: 0.1, rootMargin: '0px 0px -50px 0px'
};
  const observer = new IntersectionObserver((entries) =>  {
  entries.forEach(entry =>  {
  if (entry.isIntersecting)  {
  entry.target.classList.add('visible');
}
});
}, observerOptions);
  document.querySelectorAll('.fade-in-up').forEach(el =>  {
  observer.observe(el);
});
```

### 2. CSS Custom Properties untuk Dynamic Animations

                    

```css
/* Menggunakan CSS custom properties */
.dynamic-animation  {
  --duration: 2s;
  --delay: 0s;
  --easing: ease-in-out;
  animation: slideIn var(--duration) var(--easing) var(--delay);
}

/* Mengubah properti dengan JavaScript */
.dynamic-animation.fast  {
  --duration: 0.5s;
}

.dynamic-animation.slow  {
  --duration: 4s;
}

/* Animation dengan calculated values */
.calculated-animation  {
  --progress: 0;
  transform: translateX(calc(var(--progress) * 100px));
  transition: transform 0.3s ease;
}
```

### 3. Chaining Animations

                    /* Sequential animations dengan delay */
.sequence-item:nth-child(1) { animation-delay: 0s; }
.sequence-item:nth-child(2) { animation-delay: 0.1s; }
.sequence-item:nth-child(3) { animation-delay: 0.2s; }
.sequence
