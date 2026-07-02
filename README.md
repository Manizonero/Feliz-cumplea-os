# 🎂 Página de Cumpleaños Sorpresa

Una página web interactiva y romántica para celebrar el cumpleaños de tu novia con preguntas de seguridad y una galería de fotos con mensajes especiales.

## 📋 Características

- ✅ Pantalla de bloqueo con preguntas de seguridad personalizadas
- ✅ Galería de fotos interactiva (haz clic para ver mensajes)
- ✅ Animaciones románticas (corazones, confeti, efectos hover)
- ✅ Diseño responsive (funciona en móviles y desktop)
- ✅ Totalmente customizable

## 🚀 Cómo Usar

### 1. Personalizar las Preguntas de Seguridad

Abre el archivo `script.js` y modifica las respuestas en la sección `SECURITY_ANSWERS`:

```javascript
const SECURITY_ANSWERS = {
    q1: '03/07/2021',  // Cambia por la fecha especial (formato DD/MM/AAAA)
    q2: 'deli',     // Cambia por el apodo favorito
    q3: 'parque'       // Cambia por el lugar de la primera cita
};
```

**Consejos:**
- Usa respuestas que solo ella conozca
- Las respuestas no distinguen entre mayúsculas y minúsculas
- Puedes cambiar las preguntas en `index.html` si lo deseas

### 2. Agregar tus Fotos

En `index.html`, busca las secciones de fotos (clase `photo-card`) y reemplaza los placeholders:

**Opción A: Usar imágenes locales**
```html
<div class="photo-card" data-message="Tu mensaje aquí">
    <img src="foto1.jpg" alt="Nuestro momento" class="photo-img">
    <div class="message-overlay">
        <p class="message-text"></p>
    </div>
</div>
```

**Opción B: Usar URLs de imágenes**
```html
<div class="photo-card" data-message="Tu mensaje aquí">
    <img src="https://tuservidor.com/foto1.jpg" alt="Nuestro momento" class="photo-img">
    <div class="message-overlay">
        <p class="message-text"></p>
    </div>
</div>
```

**Nota:** Agrega este CSS adicional para las imágenes:
```css
.photo-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
```

### 3. Personalizar Mensajes

Modifica los mensajes en:
- **Mensaje principal:** En `index.html`, sección `.main-message`
- **Mensajes de fotos:** En el atributo `data-message` de cada `.photo-card`
- **Footer:** En la sección `.footer` del HTML

### 4. Modificar Colores (Opcional)

En `styles.css`, cambia las variables CSS en `:root`:

```css
:root {
    --primary-color: #ff6b9d;      /* Color principal (rosa) */
    --secondary-color: #ff8fab;    /* Color secundario */
    --accent-color: #ffb3c6;       /* Color de acento */
}
```

## 🌐 Cómo Publicar la Página

### Opción 1: GitHub Pages (Gratis)

1. Crea un repositorio en GitHub
2. Sube todos los archivos (`index.html`, `styles.css`, `script.js`)
3. Ve a Settings → Pages
4. Selecciona la rama `main` y carpeta `/root`
5. Tu página estará en: `https://tuusuario.github.io/nombre-repo/`

### Opción 2: Netlify (Gratis, Recomendado)

1. Ve a [netlify.com](https://www.netlify.com/)
2. Arrastra la carpeta del proyecto a la página
3. Obtendrás una URL como: `https://nombre-random.netlify.app`
4. Puedes personalizar el nombre en Settings → Domain Settings

### Opción 3: Vercel (Gratis)

1. Instala Vercel CLI: `npm i -g vercel`
2. Ejecuta: `vercel` en la carpeta del proyecto
3. O usa la web: [vercel.com](https://vercel.com/)

### Opción 4: Servidor Propio

Si tienes hosting:
1. Sube los 3 archivos por FTP
2. Accede desde: `https://tudominio.com/index.html`

## 📧 Cómo Programar el Correo en Gmail

### Paso 1: Subir la Página
Primero publica la página usando uno de los métodos arriba y obtén la URL.

### Paso 2: Programar el Correo en Gmail

1. Abre Gmail y haz clic en **"Redactar"**
2. En el campo **"Para"**, escribe el correo de tu novia
3. En el **asunto**: `Tengo una sorpresa para ti 💝`
4. En el cuerpo del mensaje:
   ```
   Mi amor,
   
   Tengo algo especial preparado para tu cumpleaños. 
   Haz clic en este enlace cuando estés lista:
   
   [PEGA AQUÍ LA URL DE TU PÁGINA]
   
   Responde las preguntas y descubre la sorpresa...
   
   Te amo mucho ❤️
   ```
5. Haz clic en la **flecha pequeña** en la esquina inferior izquierda del botón "Enviar"
6. Selecciona **"Programar envío"**
7. Elige **"Seleccionar fecha y hora"**
8. Programa para el **3 de julio** (o el día que prefieras)
9. Haz clic en **"Programar envío"**

### Paso 3: Verificar
- Ve a Gmail → Menú ☰ → **"Programados"** para ver tu correo programado

## 🎨 Personalizaciones Adicionales

### Cambiar las Preguntas
Edita el HTML en `index.html`:
```html
<div class="question">
    <label for="q1">Tu nueva pregunta aquí</label>
    <input type="text" id="q1" placeholder="Pista..." required>
</div>
```

Y actualiza la respuesta en `script.js`:
```javascript
const SECURITY_ANSWERS = {
    q1: 'respuesta correcta',
    // ...
};
```

### Agregar Más Fotos
Copia y pega bloques de `.photo-card` en la galería:
```html
<div class="photo-card" data-message="Tu mensaje especial">
    <img src="nueva-foto.jpg" alt="Momento especial" class="photo-img">
    <div class="message-overlay">
        <p class="message-text"></p>
    </div>
</div>
```

### Cambiar el Título
En `index.html`, línea 2:
```html
<title>Tu Título Personalizado ❤️</title>
```

## 📱 Compatibilidad

- ✅ Chrome, Firefox, Safari, Edge
- ✅ Móviles (iOS y Android)
- ✅ Tablets
- ✅ Diferentes tamaños de pantalla

## 🔒 Notas de Seguridad

- Las respuestas están en el código JavaScript (visible en el navegador)
- Para mayor seguridad, podrías:
  - Usar un servicio backend (pero requiere más conocimientos)
  - Ofuscar el código JavaScript
  - Usar un acortador de URLs con contraseña

**Para este uso romántico, la seguridad básica es suficiente** ya que solo tu novia accederá.

## 🎯 Checklist Pre-Entrega

- [ ] Modificar las 3 respuestas en `script.js`
- [ ] Cambiar los mensajes de las fotos
- [ ] Reemplazar los placeholders con tus fotos reales
- [ ] Probar que las preguntas funcionen correctamente
- [ ] Publicar la página y obtener la URL
- [ ] Programar el correo en Gmail para el 3 de julio
- [ ] Probar la página completa antes de enviar el correo

## 💡 Tips Finales

1. **Prueba todo antes de programar el correo** - Asegúrate de que funcione perfectamente
2. **Guarda las respuestas en un lugar seguro** - Por si se te olvida
3. **Considera el horario** - Programa el correo para cuando ella pueda verlo
4. **Ten un plan B** - Si algo falla, ten otra forma de enviarle la URL
5. **Disfruta el momento** - ¡Esta sorpresa hará su día especial inolvidable!

## 🆘 Solución de Problemas

**Las fotos no se ven:**
- Verifica que las rutas de las imágenes sean correctas
- Si usas URLs, asegúrate de que sean accesibles públicamente

**Las preguntas no funcionan:**
- Revisa que las respuestas en `script.js` coincidan exactamente
- Recuerda que no distingue mayúsculas/minúsculas

**La página se ve mal en móvil:**
- El diseño es responsive, pero verifica que las imágenes no sean muy grandes
- Usa imágenes de máximo 1200px de ancho

## 📞 Contacto

Si necesitas ayuda, puedes:
- Revisar la consola del navegador (F12) para ver errores
- Verificar que los 3 archivos estén en la misma carpeta
- Asegurarte de que los nombres de archivo sean exactos: `index.html`, `styles.css`, `script.js`

---

**¡Mucha suerte con esta sorpresa!** 🎉💖

*Hecho con amor para hacer sonreír a esa persona especial*