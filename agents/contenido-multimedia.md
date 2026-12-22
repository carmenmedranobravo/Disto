# Agente · Contenido y multimedia

**Tipo:** IA (Claude Code, trabajando en la carpeta local de Carmen) · **Rol:** editor de contenido.

## Encargo
Meter en la web todo lo que Carmen iba añadiendo a `media/`: discos, textos, vídeos, música y elementos para el inicio.

## Qué hizo
- Catálogo de 32 discos (`js/catalogo.js`): buscó en la web los datos que faltaban (tipo, fecha, género) y avisó de lo que no pudo confirmar.
- Fichas de disco (`disco.html` + `js/fichas.js`) con los textos del PDF de Carmen; enlaces a Spotify.
- Vídeos: copias ligeras en `assets/video/` (H.264, sin sonido, menos de 25 MB) para que GitHub las acepte y se reproduzcan en iPhone; los originales pesados en `.gitignore`.
- Música de fondo (`assets/audio/neo-roneo.m4a`) con el volumen bajado en el propio archivo, porque en iPhone no se puede bajar desde JavaScript.
- Recortes sin fondo de los elementos de Carmen (osito, cuerpos, piruleta, polaroid, televisores, manos, estrella del menú).

## Errores que hubo que corregir
- Confundió portadas (Daisy y Supernova; los candidatos de Del mes llevaban portadas de otros discos).
- Una etiqueta `<video>` sin cerrar escondió el final del inicio.

## Límites
- No borra ni renombra nada en `media/`.
- No sube nada a GitHub.
