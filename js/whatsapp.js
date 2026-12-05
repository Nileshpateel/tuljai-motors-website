window.WA = {
  ok(){const n=CONFIG.WHATSAPP_NUMBER;return /^\d{10,15}$/.test(n)},
  link(msg){return this.ok()?`https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`:null},
  serviceMsg(s){return `नमस्कार, मला ${s} सेवेसंदर्भात माहिती हवी आहे. कृपया मार्गदर्शन करावे.`},
  open(msg){const u=this.link(msg);if(!u){alert("WhatsApp नंबर अजून कॉन्फिगर केलेला नाही. js/config.js मध्ये WHATSAPP_NUMBER भरा.");return}window.open(u,"_blank","noopener")}
};
