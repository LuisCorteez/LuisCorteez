// ===========================================================
//  EDITA SOLO ESTE ARCHIVO PARA CAMBIAR EL CONTENIDO DEL CV
// ===========================================================
const CV = {
  nombre: "Luis Cortez",
  iniciales: "LC",
  titulo: "Desarrollo web, automatización e infraestructura self-hosted",
  roles: [
    "Desarrollo web",
    "Automatización con n8n e IA",
    "Infraestructura self-hosted",
    "IoT con ESP32"
  ],

  // Versión corta para "Sobre mí"
  sobreMi:
    "Emprendedor en Naranjos, Veracruz. Combino la administración de mi tienda de abarrotes " +
    "con el desarrollo de soluciones tecnológicas sobre servidores propios: apps web, " +
    "automatizaciones con n8n e IA, integraciones con Google Sheets y dispositivos IoT. " +
    "Uso IA para generar código; yo defino los requerimientos, integro, despliego, aseguro y depuro.",

  // Perfil completo (se muestra con el comando "perfil" en la terminal)
  perfil:
    "Persona emprendedora que combina la administración de su propia tienda de abarrotes con el " +
    "desarrollo de soluciones tecnológicas. Construyo y mantengo sistemas en producción sobre " +
    "servidores propios: apps web, automatizaciones con n8n e IA, integraciones con Google Sheets " +
    "y dispositivos IoT. Trabajo con apoyo de herramientas de IA para generar código, y me encargo " +
    "de definir los requerimientos, integrar los servicios, desplegarlos, asegurarlos y depurarlos.",

  stats: [
    { valor: 4,  label: "Proyectos" },
    { valor: 2,  label: "En producción" },
    { valor: 12, label: "Flujos n8n activos" }
  ],

  // Ordenados del más sólido al menos avanzado
  proyectos: [
    {
      titulo: "Sistema de control de tienda",
      subtitulo: "Punto de venta, inventario y catálogo de precios",
      estado: "En producción",
      tech: ["Node.js", "Express", "MongoDB", "Docker", "n8n", "Python"],
      puntos: [
        "Migré la app (Node.js, Express, MongoDB) y su base de datos de una Raspberry Pi a la PC de la tienda con Docker y Cloudflare Tunnel.",
        "Automaticé con n8n la sincronización con Google Sheets: actualización de productos en cada venta y exportación de turnos, ventas y compras.",
        "Implementé un script en Python con cron que importa cada noche precios, proveedores y productos nuevos a MongoDB sin alterar el stock.",
        "Configuré respaldos nocturnos automáticos (mongodump, rsync, SSH) con retención de 14 días.",
        "Publiqué solo el catálogo de precios y mantuve privada la administración.",
        "Optimicé el servidor y reduje la base de datos de n8n de 1.2 GB a 380 MB."
      ]
    },
    {
      titulo: "Servidor de automatización n8n",
      subtitulo: "Autoalojado en Raspberry Pi",
      estado: "En producción",
      tech: ["n8n", "Docker Compose", "Raspberry Pi", "HTTPS"],
      puntos: [
        "Administro n8n en Raspberry Pi con Docker Compose, dominio propio con HTTPS y 12 flujos activos.",
        "Configuré limpieza automática de ejecuciones y límites de memoria adaptados al hardware de la Pi.",
        "Realizo actualizaciones planeadas, con respaldo previo y plan para volver a la versión anterior si algo falla."
      ]
    },
    {
      titulo: "naranjos.org",
      subtitulo: "Portal comunitario de Naranjos, Veracruz",
      estado: "En curso",
      tech: ["MapLibre GL", "PWA", "n8n", "OpenAI API", "Google Sheets", "nginx"],
      link: "https://naranjos.org",
      puntos: [
        "Desarrollé un portal con directorio de negocios en mapa 3D (MapLibre GL), instalable como app (PWA) y con pedidos por WhatsApp.",
        "Implementé una tienda en línea con carrito, entrega o recolección y envío del pedido por WhatsApp, alimentada desde el inventario en Google Sheets.",
        "Creé «Naranjito», un asistente con IA (API de OpenAI) sobre flujos de n8n, con registro de usuarios, chat, modo administrador y lectura de menús por IA.",
        "Desplegué el sitio en Raspberry Pi con Docker, nginx y Cloudflare Tunnel."
      ]
    },
    {
      titulo: "Sensores · Casa Naranjos",
      subtitulo: "Sistema IoT doméstico",
      estado: "En curso",
      tech: ["ESP32", "C++ / Arduino", "ESP32-CAM", "Node.js", "Tuya", "n8n"],
      puntos: [
        "Programé dos ESP32 (C++/Arduino) con sensores de temperatura, humedad, luz, y nivel y temperatura del agua del tanque, que envían lecturas por HTTPS a n8n.",
        "Desarrollé un panel web en Node.js/Express para controlar aparatos Tuya: encendido automático según la humedad y control manual con PIN.",
        "Integré una ESP32-CAM con fotos, video casi en vivo, galería y modo noche.",
        "Configuré actualizaciones automáticas desde GitHub hacia el servidor."
      ]
    }
  ],

  otrosProyectos: [
    "Cultivo hidropónico de tomate y chile verde (en inicio)."
  ],

  experiencia: [
    {
      periodo: "Actualidad",
      puesto: "Dueño y administrador",
      empresa: "Tienda de abarrotes · Naranjos, Ver.",
      puntos: [
        "Atiendo la venta directa al público, las compras a proveedores y el inventario.",
        "Cumplo mensualmente con las obligaciones fiscales como persona física en RESICO (ISR e IVA).",
        "Diseñé e implementé la tecnología de la tienda: punto de venta, catálogo público de precios, inventario sincronizado y respaldos automáticos."
      ]
    }
  ],

  habilidades: [
    { categoria: "Frontend",            items: ["HTML", "CSS", "JavaScript", "PWA", "MapLibre GL"] },
    { categoria: "Backend",             items: ["Node.js", "Express", "EJS", "Python", "Bash"] },
    { categoria: "Bases de datos",      items: ["MongoDB", "SQLite", "Google Sheets como fuente de datos"] },
    { categoria: "Automatización e IA", items: ["n8n (webhooks, AI Agent)", "API de OpenAI", "MCP"] },
    { categoria: "Infraestructura",     items: ["Linux (Raspberry Pi OS, Linux Mint)", "Docker y Docker Compose", "nginx", "Cloudflare (Tunnel, DNS, WAF)", "Tailscale", "cron", "SSH", "rsync"] },
    { categoria: "IoT",                 items: ["ESP32", "ESP32-CAM", "Sensores", "API de Tuya Cloud"] },
    { categoria: "Herramientas",        items: ["Git", "GitHub", "curl"] },
    { categoria: "Forma de trabajo",    items: ["Desarrollo asistido con IA", "Depuración por logs", "Respaldos antes de cada cambio"] }
  ],

  contacto: [
    { tipo: "Ubicación", valor: "Naranjos, Veracruz, México", link: null },
    { tipo: "Proyecto",  valor: "naranjos.org", link: "https://naranjos.org" }
  ]
};
