# Mi caso · WAMAD (muestra)

Muestra navegable de **«Mi caso»**, la app de seguimiento de casos de WAMAD.
Es solo para presentar: **todos los datos son ficticios** y no hay ninguna conexión externa
(no se envía ni se guarda nada).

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

- `index.html`: las 4 pantallas (Inicio, Requerimiento, Glosario, Consultoría).
- `styles.css`: estilos. **Los colores están todos en `:root`, al inicio del archivo**,
  para cambiarlos fácilmente por los de la marca real.
- `app.js`: navegación, formulario de mensaje y agenda (todo simulado).

Las fechas se calculan a partir del día en que se abre la muestra, así el requerimiento
siempre aparece venciendo en 10 días.
