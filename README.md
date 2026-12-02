# Clima en Vivo — Weather Dashboard

Aplicación web de tipo dashboard para consultar el clima en tiempo real de cualquier ciudad, desarrollada con **JavaScript Vanilla**, **HTML5**, **CSS3** y **Vite**, consumiendo datos de la API de **WeatherAPI**.

Proyecto creado como práctica de desarrollo **Frontend (Junior / Trainee)** enfocado en el consumo de APIs REST, manejo de asincronía, manipulación del DOM y maquetación responsiva.

## Funcionalidades

- **Búsqueda por ciudad:** Permite consultar el clima escribiendo el nombre de una ciudad y presionando `Enter` o el botón **Buscar**.
- **Clima actual:** Muestra ciudad, país, temperatura en °C, ícono y descripción del estado del tiempo.
- **Pronóstico por horas:** Desglose de la temperatura y condiciones del día en intervalos de 3 horas.
- **Condiciones del aire:** Detalla sensación térmica, humedad, velocidad del viento (km/h) e índice UV.
- **Pronóstico extendido:** Resumen del clima para los próximos días.
- **Estados de interfaz:** Incluye vista inicial, estado de carga y manejo básico de errores cuando una ciudad no se encuentra.
- **Diseño responsivo:** Adaptado para escritorio, tablet y móvil.

## Tecnologías y conceptos aplicados

- **HTML5:** Estructura semántica.
- **CSS3:** Maquetación con **CSS Grid** y **Flexbox**, variables CSS (`:root`) y **Responsive Design** con media queries.
- **JavaScript (ES6+):**
     - Módulos ES (`import` / `export`).
     - Manipulación del **DOM** y eventos (`click`, `keydown`).
     - Consumo de **API REST** con `fetch`, `async/await` y `Promise.all` para peticiones simultáneas.
- **Vite:** Servidor de desarrollo, empaquetado y manejo de variables de entorno (`import.meta.env`).
- **WeatherAPI:** Fuente de datos meteorológicos en tiempo real y pronóstico.