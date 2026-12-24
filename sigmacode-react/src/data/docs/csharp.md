# C#

## Sesi 1
### Dasar & Tipe Data
C# berjalan di ekosistem .NET dan banyak dipakai untuk backend API, aplikasi desktop, dan game Unity.

```csharp
using System;

class Program {
    static void Main() {
        string nama = "Sabil";
        int umur = 16;
        Console.WriteLine($"{nama} ({umur})");
    }
}
```

## Sesi 2
### Kontrol Alur & Method
Gunakan `for`, `foreach`, dan method statis atau instance untuk membagi logika program.

```csharp
using System;

class Program {
    static int Kali(int a, int b) => a * b;

    static void Main() {
        int[] angka = { 1, 2, 3 };
        foreach (int n in angka) {
            Console.WriteLine(Kali(n, 2));
        }
    }
}
```

## Sesi 3
### OOP & Property
C# menyediakan auto-implemented property (`get; set;`) untuk enkapsulasi yang ringkas.

```csharp
using System;

class Akun {
    public string Nama { get; set; }
    public int Saldo { get; private set; }

    public Akun(string nama, int saldo) {
        Nama = nama;
        Saldo = saldo;
    }

    public void TopUp(int jumlah) => Saldo += jumlah;
}
```

## Sesi 4
### Koleksi & LINQ
LINQ memungkinkan filtering dan transformasi data langsung pada koleksi seperti `List<T>`.

```csharp
using System;
using System.Collections.Generic;
using System.Linq;

class Program {
    static void Main() {
        var angka = new List<int> { 3, 7, 10, 15, 2 };
        var besar = angka.Where(x => x >= 7).OrderBy(x => x).ToList();
        Console.WriteLine(string.Join(", ", besar));
    }
}
```

## Sesi 5
### Async / Await
Gunakan `async` dan `await` dengan `Task` agar operasi I/O tidak memblokir thread utama.

```csharp
using System;
using System.Threading.Tasks;

class Program {
    static async Task<string> AmbilData() {
        await Task.Delay(500);
        return "Selesai";
    }

    static async Task Main() {
        Console.WriteLine(await AmbilData());
    }
}
```
