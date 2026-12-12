// =============== Utilidades ===============
const $ = (s) => document.querySelector(s);
const el = (tag, cls, html) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
};

// =============== Pantalla de arranque ===============
function boot() {
  const lines = [
    "[  OK  ] Iniciando núcleo CV v2.0...",
    "[  OK  ] Cargando módulos: html, css, javascript",
    "[  OK  ] Conectando con Raspberry Pi...",
    "[  OK  ] Sincronizando repositorio git",
    "[  OK  ] Perfil de " + CV.nombre + " cargado",
    "",
    ">> Bienvenido."
  ];
  const pre = $("#bootText");
  let i = 0;
  const timer = setInterval(() => {
    pre.textContent += lines[i] + "\n";
    i++;
    if (i >= lines.length) {
      clearInterval(timer);
      setTimeout(() => $("#boot").classList.add("hide"), 500);
    }
  }, 220);
  $("#boot").addEventListener("click", () => $("#boot").classList.add("hide"));
}

// =============== Rellenar contenido ===============
function render() {
  $("#name").textContent = CV.nombre;
  $("#name").dataset.text = CV.nombre;
  $("#avatar").textContent = CV.iniciales;
  $("#about").textContent = CV.sobreMi;

  CV.stats.forEach((s) => {
    const d = el("div", "stat", `<b data-count="${s.valor}">0</b><span>${s.label}</span>`);
    $("#stats").appendChild(d);
  });

  CV.skills.forEach((s) => {
    const c = el("div", "card reveal",
      `<div class="skill-head"><span>${s.nombre}</span><b>${s.nivel}%</b></div>
       <div class="bar"><i data-w="${s.nivel}"></i></div>`);
    $("#skillsGrid").appendChild(c);
  });

  CV.tags.forEach((t) => $("#tags").appendChild(el("span", "tag", t)));

  CV.experiencia.forEach((x) => {
    $("#timeline").appendChild(el("div", "tl-item card reveal",
      `<small>${x.periodo}</small><h4>${x.puesto}</h4><em>${x.empresa}</em><p>${x.descripcion}</p>`));
  });

  CV.proyectos.forEach((p) => {
    $("#projects").appendChild(el("div", "card project reveal",
      `<h4>${p.titulo}</h4><p>${p.descripcion}</p>
       <div class="tech">${p.tech.map((t) => `<span>${t}</span>`).join("")}</div>
       <a href="${p.link}" target="_blank" rel="noopener">Ver código ▸</a>`));
  });

  CV.contacto.forEach((c) => {
    const val = c.link ? `<a href="${c.link}" target="_blank" rel="noopener">${c.valor}</a>` : c.valor;
    $("#contact").appendChild(el("div", "card", `<small>${c.tipo}</small><p>${val}</p>`));
  });
}

// =============== Texto que se escribe solo ===============
function typer() {
  const span = $("#typed");
  let r = 0, c = 0, deleting = false;
  (function tick() {
    const word = CV.roles[r];
    span.textContent = word.slice(0, c);
    if (!deleting && c < word.length) c++;
    else if (deleting && c > 0) c--;
    else if (!deleting) { deleting = true; return setTimeout(tick, 1500); }
    else { deleting = false; r = (r + 1) % CV.roles.length; }
    setTimeout(tick, deleting ? 40 : 90);
  })();
}

// =============== Aparición al hacer scroll ===============
function observe() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      e.target.querySelectorAll(".bar i").forEach((b) => (b.style.width = b.dataset.w + "%"));
      e.target.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll(".reveal").forEach((r) => io.observe(r));
}

function countUp(node) {
  const end = +node.dataset.count;
  let n = 0;
  const step = Math.max(1, Math.ceil(end / 40));
  const t = setInterval(() => {
    n = Math.min(end, n + step);
    node.textContent = n + (n === end ? "+" : "");
    if (n === end) clearInterval(t);
  }, 35);
}

// =============== Tarjetas con inclinación 3D ===============
function tilt() {
  document.querySelectorAll(".project").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
    });
    card.addEventListener("mouseleave", () => (card.style.transform = ""));
  });
}

// =============== Partículas conectadas ===============
function particles() {
  const cv = $("#particles");
  const ctx = cv.getContext("2d");
  let W, H, pts;
  // Menos partículas en pantallas chicas (y en la Raspberry, que agradece)
  const count = () => Math.min(90, Math.floor((innerWidth * innerHeight) / 18000));

  function init() {
    W = cv.width = innerWidth;
    H = cv.height = innerHeight;
    pts = Array.from({ length: count() }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4
    }));
  }
  const mouse = { x: -999, y: -999 };
  addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });

  function draw() {
    const color = getComputedStyle(document.body).getPropertyValue("--neon").trim();
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.fillStyle = color;
      ctx.fillRect(p.x, p.y, 2, 2);
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) {
          ctx.strokeStyle = color;
          ctx.globalAlpha = 1 - d / 120;
          ctx.lineWidth = 0.4;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const dm = Math.hypot(pts[i].x - mouse.x, pts[i].y - mouse.y);
      if (dm < 160) {
        ctx.globalAlpha = 1 - dm / 160;
        ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(draw);
  }
  addEventListener("resize", init);
  init(); draw();
}

// =============== Brillo que sigue al cursor ===============
function cursorGlow() {
  const g = $("#cursorGlow");
  addEventListener("mousemove", (e) => {
    g.style.left = e.clientX + "px";
    g.style.top = e.clientY + "px";
  });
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

  const cmds = {
    ayuda: () => "Comandos: sobremi, skills, experiencia, proyectos, contacto, fecha, tema, limpiar",
    sobremi: () => CV.sobreMi,
    skills: () => CV.skills.map((s) => `${s.nombre.padEnd(20, ".")} ${"█".repeat(s.nivel / 10)} ${s.nivel}%`).join("\n"),
    experiencia: () => CV.experiencia.map((x) => `▸ ${x.periodo}  ${x.puesto} @ ${x.empresa}`).join("\n"),
    proyectos: () => CV.proyectos.map((p) => `▸ ${p.titulo}: ${p.descripcion}`).join("\n"),
    contacto: () => CV.contacto.map((c) => `${c.tipo}: ${c.valor}`).join("\n"),
    fecha: () => new Date().toString(),
    tema: () => { document.body.classList.toggle("alt"); return "Tema cambiado."; },
    limpiar: () => { body.innerHTML = ""; return null; },
    sudo: () => "Buen intento 😏"
  };

  print("CV-OS v2.0 — escribe 'ayuda' para ver los comandos.", "ok");
  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const cmd = input.value.trim().toLowerCase();
    input.value = "";
    if (!cmd) return;
    print("$ " + cmd);
    const fn = cmds[cmd.split(" ")[0]];
    const out = fn ? fn() : `comando no encontrado: ${cmd}`;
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
  typer();
  observe();
  tilt();
  particles();
  cursorGlow();
  terminal();
  clock();
  theme();
});
