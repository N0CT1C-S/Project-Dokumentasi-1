# Golang

## Sesi 1
### Dasar & Tipe Data
Go adalah bahasa terkompilasi buatan Google yang cepat, ringan, dan fokus pada concurrency serta backend cloud.

```go
package main

import "fmt"

func main() {
    nama := "Sabil"
    umur := 16
    fmt.Printf("%s - %d\n", nama, umur)
}
```

## Sesi 2
### Control Flow & Fungsi
Go mendukung multiple return values yang umum dipakai untuk mengembalikan hasil sekaligus `error`.

```go
package main

import (
    "errors"
    "fmt"
)

func bagi(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("tidak bisa dibagi nol")
    }
    return a / b, nil
}

func main() {
    hasil, err := bagi(10, 2)
    if err != nil {
        fmt.Println(err)
        return
    }
    fmt.Println(hasil)
}
```

## Sesi 3
### Slice, Map & Struct
Struct menggantikan class di Go, sementara slice dan map dipakai untuk menyimpan koleksi dinamis.

```go
package main

import "fmt"

type User struct {
    Nama string
    Aktif bool
}

func main() {
    users := []User{{Nama: "Sabil", Aktif: true}}
    config := map[string]string{"env": "prod"}
    fmt.Println(users[0].Nama, config["env"])
}
```

## Sesi 4
### Interface & Method
Method ditempelkan ke struct lewat receiver. Interface di Go diimplementasikan secara implisit.

```go
package main

import "fmt"

type Sapa interface {
    Halo() string
}

type Orang struct {
    Nama string
}

func (o Orang) Halo() string {
    return "Halo, " + o.Nama
}

func main() {
    var s Sapa = Orang{Nama: "Sabil"}
    fmt.Println(s.Halo())
}
```

## Sesi 5
### Goroutine & Channel
Goroutine menjalankan fungsi secara konkuren dengan biaya memori sangat kecil, berkomunikasi lewat channel.

```go
package main

import "fmt"

func kerja(ch chan string) {
    ch <- "selesai"
}

func main() {
    ch := make(chan string)
    go kerja(ch)
    fmt.Println(<-ch)
}
```
