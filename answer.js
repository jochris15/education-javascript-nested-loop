//! NESTED LOOP

//! Contoh syntax nested loop
// for (let i = 0; i < 5; i++) {
//     for (let j = 0; j < 5; j++) {
//         console.log(`i: ${i}, j: ${j}`);
//     }
// }

//! Contoh penggunaan break dan continue dalam nested loop
//! Break
// for (let i = 1; i <= 10; i++) {
//     if (i % 2 === 0) {
//         console.log(`Angka genap ditemukan: ${i}`);
//         break; // Loop berhenti ketika angka genap pertama ditemukan
//     }
//     console.log(`Memeriksa angka: ${i}`);
// }

//! Continue
// for (let i = 1; i <= 10; i++) {
//     if (i % 2 === 0) {
//         continue; // Lewati iterasi jika angka genap
//     }
//     console.log(`Angka ganjil: ${i}`);
// }

//! 1. Buatlah tabel perkalian sederhana
// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= 5; j++) {
//         console.log(`${i} x ${j} = ${i * j}`);
//     }
//     console.log('---'); // Pemisah antar baris
// }

//! 2. Hitunglah jumlah huruf vokal dalam sebuah string

// const str = "Hello World";
// const vowels = "aeiouAEIOU";

// let count = 0;
// for (let i = 0; i < str.length; i++) {
//     for (let j = 0; j < vowels.length; j++) {
//         if (str[i] === vowels[j]) {
//             count++;
//         }
//     }
// }

// console.log(`Jumlah huruf vokal dalam string "${str}" adalah: ${count}`);

//! 3. Buatlah pola asteriks di terminal seperti dibawah
// Output:
// *
// **
// ***
// ****
// *****

// const rows = 5;
// for (let i = 1; i <= rows; i++) {
//     let stars = '';
//     for (let j = 1; j <= i; j++) {
//         stars += '*'; // Tambahkan bintang ke dalam string
//     }
//     console.log(stars); // Cetak bintang untuk setiap baris
// }



//! 4. Buatlah pola asteriks di terminal seperti dibawah
// Output:
// *****
// *****
// ***
// **
// *

// const rows = 5;
// for (let i = rows; i >= 1; i--) {
//     let stars = '';
//     for (let j = 1; j <= i; j++) {
//         stars += '*'; // Tambahkan bintang ke dalam string
//     }
//     console.log(stars); // Cetak bintang untuk setiap baris
// }

//! 5. Buatlah pola asteriks di terminal dengan baris 5 dan kolom 6
// const rows = 5
// const cols = 6
// for (let i = 1; i <= rows; i++) {
//     let stars = '';
//     for (let j = 1; j <= cols; j++) {
//         stars += '*'; // Tambahkan bintang ke dalam string
//     }
//     console.log(stars); // Cetak bintang untuk setiap baris
// }

//! 6 . Buatlah pola asteriks di terminal sehingga membentuk piramida dengan tinggi 5
// Output:
//     *
//    ***
//   *****
//  *******
// *********

// const rows = 5;
// for (let i = 1; i <= rows; i++) {
//     let stars = '';
//     // Tambahkan spasi sebelum bintang
//     for (let j = 1; j <= rows - i; j++) {
//         stars += ' ';
//     }

//     // Tambahkan bintang
//     for (let k = 1; k <= (2 * i - 1); k++) {
//         stars += '*';
//     }

//     console.log(stars); // Cetak bintang untuk setiap baris
// }

//! 7. Buatlah pola asteriks di terminal sehingga membentuk piramida terbalik dengan tinggi 5
// Output:
// *********
//  *******
//   *****
//    ***
//     *

// const rows = 5;
// for (let i = rows; i >= 1; i--) {
//     let stars = '';
//     // Tambahkan spasi sebelum bintang
//     for (let j = 1; j <= rows - i; j++) {
//         stars += ' ';
//     }

//     // Tambahkan bintang
//     for (let k = 1; k <= (2 * i - 1); k++) {
//         stars += '*';
//     }

//     console.log(stars); // Cetak bintang untuk setiap baris
// }

//! 8.  Buatlah pola bingkai terimnal dengan ukuran 5x5
// Output :
// *****
// *   *
// *   *
// *   *
// *****

// const size = 5;

// for (let i = 1; i <= size; i++) {
//     let row = '';
//     for (let j = 1; j <= size; j++) {
//         // Cek apakah berada di baris atau kolom pertama/terakhir
//         if (i === 1 || i === size || j === 1 || j === size) {
//             row += '*'; // Tambahkan bintang untuk bingkai
//         } else {
//             row += ' '; // Tambahkan spasi untuk bagian dalam
//         }
//     }
//     console.log(row); // Cetak setiap baris
// }

//! 9. Buat program untuk mencetak bilangan prima dari 1 sampai 50 menggunakan nested loop. Contoh output:
for (let num = 2; num <= 50; num++) {
    let isPrime = true;

    // Loop untuk memeriksa apakah angka memiliki faktor pembagi selain 1 dan dirinya sendiri
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            isPrime = false; // Jika ada faktor lain, bukan bilangan prima
            break;
        }
    }

    // Jika angka adalah bilangan prima, cetak angka tersebut
    if (isPrime) {
        console.log(num);
    }
}

//! 10. Buatlah program yang memeriksa semua angka dalam rentang 10 hingga 200, dan tampilkan angka-angka yang merupakan palindrome.
// for (let i = 10; i <= 200; i++) {
//     let originalNum = i;
//     let reversedNum = 0;

//     // Membalik angka
//     while (originalNum > 0) {
//         let digit = originalNum % 10; // Ambil digit terakhir
//         console.log(digit);

//         reversedNum = reversedNum * 10 + digit; // Tambahkan digit ke angka yang dibalik
//         originalNum = Math.floor(originalNum / 10); // Hapus digit terakhir
//     }

//     // Periksa apakah angka asli sama dengan angka yang dibalik
//     if (i === reversedNum) {
//         console.log(i); // Cetak angka palindrome
//     }
// }
