// GANTI dengan nomor WhatsApp ProCard: kode negara 62, tanpa tanda +, spasi, atau strip.
const PROCARD_WHATSAPP = "6285899398418";
const text = "Halo ProCard, saya tertarik memesan kartu nama digital. Boleh minta informasi lebih lanjut?";
const valid = /^\d{10,15}$/.test(PROCARD_WHATSAPP) && !PROCARD_WHATSAPP.includes("X");
document.querySelectorAll(".wa").forEach(a => {
  a.href = valid
    ? `https://wa.me/${PROCARD_WHATSAPP}?text=${encodeURIComponent(text)}`
    : `https://wa.me/?text=${encodeURIComponent(text + " (Nomor WhatsApp ProCard belum dicantumkan.)")}`;
});
