## Konsep Dasar

CSS Selectors menentukan elemen HTML mana yang menerima aturan CSS. Mulai dari selector sederhana lalu gunakan combinators, pseudo-classes, dan pseudo-elements untuk penargetan presisi.

## Universal Selector

Memilih seluruh elemen HTML sekaligus, umum digunakan untuk reset margin, padding, dan box-sizing.

```css
* {
  box-sizing: border-box;
}
```

## Element Selector

Memilih elemen berdasarkan nama tag seperti h4, p, atau div.

## Class dan ID Selector

Class dipakai ulang pada banyak elemen, sementara ID hanya menargetkan satu elemen unik.

## Attribute Selector

Menargetkan elemen berdasarkan atribut HTML seperti type, required, atau target.

## Multiple Selector

Menggabungkan beberapa selector dengan koma untuk berbagi deklarasi CSS yang sama.

## Combinators

Mengatur penargetan berdasarkan hubungan pohon DOM: descendant (spasi), child (>), adjacent sibling (+), dan general sibling (~).

## Pseudo-classes

Menargetkan kondisi elemen seperti :hover, :focus, :active, :first-child, :last-child, :nth-child(even), :checked, :disabled, dan :not().

## Pseudo-element Selectors

Mengatur bagian spesifik elemen atau konten virtual tanpa menambah markup HTML:

- ::before menambahkan konten sebelum isi elemen.
- ::after menambahkan konten setelah isi elemen.
- ::first-letter mengatur huruf pertama paragraf blok.
- ::first-line mengatur baris pertama secara dinamis.
- ::selection mengatur warna teks saat disorot pengguna.
- ::marker mengatur simbol bullet atau angka daftar.
- ::placeholder mengatur teks petunjuk input kosong.
- ::backdrop mengatur lapisan latar native dialog fullscreen.

## Kesalahan Umum

Hindari nesting selector terlalu dalam, jangan lupa properti content pada ::before dan ::after, dan hindari menaruh teks penting hanya di pseudo-element.

## Best Practices

Utamakan class selector datar agar specificity rendah, gunakan sintaks dua titik dua untuk pseudo-element, dan selalu siapkan state :focus-visible.

## Referensi Belajar

- [MDN Web Docs: CSS Selectors](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_selectors)
- [Web Dev Simplified: Learn Every CSS Selector In 20 Minutes (English)](https://www.youtube.com/watch?v=l1mER1bV0N0)
- [Web Dev Simplified: Learn CSS Pseudo Elements In 8 Minutes (English)](https://www.youtube.com/watch?v=OtBpgtqrjyo)
- [Kevin Powell: CSS Selectors - beyond the very basics (English)](https://www.youtube.com/watch?v=a69OMEJXaJo)
