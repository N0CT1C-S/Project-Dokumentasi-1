# Python

## Sesi 1
### Dasar & Tipe Data
Python memiliki sintaks ringkas berbasis indentasi, cocok untuk otomasi, backend, keamanan siber, dan AI.

```python
nama = "Sabil"
umur = 16
aktif = True
print(f"{nama} - {umur} - {aktif}")
```

## Sesi 2
### Struktur Data & Loop
List, dict, dan tuple adalah struktur data inti Python. List comprehension mempermudah pembuatan list baru.

```python
user = {"nama": "Sabil", "role": "tkj"}
angka = [i * 2 for i in range(1, 5)]
print(user["nama"], angka)
```

## Sesi 3
### Fungsi & Lambda
Gunakan `def` untuk fungsi reusable dan nilai parameter default jika diperlukan.

```python
def hitung_luas(p, l=1):
    return p * l

kuadrat = lambda x: x * x
print(hitung_luas(5, 3), kuadrat(4))
```

## Sesi 4
### OOP & File Handling
Gunakan `with open(...)` agar file otomatis tertutup, dan `class` untuk memodelkan objek.

```python
class Server:
    def __init__(self, host, port=22):
        self.host = host
        self.port = port

    def info(self):
        return f"{self.host}:{self.port}"

with open("log.txt", "w") as f:
    f.write(Server("127.0.0.1", 8080).info())
```

## Sesi 5
### Error Handling & Async
Tangkap error dengan `try/except` dan jalankan tugas bersamaan dengan `asyncio`.

```python
import asyncio

async def tugas(nama):
    await asyncio.sleep(0.5)
    return f"{nama} selesai"

async def main():
    try:
        hasil = await asyncio.gather(tugas("scan"), tugas("log"))
        print(hasil)
    except Exception as e:
        print(e)

asyncio.run(main())
```
