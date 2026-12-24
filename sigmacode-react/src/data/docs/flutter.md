# Flutter

## Sesi 1
### Dasar Dart & Struktur Widget
Flutter menggunakan bahasa Dart dan membangun seluruh UI dari widget yang tersusun seperti pohon.

```dart
import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      home: Scaffold(
        body: Center(child: Text('Halo Flutter')),
      ),
    );
  }
}
```

## Sesi 2
### Layout Dasar (Row, Column, Container)
Susun elemen secara vertikal dengan `Column`, horizontal dengan `Row`, dan atur jarak dengan `Padding` atau `SizedBox`.

```dart
Column(
  mainAxisAlignment: MainAxisAlignment.center,
  children: [
    const Text('Baris 1'),
    const SizedBox(height: 12),
    Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: const [
        Icon(Icons.code),
        SizedBox(width: 8),
        Text('SigmaCode'),
      ],
    ),
  ],
)
```

## Sesi 3
### StatefulWidget & State Lokal
Gunakan `StatefulWidget` dan `setState()` saat tampilan perlu diperbarui akibat interaksi pengguna.

```dart
class Counter extends StatefulWidget {
  const Counter({super.key});
  @override
  State<Counter> createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int angka = 0;

  @override
  Widget build(BuildContext context) {
    return ElevatedButton(
      onPressed: () => setState(() => angka++),
      child: Text('Klik: $angka'),
    );
  }
}
```

## Sesi 4
### Navigasi & ListView
Gunakan `ListView.builder` untuk daftar panjang yang efisien dan `Navigator.push` untuk berpindah halaman.

```dart
ListView.builder(
  itemCount: 10,
  itemBuilder: (context, index) {
    return ListTile(
      title: Text('Item $index'),
      onTap: () => Navigator.push(
        context,
        MaterialPageRoute(builder: (_) => const DetailPage()),
      ),
    );
  },
)
```

## Sesi 5
### HTTP & FutureBuilder
Ambil data API secara asinkron dengan `Future` dan tampilkan status loading/error memakai `FutureBuilder`.

```dart
FutureBuilder<String>(
  future: ambilData(),
  builder: (context, snapshot) {
    if (snapshot.connectionState == ConnectionState.waiting) {
      return const CircularProgressIndicator();
    }
    if (snapshot.hasError) {
      return Text('Error: ${snapshot.error}');
    }
    return Text(snapshot.data ?? '');
  },
)
```
