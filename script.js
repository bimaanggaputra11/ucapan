const form = document.getElementById("formUcapan");
const input = document.getElementById("ucapan");
const tombol = document.getElementById("tombol");
const statusEl = document.getElementById("status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const ucapan = input.value.trim();
  if (!ucapan) {
    statusEl.textContent = "Ucapan masih kosong.";
    return;
  }

  tombol.disabled = true;
  statusEl.textContent = "Mengirim...";

  try {
    // Tanpa header Content-Type agar tidak terkena blokir CORS di Apps Script
    const res = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({ aksi: "kirim", ucapan })
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.pesan);
    form.reset();
    statusEl.textContent = "Ucapan terkirim. Terima kasih!";
  } catch (err) {
    statusEl.textContent = "Gagal mengirim. Periksa internet lalu coba lagi.";
  } finally {
    tombol.disabled = false;
  }
});