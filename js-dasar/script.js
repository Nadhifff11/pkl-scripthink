let nama = "Nadhif";
let umur = 18;
const sekolah = "SMK (XII PPLG 2)";

console.log("=== A. Variabel ===");
console.log("Nama:", nama);
console.log("Umur:", umur);
console.log("Sekolah:", sekolah);

let namaSiswa = "Budi";       // String
let nilaiUjian = 90;          // Number
let lulus = true;             // Boolean
let alamat;                   // Undefined
let catatan = null;           // Null

console.log("\n=== B. Tipe Data ===");
console.log("String:", namaSiswa);
console.log("Number:", nilaiUjian);
console.log("Boolean:", lulus);
console.log("Undefined:", alamat);
console.log("Null:", catatan);

let a = 10;
let b = 5;

console.log("\n=== C. Operator Aritmatika ===");
console.log("Penjumlahan (a + b):", a + b);
console.log("Pengurangan (a - b):", a - b);
console.log("Perkalian (a * b):", a * b);
console.log("Pembagian (a / b):", a / b);
console.log("Sisa bagi (a % b):", a % b);

let nilai = 85;

console.log("\n=== D. Kondisi (Conditional) ===");
console.log("Nilai:", nilai);

if (nilai >= 75) {
    console.log("Hasil: Lulus");
} else {
    console.log("Hasil: Tidak Lulus");
}