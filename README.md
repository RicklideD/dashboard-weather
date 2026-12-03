# Clima en Vivo — Weather Dashboard

Dashboard web interactivo y responsivo para consultar métricas meteorológicas en tiempo real y pronósticos extendidos de cualquier ciudad del mundo.

Desarrollado con **JavaScript moderno (ES6+)**, **HTML5 Semántico** y **CSS3 (Grid & Flexbox)** bajo un enfoque de **optimización de peticiones asíncronas**, **gestión de estados de interfaz (UI States)** y **adaptabilidad multidispositivo**.

 **[Ver Demo](https://live-weather-board.vercel.app/)** 
---

## Funcionalidades Clave

- **Búsqueda dinámica de ciudades:** Consulta meteorológica instantánea mediante eventos de teclado (`Enter`) y controles interactivos con validación de entradas.
- **Panel de clima actual:** Visualización en tiempo real de temperatura (°C), ubicación geográfica, iconografía dinámica y condición atmosférica.
- **Pronóstico detallado por horas:** Desglose cronológico en intervalos de 3 horas para seguimiento diario.
- **Métricas de calidad y condiciones del aire:** Indicadores estructurados de sensación térmica, humedad relativa, velocidad del viento (km/h) e índice UV.
- **Pronóstico extendido:** Proyección meteorológica para los próximos días.
- **Gestión completa de estados de UI:** Transiciones fluidas entre vista inicial (*empty state*), estado de carga (*loading*) y manejo visual de errores ante ciudades no encontradas o fallos de red.

---

## Stack Tecnológico e Integraciones

- **Core:** HTML5 Semántico, CSS3 (CSS Grid, Flexbox, Custom Properties `:root`, Media Queries), JavaScript (ES6+ Modules).
- **Tooling & Control de Versiones:** Vite, Git / GitHub.
- **API REST Integrada:** **WeatherAPI** (endpoints de clima actual y pronóstico).

---

## Arquitectura y Buenas Prácticas Aplicadas

- **Optimización de Rendimiento y Concurrencia (`Promise.all`):** Consumo de API REST mediante `fetch` y `async/await`, utilizando `Promise.all` para ejecutar múltiples peticiones HTTP en paralelo y reducir los tiempos de carga en pantalla.
- **Semántica Web y Accesibilidad:** Uso estricto de etiquetas semánticas HTML5 (`<header>`, `<main>`, `<section>`, `<article>`) para mejorar la legibilidad del código, el SEO y la navegación asistida.
- **Maquetación Avanzada y Diseño Responsivo:** Arquitectura visual construida con **CSS Grid** y **Flexbox**, apoyada en variables CSS (`:root`) para consistencia temática y *media queries* para garantizar compatibilidad en escritorio, tablet y móvil.
- **Arquitectura Modular (ES6 Modules):** Organización del código mediante `import` / `export` separando la capa de obtención de datos (*fetching*), transformación de respuestas JSON y renderizado dinámico en el DOM.
- **Seguridad y Configuración:** Protección de credenciales de API mediante variables de entorno con Vite (`import.meta.env`).