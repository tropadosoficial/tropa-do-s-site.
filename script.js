(() => {
  const cfg = window.TROPA_CONFIG || {};
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  menuButton?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "×" : "☰";
  });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open"); menuButton?.setAttribute("aria-expanded", "false");
    if (menuButton) menuButton.textContent = "☰";
  }));

  const countdown = document.getElementById("countdown");
  if (cfg.eventDate && countdown) {
    const target = new Date(cfg.eventDate).getTime();
    if (!Number.isNaN(target)) {
      countdown.innerHTML = '<div class="count-numbers"><div><b id="days">00</b><small>DIAS</small></div><div><b id="hours">00</b><small>HORAS</small></div><div><b id="minutes">00</b><small>MIN</small></div><div><b id="seconds">00</b><small>SEG</small></div></div>';
      const tick = () => {
        const diff = target - Date.now();
        if (diff <= 0) { countdown.innerHTML = '<span class="soon">É HOJE!</span>'; return; }
        const values = {days:Math.floor(diff/86400000),hours:Math.floor(diff/3600000)%24,minutes:Math.floor(diff/60000)%60,seconds:Math.floor(diff/1000)%60};
        Object.entries(values).forEach(([id,n]) => { const el=document.getElementById(id); if(el) el.textContent=String(n).padStart(2,"0"); });
      };
      tick(); window.setInterval(tick,1000);
    }
  }

  document.querySelectorAll(".ticket-link").forEach(link => {
    if (cfg.symplaUrl) { link.href = cfg.symplaUrl; link.target="_blank"; link.rel="noopener"; link.classList.remove("button-disabled"); link.removeAttribute("aria-disabled"); link.innerHTML = 'COMPRAR INGRESSO <span>↗</span>'; }
    else { link.href="#ingressos"; link.classList.add("button-disabled"); link.setAttribute("aria-disabled","true"); if(link.classList.contains("button")) link.textContent="INGRESSOS EM BREVE"; }
  });

  document.querySelectorAll("[data-link]").forEach(a => {
    const key=a.dataset.link; let url=cfg[key] || "";
    if(key==="whatsapp" && url) url = "https://wa.me/"+url.replace(/\D/g,"");
    if(url){a.href=url;a.classList.remove("disabled");}
    else {a.href="#contato";a.addEventListener("click",e=>e.preventDefault());a.style.opacity=".45";a.title="Link ainda não configurado";}
  });
  document.querySelectorAll("[data-info]").forEach(el => {
    const value=cfg.info?.[el.dataset.info];
    if(value) el.textContent=value;
  });
})();