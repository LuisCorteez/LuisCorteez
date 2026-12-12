// ===========================================================
//  EDITA SOLO ESTE ARCHIVO PARA CAMBIAR EL CONTENIDO DEL CV
// ===========================================================
const CV = {
  nombre: "TU NOMBRE",
  iniciales: "TN",
  roles: [
    "Desarrollador Full Stack",
    "Entusiasta de Raspberry Pi",
    "Automatización & IoT",
    "Aprendiz eterno"
  ],
  sobreMi:
    "Soy una persona apasionada por la tecnología, el desarrollo web y los sistemas embebidos. " +
    "Me gusta construir soluciones que unen software y hardware. Este CV se sirve desde mi propia Raspberry Pi.",

  stats: [
    { valor: 3,  label: "Años de experiencia" },
    { valor: 15, label: "Proyectos" },
    { valor: 8,  label: "Tecnologías" }
  ],

  skills: [
    { nombre: "HTML / CSS",  nivel: 90 },
    { nombre: "JavaScript",  nivel: 80 },
    { nombre: "Python",      nivel: 75 },
    { nombre: "Linux / Bash",nivel: 70 },
    { nombre: "Git / GitHub",nivel: 80 },
    { nombre: "Raspberry Pi / IoT", nivel: 65 }
  ],

  tags: ["Node.js", "React", "SQL", "Docker", "Nginx", "Arduino", "MQTT", "Figma"],

  experiencia: [
    {
      periodo: "2024 — Presente",
      puesto: "Desarrollador Web",
      empresa: "Empresa Ejemplo S.A.",
      descripcion: "Desarrollo de interfaces web, APIs REST y automatización de despliegues."
    },
    {
      periodo: "2022 — 2024",
      puesto: "Soporte Técnico",
      empresa: "Otra Empresa",
      descripcion: "Mantenimiento de equipos, redes y scripts de automatización en Linux."
    },
    {
      periodo: "2018 — 2022",
      puesto: "Ingeniería en Sistemas",
      empresa: "Tu Universidad",
      descripcion: "Formación en programación, redes, bases de datos y electrónica."
    }
  ],

  proyectos: [
    {
      titulo: "Estación Meteorológica IoT",
      descripcion: "Raspberry Pi + sensores, datos en tiempo real en un dashboard web.",
      tech: ["Python", "MQTT", "Chart.js"],
      link: "https://github.com/tu-usuario"
    },
    {
      titulo: "CV Futurista",
      descripcion: "Este sitio. Despliegue automático con git pull en una Raspberry.",
      tech: ["HTML", "CSS", "JS", "Nginx"],
      link: "https://github.com/tu-usuario/cv-futurista"
    },
    {
      titulo: "Bot de Automatización",
      descripcion: "Bot que automatiza tareas repetitivas y envía reportes diarios.",
      tech: ["Node.js", "Cron"],
      link: "https://github.com/tu-usuario"
    }
  ],

  contacto: [
    { tipo: "Email",    valor: "tu@correo.com",            link: "mailto:tu@correo.com" },
    { tipo: "GitHub",   valor: "github.com/tu-usuario",    link: "https://github.com/tu-usuario" },
    { tipo: "LinkedIn", valor: "linkedin.com/in/tu-usuario", link: "https://linkedin.com/in/tu-usuario" },
    { tipo: "Ubicación",valor: "Ciudad de México, MX",     link: null }
  ]
};
