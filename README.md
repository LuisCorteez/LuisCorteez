# 🚀 CV Futurista

Currículum interactivo estilo cyberpunk hecho con **HTML + CSS + JavaScript** puro (sin frameworks), pensado para alojarse en una **Raspberry Pi** y actualizarse solo con `git pull`.

## ✨ Qué trae
- Pantalla de arranque tipo consola
- Fondo de partículas conectadas que reaccionan al mouse
- Nombre con efecto *glitch* y roles que se escriben solos
- Barras de habilidades y contadores animados al hacer scroll
- Línea de tiempo de experiencia y tarjetas de proyectos con inclinación 3D
- **Terminal interactiva** (escribe `ayuda`)
- Cambio de tema de color, versión imprimible (Ctrl+P) y diseño responsive

## 📁 Estructura
```
cv-futurista/
├── index.html
├── css/style.css
├── js/
│   ├── data.js      ← EDITA AQUÍ tus datos
│   └── main.js      ← animaciones y lógica
└── raspberry/
    ├── install.sh   ← instala nginx + clona + cron
    ├── update.sh    ← git pull automático
    └── kiosk.sh     ← (opcional) pantalla completa
```

## 1. Subir a GitHub (desde tu PC)
```bash
cd cv-futurista
git init
git add .
git commit -m "Mi CV futurista"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/cv-futurista.git
git push -u origin main
```

## 2. Instalar en la Raspberry Pi
```bash
git clone https://github.com/TU-USUARIO/cv-futurista.git
bash cv-futurista/raspberry/install.sh https://github.com/TU-USUARIO/cv-futurista.git
```
Abre la IP que te muestra (ej. `http://192.168.1.50`) desde cualquier dispositivo de tu red.

## 3. Actualizar
Edita `js/data.js` en tu PC → `git commit` → `git push`.
La Raspberry hace `git pull` sola cada 5 minutos. Para forzarlo:
```bash
/var/www/cv/raspberry/update.sh
```

> Si tu repo es **privado**, configura en la Raspberry una llave SSH (`ssh-keygen` y agrégala en GitHub → Settings → SSH keys) y usa la URL `git@github.com:TU-USUARIO/cv-futurista.git`.

## 🌍 Extra: verlo desde internet
- **GitHub Pages**: Settings → Pages → rama `main` (gratis, sin Raspberry).
- **Cloudflare Tunnel** o **Tailscale Funnel**: exponen tu Raspberry sin abrir puertos del router.

## Probar en local sin Raspberry
```bash
python3 -m http.server 8000
# abre http://localhost:8000
```
