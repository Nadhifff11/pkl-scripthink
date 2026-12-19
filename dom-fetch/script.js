
let judul = document.getElementById("judul");
judul.textContent = "Belajar JavaScript";

let btnUbahJudul = document.getElementById("btnUbahJudul");
btnUbahJudul.addEventListener("click", function () {
    judul.textContent = "Judul Berhasil Diubah dengan DOM!";
    judul.style.color = "blue";
});

let tombol = document.getElementById("tombol");
let hasil = document.getElementById("hasil");

tombol.addEventListener("click", function () {
    hasil.textContent = "Tombol berhasil diklik!";
});

fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((data) => {
        console.log("Data dari .then():", data);
    })
    .catch((error) => {
        console.log("Terjadi kesalahan:", error);
    });

async function ambilData() {
    try {
        let response = await fetch("https://jsonplaceholder.typicode.com/users");
        let data = await response.json();
        console.log("Data dari async/await:", data);
    } catch (error) {
        console.log(error);
    }
}

ambilData();

document.getElementById("ambilData").addEventListener("click", async function () {
    let daftar = document.getElementById("daftar");
    daftar.innerHTML = "<p>Memuat data...</p>";

    try {
        let response = await fetch("https://jsonplaceholder.typicode.com/users");
        let data = await response.json();

        daftar.innerHTML = "";
        data.forEach((user) => {
            daftar.innerHTML += `<p>${user.name} (${user.email})</p>`;
        });
    } catch (error) {
        daftar.innerHTML = "<p>Gagal mengambil data dari API.</p>";
        console.log(error);
    }
});
