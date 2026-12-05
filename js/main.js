(function(){
const C=CONFIG,$=s=>document.querySelector(s);
document.querySelectorAll("[data-cfg]").forEach(e=>e.textContent=C[e.dataset.cfg]);
// सेवा कार्ड
const sv=$("#services-grid");
SERVICES.forEach(g=>{
  const sec=document.createElement("div");sec.className="cat";
  sec.innerHTML=`<h3>${g.cat}</h3><div class="cards"></div>`;
  g.items.forEach(i=>{
    const c=document.createElement("article");c.className="card";
    c.innerHTML=`<i data-lucide="${i.icon}"></i><h4>${i.t}</h4><p>${i.d}</p><button class="btn btn-wa" type="button">WhatsApp वर चौकशी</button>`;
    c.querySelector("button").onclick=()=>WA.open(WA.serviceMsg(i.t));
    sec.querySelector(".cards").append(c);
  });
  sv.append(sec);
});
// कागदपत्रे
const dg=$("#docs-list");
DOCS.forEach(d=>{dg.insertAdjacentHTML("beforeend",`<details><summary>${d.t}</summary><ul>${d.l.map(x=>`<li>${x}</li>`).join("")}</ul></details>`)});
// फॉर्म पर्याय
const sel=$("#f-service");
SERVICES.forEach(g=>g.items.forEach(i=>sel.insertAdjacentHTML("beforeend",`<option>${i.t}</option>`)));
// फोटो fallback
document.querySelectorAll("img.owner").forEach(im=>{im.src=C.OWNER_PHOTO;im.onerror=()=>{im.replaceWith(Object.assign(document.createElement("div"),{className:"ph",innerHTML:"<i data-lucide='user-round'></i><span>मालकाचा फोटो येथे येईल</span>"}));lucide.createIcons()}});
// WhatsApp बटणे
document.querySelectorAll("[data-wa]").forEach(b=>b.onclick=e=>{e.preventDefault();WA.open("नमस्कार, मला RTO व ऑनलाइन सेवांसंदर्भात माहिती हवी आहे.")});
// नकाशा / एजन्सी
const mp=$("#maps-link");C.MAPS_URL.startsWith("https://")?mp.href=C.MAPS_URL:mp.remove();
const ag=$("#agency");ag.textContent=C.AGENCY_NAME;C.AGENCY_URL.startsWith("https://")?ag.href=C.AGENCY_URL:ag.removeAttribute("href");
document.querySelectorAll(".agency-n").forEach(e=>e.textContent=C.AGENCY_NAME);
// फोन
const ph=$("#phone-link");/^\+?\d{10,15}$/.test(C.PHONE)?ph.href="tel:"+C.PHONE:ph.removeAttribute("href");
// मेनू
const mb=$("#menu-btn"),nl=$("#nav-links");
mb.onclick=()=>{const o=nl.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
nl.onclick=e=>{if(e.target.tagName==="A"){nl.classList.remove("open");mb.setAttribute("aria-expanded",false)}};
// फॉर्म (WhatsApp मार्गे — कोणताही सर्व्हर नाही)
$("#enq").onsubmit=e=>{
  e.preventDefault();
  const n=$("#f-name").value.trim(),m=$("#f-mob").value.trim(),s=sel.value,t=$("#f-msg").value.trim(),er=$("#f-err");
  const bad=n.length<2?"कृपया नाव लिहा.":!/^[6-9]\d{9}$/.test(m)?"कृपया १० अंकी योग्य मोबाईल नंबर लिहा.":!s?"कृपया सेवा निवडा.":"";
  er.textContent=bad;if(bad)return;
  WA.open(`नमस्कार, माझे नाव ${n}. मोबाईल: ${m}. मला ${s} सेवेसंदर्भात माहिती हवी आहे.${t?" "+t:""}`);
};
$("#demo-cta")&&($("#demo-cta").onclick=()=>WA.open("नमस्कार, मला Tuljai Motors वेबसाइट सुरू ठेवण्यासंदर्भात बोलायचे आहे."));
$("#year").textContent=new Date().getFullYear();
lucide.createIcons();
})();
