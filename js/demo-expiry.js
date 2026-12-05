/* प्रात्यक्षिक कालमर्यादा — फक्त DEMO साठी. हे सुरक्षित सबस्क्रिप्शन नियंत्रण नाही:
   ब्राउझर स्टोरेज/कोड बदलून टाळता येते. उत्पादन आवृत्तीत सर्व्हर-साइड तपासणी वापरा. */
(function(){
  const C=CONFIG; if(!C.DEMO_MODE) return;
  const KEY="tuljai_demo_start";
  if(location.search.includes("demo_reset")) localStorage.removeItem(KEY);
  let start=Date.parse(C.DEMO_START_TIME);
  if(isNaN(start)){start=+localStorage.getItem(KEY); if(!start){start=Date.now();localStorage.setItem(KEY,start)}}
  const end=start+C.DEMO_DURATION_HOURS*3600e3, $=id=>document.getElementById(id);
  const wm=$("demo-badge"), bar=$("demo-banner"); if(wm)wm.hidden=false; if(bar)bar.hidden=false;
  const p=n=>String(n).padStart(2,"0");
  function tick(){
    const r=end-Date.now();
    if(r<=0){expire();return}
    const s=Math.floor(r/1e3);
    $("cd-d").textContent=p(Math.floor(s/86400));$("cd-h").textContent=p(Math.floor(s%86400/3600));
    $("cd-m").textContent=p(Math.floor(s%3600/60));$("cd-s").textContent=p(s%60);
  }
  function expire(){
    clearInterval(t); $("demo-expired").hidden=false; document.body.classList.add("demo-locked");
    const m=$("site-main"); if(m) m.setAttribute("inert","");
    document.querySelectorAll(".nav,.footer,#demo-banner").forEach(e=>e.setAttribute("inert",""));
  }
  const t=setInterval(tick,1000); tick();
})();
