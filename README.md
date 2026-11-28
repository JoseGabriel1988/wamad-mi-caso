# Mi caso · WAMAD (muestra)

Muestra navegable de **«Mi caso»**, la app de seguimiento de casos de WAMAD.
Es solo para presentar: **todos los datos son ficticios** y no hay ninguna conexión externa
(no se envía ni se guarda nada).

## Recorrido

1. **Descubre tu Ruta WAMAD** (entrada pública): test de 6 preguntas, resultado orientativo,
   captura de correo simulada y vista previa del correo.
2. **Mi caso** (cliente): Inicio, Requerimiento, Glosario y Consultoría.
   Desde el pie de Mi caso puedes volver a la entrada pública.

## Tamaños de pantalla

- **Celular** (hasta 600 px): una columna y barra de navegación inferior.
- **Tablet** (601 a 1024 px): columna centrada más ancha y barra inferior.
- **Escritorio** (1025 px o más): portada a dos columnas, resultado y formulario lado a lado,
  y en Mi caso menú lateral con contenido de hasta 900 px.

## Cómo verla

- **En tu computador:** abre `index.html` con doble clic. No hace falta instalar nada.
- **En internet:** publícala con GitHub Pages (ver abajo).

## Activar GitHub Pages

1. En GitHub, entra al repositorio y ve a **Settings › Pages**.
2. En **Source**, elige **Deploy from a branch**.
3. En **Branch**, elige **main** y la carpeta **/ (root)**. Haz clic en **Save**.
4. Espera uno o dos minutos. La dirección aparece en esa misma página
   (algo como `https://<usuario>.github.io/wamad-mi-caso/`).

## Archivos

- `index.html`: la entrada pública «Descubre tu Ruta WAMAD» y las 4 pantallas de Mi caso
  (Inicio, Requerimiento, Glosario, Consultoría).
- `styles.css`: estilos. **Los colores están todos en `:root`, al inicio del archivo**,
  para cambiarlos fácilmente por los de la marca real.
- `app.js`: navegación, formulario de mensaje y agenda (todo simulado).
- `ruta.js`: test de 6 preguntas, reglas que sugieren la vía, captura de correo simulada
  y vista previa del correo. Para cambiar textos, vías o reglas, edita este archivo.

Las fechas se calculan a partir del día en que se abre la muestra, así el requerimiento
siempre aparece venciendo en 10 días.
