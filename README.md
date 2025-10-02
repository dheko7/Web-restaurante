# Sabor & Alma – Sitio web de restaurante

Proyecto estático listo para publicar, inspirado en sitios modernos y minimalistas. Incluye HTML, CSS, JS, SEO, animaciones, validación de formularios y ejemplo funcional con EmailJS.

## Estructura
```
sabor-alma/
├─ index.html
├─ assets/
│  ├─ css/style.css
│  ├─ js/script.js
│  └─ img/ (imágenes por URL, carpeta para assets propios)
└─ README.md
```

## Características
- Navbar sticky con cambio de color al hacer scroll y menú móvil.
- Hero con imagen de fondo, eslogan y CTAs.
- Secciones: Historia, Menú, Galería, Eventos, Reseñas, Reservas, Contacto y Footer.
- Animaciones en scroll (IntersectionObserver) y efectos hover.
- Botones flotantes: WhatsApp y Volver arriba.
- SEO (meta, Open Graph), favicon, accesibilidad ARIA, lazy-loading y webp.
- Formulario de reservas con validación en tiempo real.
- Integración de EmailJS con `sendForm` como ejemplo.

## Personalización
- Textos: edita `index.html` (secciones con `id`: `historia`, `menu`, `galeria`, `eventos`, `resenas`, `reservas`, `contacto`).
- Colores/estilos: ajusta variables CSS en `assets/css/style.css` (`:root`).
- Tipografías: definidas en `<head>` con Google Fonts (Playfair Display y Open Sans).
- Imágenes: 
  - Todas apuntan a URLs directas de Unsplash. Puedes reemplazarlas por tus propias URLs o subir archivos a `assets/img/` y referenciarlos.
  - Recomendado usar `.webp` y `loading="lazy"` (ya aplicado).

## Configurar EmailJS
1. Crea una cuenta en https://www.emailjs.com/.
2. Crea un servicio (Service ID) y una plantilla (Template ID). Define variables como `user_name`, `user_email`, `user_phone`, `date`, `time`, `people`, `message`.
3. Obtén tu Public Key (no uses la Private Key en el cliente).
4. En `assets/js/script.js`, reemplaza:
   ```js
   emailjs.init('PUBLIC_KEY_AQUI');
   const serviceID = 'service_xxxxxx';
   const templateID = 'template_xxxxxx';
   ```
5. Opcional: edita mensajes de éxito/error y campos requeridos.

Ejemplo de variables de plantilla en EmailJS:
```
user_name: {{user_name}}
user_email: {{user_email}}
user_phone: {{user_phone}}
date: {{date}}
time: {{time}}
people: {{people}}
message: {{message}}
```

## Despliegue
### Netlify
1. Inicia sesión en https://app.netlify.com/ y elige "Add new site" > "Deploy manually".
2. Arrastra la carpeta `sabor-alma/` al panel o conecta un repo.
3. Asegúrate de que el archivo de entrada es `index.html`. No requiere build.

### Vercel
1. Inicia sesión en https://vercel.com/ y crea un nuevo proyecto.
2. Importa el repo o sube la carpeta `sabor-alma/`.
3. En "Framework Preset" elige "Other" (proyecto estático) y despliega.

### GitHub Pages (opcional)
1. Sube el proyecto a GitHub.
2. Activa Pages desde la configuración del repositorio (branch `main`, carpeta raíz).

## Optimización adicional
- Minificar CSS/JS:
  - CSS: `npx clean-css-cli -o assets/css/style.min.css assets/css/style.css`
  - JS: `npx terser assets/js/script.js -o assets/js/script.min.js --compress --mangle`
  - Actualiza `index.html` para apuntar a los archivos minificados si lo deseas.
- Optimiza imágenes (si usas propias): usa Squoosh o imagemin para generar `.webp`.

## Accesibilidad
- Imágenes con `alt` descriptivo, roles ARIA en navegación y botones.
- Contraste alto en botones y enlaces.
- `aria-live` para errores del formulario y estado de envío.

## Nota legal
Este proyecto es ficticio y se proporciona con fines demostrativos. No corresponde a un negocio real.
