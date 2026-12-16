
console.log("=== A. Loop (for, while, do...while) ===");
for (let i = 1; i <= 5; i++) {
    console.log("Angka:", i);
}

let hitungWhile = 1;
while (hitungWhile <= 3) {
    console.log("While ke-", hitungWhile);
    hitungWhile++;
}

let hitungDoWhile = 1;
do {
    console.log("Do...while ke-", hitungDoWhile);
    hitungDoWhile++;
} while (hitungDoWhile <= 2);

console.log("\n=== B. Array ===");
let buah = ["Apel", "Jeruk", "Mangga"];
console.log("Indeks 0:", buah[0]);
console.log("Indeks 1:", buah[1]);
console.log("Indeks 2:", buah[2]);

console.log("\n=== C. Object ===");
let siswa = {
    nama: "Budi",
    umur: 18,
    kelas: "XII PPLG"
};
console.log("Nama:", siswa.nama);
console.log("Umur:", siswa.umur);
console.log("Kelas:", siswa.kelas);

console.log("\n=== D. Function ===");
function sapa() {
    console.log("Halo, selamat belajar!");
}

sapa();
sapa();

function tambah(a, b) {
    return a + b;
}

let hasil = tambah(10, 5);
console.log("Hasil tambah (10 + 5):", hasil);
