const formLogin = document.getElementById("formLogin");
const panel = document.getElementById("panel");
const daftar = document.getElementById("daftar");
const jumlah = document.getElementById("jumlah");
const statusEl = document.getElementById("status");
let password = "";

async function muatUcapan() {
  statusEl.textContent = "Memuat...";
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({ aksi: "list", password })
    });
    const data = await res.json();
    if (!data.ok) {
      statusEl.textContent = data.pesan;
      return;
    }

    formLogin.hidden = true;
    panel.hidden = false;
    jumlah.textContent = data.list.length
      ? data.list.length + " ucapan"
      : "Belum ada ucapan.";

    daftar.replaceChildren(...data.list.reverse().map((item) => {
      const li = document.createElement("li");
      li.textContent = item.ucapan; // textContent: aman dari kode HTML jahil
      const waktu = document.createElement("small");
      waktu.textContent = new Date(item.waktu).toLocaleString("id-ID");
      li.append(waktu);
      return li;
    }));
    statusEl.textContent = "";
  } catch (err) {
    statusEl.textContent = "Gagal memuat. Periksa URL di config.js dan internet.";
  }
}

formLogin.addEventListener("submit", (e) => {
  e.preventDefault();
  password = document.getElementById("password").value;
  muatUcapan();
});

document.getElementById("muatUlang").addEventListener("click", muatUcapan);