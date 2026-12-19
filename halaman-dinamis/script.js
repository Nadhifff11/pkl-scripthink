
const inputNilai = document.getElementById("inputNilai");
const btnCekNilai = document.getElementById("btnCekNilai");
const hasilNilai = document.getElementById("hasilNilai");

btnCekNilai.addEventListener("click", function () {
    const nilai = Number(inputNilai.value);

    if (inputNilai.value === "") {
        hasilNilai.textContent = "Silakan masukkan nilai terlebih dahulu.";
        return;
    }

    if (nilai >= 75) {
        hasilNilai.textContent = `Nilai ${nilai}: Lulus (KKM 75 terpenuhi).`;
    } else {
        hasilNilai.textContent = `Nilai ${nilai}: Belum Lulus (di bawah KKM 75).`;
    }
});

const inputCari = document.getElementById("inputCari");
const btnMuatData = document.getElementById("btnMuatData");
const statusData = document.getElementById("statusData");
const daftarPengguna = document.getElementById("daftarPengguna");

let semuaPengguna = [];

function tampilkanDaftar(dataList) {
    daftarPengguna.innerHTML = "";

    if (dataList.length === 0) {
        daftarPengguna.innerHTML = "<li>Data tidak ditemukan.</li>";
        return;
    }

    dataList.forEach(function (user) {
        const li = document.createElement("li");
        li.textContent = `${user.name} — ${user.email} (${user.address.city})`;
        daftarPengguna.appendChild(li);
    });
}

async function ambilPengguna() {
    statusData.textContent = "Mengambil data dari API...";
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();
        semuaPengguna = data;

        statusData.textContent = `Berhasil memuat ${semuaPengguna.length} data pengguna.`;
        tampilkanDaftar(semuaPengguna);
    } catch (error) {
        statusData.textContent = "Gagal memuat data. Periksa koneksi internet.";
        console.log(error);
    }
}

ambilPengguna();

btnMuatData.addEventListener("click", ambilPengguna);

inputCari.addEventListener("input", function () {
    const kataKunci = inputCari.value.toLowerCase();
    const hasilFilter = semuaPengguna.filter(function (user) {
        return user.name.toLowerCase().includes(kataKunci);
    });
    tampilkanDaftar(hasilFilter);
});
