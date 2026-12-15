
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

const infoModal = document.getElementById("infoModal");
const btnLogin = document.getElementById("btnLogin");
const btnDaftar = document.getElementById("btnDaftar");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalForm = document.getElementById("modalForm");

btnLogin.addEventListener("click", () => {
    modalTitle.textContent = "Masuk ke RuangSMK";
    modalDesc.textContent = "Silakan masukkan akun siswa atau guru Anda.";
    infoModal.style.display = "flex";
});

btnDaftar.addEventListener("click", () => {
    modalTitle.textContent = "Daftar Akun RuangSMK";
    modalDesc.textContent = "Daftarkan sekolah atau akun siswa Anda secara gratis.";
    infoModal.style.display = "flex";
});

closeModal.addEventListener("click", () => {
    infoModal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === infoModal) {
        infoModal.style.display = "none";
    }
});

modalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Simulasi berhasil! Ini adalah versi replika statis RuangSMK.");
    infoModal.style.display = "none";
    modalForm.reset();
});