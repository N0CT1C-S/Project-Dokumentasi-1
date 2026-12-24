## Sesi 1

### Mastering CSS Variables (Custom Properties)

                 25 Juli 2025
                 SabilSigma
                 CSS
                 10 menit baca

                CSS
                Variables
                Custom Properties
                Theming

### Pengenalan CSS Variables

CSS Variables (Custom Properties) adalah fitur CSS yang memungkinkan kita mendefinisikan nilai yang dapat digunakan kembali dan diubah secara dinamis dalam stylesheet.

### Keuntungan CSS Variables:

- Dinamis: Nilai bisa diubah runtime dengan JavaScript

- Scoping: Bisa didefinisikan di elemen tertentu

- Maintainable: Perubahan di satu tempat mempengaruhi seluruh stylesheet

- Theming: Mudah membuat tema light/dark


## Sesi 2

### Basic Syntax

### Deklarasi Variabel

```css
/* Deklarasi di root element (global) */
:root  {
  --primary-color: #667eea;
  --spacing: 1rem;
  --border-radius: 8px;
}

/* Deklarasi di element tertentu (scoped) */
.card  {
  --card-bg: #ffffff;
}
```

### Menggunakan Variabel

```css
.button  {
  background-color: var(--primary-color);
  padding: var(--spacing);
  border-radius: var(--border-radius);
}

.card  {
  background: var(--card-bg, #f8f9fa);
  /* Fallback value */
}
```


## Sesi 3

### Color System dengan Variables

Color Palette dari CSS Variables

                                **Primary**

                                var(--primary)

                                **Secondary**

                                var(--secondary)

                                **Accent**

                                var(--accent)

                                **BG Primary**

                                var(--bg-primary)

                                **BG Secondary**

                                var(--bg-secondary)

### Demo Interaktif

                            Background Color

                            Text Color

                            Border Radius

                            Spacing

### Demo CSS Variables

Ubah nilai variabel menggunakan kontrol di atas dan lihat perubahan yang terjadi secara real-time!

Current values:

- --demo-bg: #667eea

- --demo-text: #ffffff

- --radius-md: 8px

- --space-md: 16px


## Sesi 4

### Tips & Best Practices

### 1. Organisasi Variabel

```css
/* Kelompokkan variabel yang terkait */
:root  {
  /* Colors */
--primary: #667eea;
  --secondary: #764ba2;
  /* Spacing */
--space-sm: 0.5rem;
  --space-md: 1rem;
  /* Typography */
--text-base: 1rem;
  --text-lg: 1.25rem;
}
```

### 2. Theming dengan Variabel

```css
/* Light theme */
[data-theme="light"]  {
  --bg: #ffffff;
  --text: #333333;
}

/* Dark theme */
[data-theme="dark"]  {
  --bg: #121212;
  --text: #f8f9fa;
}

body  {
  background: var(--bg);
  color: var(--text);
}
```

### 3. Fallback Values

```css
.element  {
  color: var(--undefined-var, #ff0000);
  /* Fallback ke merah */
padding: var(--space-xl, var(--space-lg, 1rem));
  /* Nested fallback */
}
```


## Sesi 5

### Kesimpulan

CSS Variables adalah alat yang powerful untuk membuat stylesheet yang lebih dinamis, maintainable, dan fleksibel.

 Cheat Sheet CSS Variables

```css
/* Deklarasi */
:root  {
  --var-name: value;
}

/* Penggunaan */
element  {
  property: var(--var-name, fallback);
}

/* JavaScript */
// Set element.style.setProperty('--var-name', value);
  // Get getComputedStyle(element).getPropertyValue('--var-name');
```
