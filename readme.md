# NESTED LOOP
Nested loop dalam javascript sering digunakan untuk memecahkan masalah terutama jika struktur datanya kompleks. Nested loop sangat berguna nanti ketika kita mempelajari tentang array multidimensi. 

Contoh dasar syntax nested loop : 
```js
for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
        console.log(`i: ${i}, j: ${j}`);
    }
}

// setiap iterasi dari loop pertama (i) akan menjalankan seluruh iterasi dari loop kedua (j).
// i jalan 1x , j jalan 5x
```

## Break and Continue in Nested Loop
Karena loop kita sudah semakin kompleks, kita juga bisa menggunakan `break` dan `continue` untuk mengontrol alur eksekusi loop. 
- Break : digunakan untuk menghentikan loop sepenuhnya.
```js
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(`Angka genap ditemukan: ${i}`);
        break; // Loop berhenti ketika angka genap pertama ditemukan
    }
    console.log(`Memeriksa angka: ${i}`);
}
```

- Continue : digunakan untuk melewati iterasi tertentu dan melanjutkan ke iterasi berikutnya.
```js
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        continue; // Lewati iterasi jika angka genap
    }
    console.log(`Angka ganjil: ${i}`);
}
```