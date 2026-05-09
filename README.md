# Dr. Ricardo Feliú · Sitio web de la consulta dental

Página web one-page (SPA) construida con **React + Vite** para promover la
consulta dental del Dr. Ricardo Feliú en Puente Alto. Incluye agendamiento de
horas vía WhatsApp, mapas de las dos ubicaciones, sección sobre el dentista,
servicios y enlaces a redes sociales.

## Estructura

```
.
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx              # Punto de entrada
    ├── App.jsx               # Composición de secciones
    ├── styles/index.css      # Tokens de diseño y estilos globales
    ├── data/site.js          # ⭐ Información editable: teléfono, redes, horarios, servicios
    ├── assets/
    │   └── dr-feliu.svg      # Ilustración placeholder del dentista (reemplazable)
    └── components/
        ├── Navbar.{jsx,css}
        ├── Hero.{jsx,css}
        ├── About.{jsx,css}        # Sobre el Dr. Feliú (con la imagen)
        ├── Services.{jsx,css}
        ├── Locations.{jsx,css}    # Tarjetas con mapa + horarios
        ├── Booking.{jsx,css}      # Formulario que abre WhatsApp
        ├── Footer.{jsx,css}
        └── WhatsAppFAB.{jsx,css}  # Botón flotante de WhatsApp
```

## Cómo correrla en local

```bash
npm install
npm run dev
```

Esto abre la página en `http://localhost:5173`.

> **Nota:** si la carpeta `node_modules` ya existe (de una instalación previa
> incompleta), bórrala primero (`Remove-Item node_modules -Recurse -Force` en
> PowerShell o `rm -rf node_modules` en bash) y vuelve a correr `npm install`.

Para hacer un build de producción:

```bash
npm run build
npm run preview
```

El sitio queda compilado en `dist/` listo para subir a Netlify, Vercel,
GitHub Pages o cualquier hosting estático.

## Cómo personalizar el contenido

Toda la información editable vive en **`src/data/site.js`**:

- `site.whatsappNumber` → número en formato internacional sin "+", sin
  espacios. Ej: `56981829940`. Cuando esto se actualiza, todos los botones
  de WhatsApp (Hero, Booking, Footer y el botón flotante) usan el nuevo número.
- `site.whatsappDisplay` → cómo se muestra el número en pantalla
  (ej: `+56 9 8182 9940`).
- `site.instagram` → URL completa al perfil de Instagram.
- `site.email` → correo de contacto.
- `doctor` → nombre, título, biografía y bullets destacados.
- `services` → array de servicios. Cada uno tiene `icon`, `title` y
  `description`. Para cambiar un emoji por un ícono SVG, reemplázalo en el
  componente `Services.jsx`.
- `locations` → las dos consultas. Cada una tiene dirección, link a
  Google Maps, embed de mapa y horarios.
- `availabilityByDay` → controla en el formulario qué consultas están
  disponibles según el día de la semana. Está sincronizado con los horarios
  reales (lunes/miércoles/viernes solo Irarrázaval; martes y sábado solo
  Nonato Coo; jueves ambas).

## Reemplazar la imagen del dentista

Por defecto se incluye una **ilustración SVG placeholder** del dentista en
`src/assets/dr-feliu.svg`. Para usar la imagen original:

1. Guarda la imagen como `dr-feliu.jpg` (o `.png`/`.webp`) en
   `src/assets/`.
2. En `src/components/About.jsx`, cambia el import:

   ```jsx
   // de:
   import drImage from '../assets/dr-feliu.svg'
   // a:
   import drImage from '../assets/dr-feliu.jpg'
   ```

Recomendación: imagen de al menos 800×1000 px en formato `.webp` para una
carga rápida.

## Cómo funciona el agendamiento

El formulario **no envía nada a un servidor**. Cuando el paciente lo completa
y presiona "Enviar solicitud por WhatsApp", la página construye un mensaje
con todos los datos y abre `https://wa.me/<numero>?text=<mensaje>` en una
nueva pestaña, dejando el mensaje listo para enviar al consultorio.

Ventajas:

- No requiere backend ni base de datos.
- Funciona desde el día 1 sin servicios externos.
- El paciente queda con el chat en su teléfono — facilita el seguimiento.
- Si quieres pasar a un sistema con reserva real (Calendly / Google Calendar),
  lo único que cambia es el componente `Booking.jsx`.

## Próximos pasos sugeridos

- Reemplazar la ilustración SVG por la foto/ilustración real del Dr. Feliú.
- Pegar el handle real de Instagram en `site.instagram`.
- Agregar Google Analytics o Meta Pixel para medir conversiones.
- Considerar habilitar reserva con disponibilidad real (Calendly, SimplyBook,
  Bookwhen) si el volumen de solicitudes lo justifica.
- Agregar testimonios reales y/o galería antes/después.
