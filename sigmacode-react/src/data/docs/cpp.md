# C++

## Sesi 1
### Dasar & Tipe Data
C++ adalah bahasa terkompilasi berkinerja tinggi untuk sistem, game engine, dan aplikasi berat.

```cpp
#include <iostream>
#include <string>

int main() {
    int umur = 16;
    double nilai = 95.5;
    std::string nama = "Sabil";
    std::cout << nama << " - " << umur << " - " << nilai << std::endl;
    return 0;
}
```

## Sesi 2
### Kontrol Alur & Fungsi
Percabangan `if/else`, perulangan `for`, dan pembuatan fungsi dengan tipe kembalian eksplisit.

```cpp
#include <iostream>

int tambah(int a, int b) {
    return a + b;
}

int main() {
    for (int i = 1; i <= 3; i++) {
        if (i % 2 == 0) {
            std::cout << tambah(i, 10) << "\n";
        }
    }
    return 0;
}
```

## Sesi 3
### Pointer & Reference
Pointer menyimpan alamat memori (`*` dan `&`), sedangkan reference adalah alias langsung ke variabel.

```cpp
#include <iostream>

void gandakan(int& x) {
    x *= 2;
}

int main() {
    int angka = 5;
    int* ptr = &angka;
    gandakan(*ptr);
    std::cout << angka << "\n";
    return 0;
}
```

## Sesi 4
### OOP (Class & Object)
Enkapsulasi data dan perilaku di dalam `class` menggunakan modifier `private` dan `public`.

```cpp
#include <iostream>
#include <string>

class User {
private:
    std::string nama;
public:
    User(std::string n) : nama(n) {}
    void sapa() const {
        std::cout << "Halo, " << nama << "\n";
    }
};

int main() {
    User u("Sabil");
    u.sapa();
    return 0;
}
```

## Sesi 5
### STL Vector & Smart Pointer
Gunakan `std::vector` untuk array dinamis dan `std::unique_ptr` untuk manajemen memori aman tanpa `delete` manual.

```cpp
#include <iostream>
#include <memory>
#include <vector>

int main() {
    std::vector<int> data = {1, 2, 3};
    data.push_back(4);
    auto ptr = std::make_unique<int>(99);
    std::cout << data.size() << " - " << *ptr << "\n";
    return 0;
}
```
