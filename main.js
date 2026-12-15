// =============== Utilidades ===============
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const el = (tag, cls, html) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
};

// =============== Pantalla de arranque ===============
function boot() {
  const lines = [
    "[  OK  ] Cargando currículum...",
    "[  OK  ] Cargando módulos: html, css, javascript",
    "[  OK  ] Servidor: Raspberry Pi · Docker · nginx",
    "[  OK  ] Perfil de " + CV.nombre + " cargado",
    "",
    ">> Bienvenido."
  ];
  const pre = $("#bootText");
  const box = $("#boot");
  let i = 0;
  const t = setInterval(() => {
    pre.textContent += lines[i++] + "\n";
    if (i >= lines.length) { clearInterval(t); setTimeout(() => box.classList.add("hide"), 450); }
  }, 200);
  box.addEventListener("click", () => box.classList.add("hide"));
}

// =============== Rellenar contenido desde data.js ===============
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const badge = (estado) => `<span class="badge ${/producci/i.test(estado) ? "prod" : ""}">${esc(estado)}</span>`;
const bullets = (arr) => `<ul class="bullets">${arr.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`;

function render() {
  $("#name").textContent = CV.nombre;
  $("#avatar").textContent = CV.iniciales;
  $("#about").textContent = CV.sobreMi;

  CV.stats.forEach((s) =>
    $("#stats").appendChild(el("div", "stat", `<b data-count="${s.valor}">0</b><span>${esc(s.label)}</span>`)));

  CV.contacto.forEach((c) => {
    const val = c.link ? `<a href="${c.link}" target="_blank" rel="noopener">${esc(c.valor)}</a>` : `<em>${esc(c.valor)}</em>`;
    $("#contact").appendChild(el("li", "", `<small>${esc(c.tipo)}</small>${val}`));
  });

  // Proyectos: tarjeta resumida; el detalle se abre al dar clic
  CV.proyectos.forEach((p, i) => {
    const c = el("button", "card project",
      `<div class="project-top"><h4>${esc(p.titulo)}</h4>${badge(p.estado)}</div>
       <p class="sub">${esc(p.subtitulo)}</p>
       <div class="tech">${p.tech.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
       <span class="more">Ver detalles →</span>`);
    c.style.setProperty("--i", i);
    c.addEventListener("click", () => openProject(i));
    $("#projects").appendChild(c);
  });
  if (CV.otrosProyectos && CV.otrosProyectos.length) {
    $("#others").innerHTML = `<b>Otros proyectos:</b> ${CV.otrosProyectos.map(esc).join(" · ")}`;
  }

  CV.experiencia.forEach((x, i) => {
    const c = el("div", "tl-item card",
      `<small>${esc(x.periodo)}</small><h4>${esc(x.puesto)}</h4><em>${esc(x.empresa)}</em>${bullets(x.puntos)}`);
    c.style.setProperty("--i", i);
    $("#timeline").appendChild(c);
  });

  CV.habilidades.forEach((h, i) => {
    const c = el("div", "card skill-cat",
      `<h4>${esc(h.categoria)}</h4><div class="chips">${h.items.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>`);
    c.style.setProperty("--i", i);
    $("#skillsGrid").appendChild(c);
  });
}

// =============== Detalle de proyecto ===============
function openProject(i) {
  const p = CV.proyectos[i];
  $("#modalBody").innerHTML =
    `${badge(p.estado)}<h3>${esc(p.titulo)}</h3><p class="sub">${esc(p.subtitulo)}</p>
     <div class="tech">${p.tech.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
     ${bullets(p.puntos)}
     ${p.link ? `<a class="link" href="${p.link}" target="_blank" rel="noopener">Visitar ${esc(p.link.replace(/^https?:\/\//, ""))} ↗</a>` : ""}`;
  $("#modal").classList.add("open");
  $("#modal").setAttribute("aria-hidden", "false");
}
function closeProject() {
  $("#modal").classList.remove("open");
  $("#modal").setAttribute("aria-hidden", "true");
}
const modalOpen = () => $("#modal").classList.contains("open");

// =============== Pestañas (en vez de scroll) ===============
function tabs() {
  const order = [...$$(".tab")].map((t) => t.dataset.tab);
  let current = 0;

  function show(idx) {
    closeProject();
    current = (idx + order.length) % order.length;
    const name = order[current];
    $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === "view-" + name));

    if (name === "terminal") setTimeout(() => $("#termInput").focus(), 300);
  }

  $$(".tab").forEach((t, i) => t.addEventListener("click", () => show(i)));

  // Teclado: flechas y números 1-4
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") return closeProject();
    if (modalOpen() || document.activeElement === $("#termInput")) return;
    if (e.key === "ArrowRight") show(current + 1);
    if (e.key === "ArrowLeft") show(current - 1);
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= order.length) show(n - 1);
  });

  // Rueda del mouse también cambia de sección
  let lock = false;
  $(".views").addEventListener("wheel", (e) => {
    const v = $(".view.active");
    const atEdge = v.scrollHeight <= v.clientHeight + 2;
    if (!atEdge || modalOpen() || lock || Math.abs(e.deltaY) < 20) return;
    lock = true;
    show(current + (e.deltaY > 0 ? 1 : -1));
    setTimeout(() => (lock = false), 700);
  }, { passive: true });

  // Deslizar en celular
  let x0 = null;
  $(".views").addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  $(".views").addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 60) show(current + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  show(0);
}

// =============== Texto que se escribe solo ===============
function typer() {
  const span = $("#typed");
  let r = 0, c = 0, del = false;
  (function tick() {
    const w = CV.roles[r];
    span.textContent = w.slice(0, c);
    if (!del && c < w.length) c++;
    else if (del && c > 0) c--;
    else if (!del) { del = true; return setTimeout(tick, 1500); }
    else { del = false; r = (r + 1) % CV.roles.length; }
    setTimeout(tick, del ? 40 : 90);
  })();
}

function counters() {
  $$("[data-count]").forEach((node) => {
    const end = +node.dataset.count;
    let n = 0;
    const step = Math.max(1, Math.ceil(end / 40));
    const t = setInterval(() => {
      n = Math.min(end, n + step);
      node.textContent = n;
      if (n === end) clearInterval(t);
    }, 35);
  });
}

// =============== Tarjetas con inclinación 3D ===============
function tilt() {
  $$(".project").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
    });
    card.addEventListener("mouseleave", () => (card.style.transform = ""));
  });
}

// =============== Partículas conectadas al mouse (fondo) ===============
function particles() {
  const cv = $("#particles");
  const ctx = cv.getContext("2d");
  let W, H, pts;
  const count = () => Math.min(90, Math.floor((innerWidth * innerHeight) / 18000));
  const mouse = { x: -999, y: -999 };

  function init() {
    W = cv.width = innerWidth;
    H = cv.height = innerHeight;
    pts = Array.from({ length: count() }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4
    }));
  }
  addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  addEventListener("mouseout", () => { mouse.x = mouse.y = -999; });

  function draw() {
    const color = getComputedStyle(document.body).getPropertyValue("--neon").trim();
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = ctx.strokeStyle = color;
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.fillRect(p.x, p.y, 2, 2);
    }
    ctx.lineWidth = 0.4;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) {
          ctx.globalAlpha = 1 - d / 120;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < 170) {
        ctx.globalAlpha = 1 - dm / 170;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  addEventListener("resize", init);
  init(); draw();
}

function cursorGlow() {
  const g = $("#cursorGlow");
  addEventListener("mousemove", (e) => { g.style.left = e.clientX + "px"; g.style.top = e.clientY + "px"; });
}

// =============== Terminal interactiva ===============
function terminal() {
  const body = $("#termBody");
  const input = $("#termInput");
  const print = (txt, cls = "") => {
    const line = el("div", cls);
    line.textContent = txt;
    body.appendChild(line);
    body.scrollTop = body.scrollHeight;
  };
  const goTab = (name) => { $(`.tab[data-tab="${name}"]`).click(); return `Abriendo ${name}...`; };

  const cmds = {
    ayuda: () => "Comandos: perfil, proyectos, proyecto <n>, experiencia, habilidades, contacto, ir <sección>, tema, limpiar",
    perfil: () => CV.perfil,
    proyectos: () => CV.proyectos.map((p, i) => `${i + 1}. ${p.titulo} — ${p.estado}`).join("\n") + "\n(usa: proyecto 1)",
    proyecto: (n) => {
      const p = CV.proyectos[(parseInt(n, 10) || 0) - 1];
      return p ? `${p.titulo} — ${p.estado}\n` + p.puntos.map((x) => "  • " + x).join("\n") : "uso: proyecto 1";
    },
    experiencia: () => CV.experiencia.map((x) => `▸ ${x.puesto} · ${x.empresa} (${x.periodo})\n` + x.puntos.map((p) => "  • " + p).join("\n")).join("\n"),
    habilidades: () => CV.habilidades.map((h) => `${h.categoria.padEnd(20, ".")} ${h.items.join(", ")}`).join("\n"),
    contacto: () => CV.contacto.map((c) => `${c.tipo}: ${c.valor}`).join("\n"),
    ir: (arg) => (arg && $(`.tab[data-tab="${arg}"]`) ? goTab(arg) : "uso: ir proyectos | experiencia | habilidades"),
    fecha: () => new Date().toString(),
    tema: () => { document.body.classList.toggle("alt"); return "Tema cambiado."; },
    limpiar: () => { body.innerHTML = ""; return null; }
  };


  print("CV de " + CV.nombre + " — escribe 'ayuda' para ver los comandos.", "ok");
  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const raw = input.value.trim().toLowerCase();
    input.value = "";
    if (!raw) return;
    print("$ " + raw);
    const [cmd, arg] = raw.split(/\s+/);
    const fn = cmds[cmd];
    const out = fn ? fn(arg) : `comando no encontrado: ${cmd}`;
    if (out !== null) print(out, fn ? "ok" : "err");
  });
}

// =============== Reloj y tema ===============
function clock() {
  const c = $("#clock");
  const upd = () => (c.textContent = new Date().toLocaleTimeString("es-MX"));
  upd(); setInterval(upd, 1000);
}
function theme() {
  $("#themeBtn").addEventListener("click", () => document.body.classList.toggle("alt"));
}

// =============== Arranque ===============
document.addEventListener("DOMContentLoaded", () => {
  boot();
  render();
  $("#modalClose").addEventListener("click", closeProject);
  $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeProject(); });
  tabs();
  typer();
  counters();
  particles();
  cursorGlow();
  terminal();
  clock();
  theme();
});
