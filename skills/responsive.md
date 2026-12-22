# Skill · Responsive

## Puntos de corte
- **Escritorio:** más de 760 px. El menú lateral se escala con la altura (`--sbs`) y el contenido deja su ancho (`--sw`).
- **Móvil:** 760 px o menos, altura ≤ 500 px con ancho ≤ 1000 px (móvil en horizontal) o ≤ 1100 px en vertical (tablets). `js/disto.js` añade `.is-mobile` a `<html>`.
- En pantallas táctiles (`@media (hover:none)`) el `:hover` se anula y el naranja solo destella con `:active`.

## Qué cambia en móvil
- El menú lateral se esconde y se abre con el botón «Menú» (`.menu-open`).
- `--sw` vale 0: el contenido ocupa todo el ancho.
- Botones flotantes en fila abajo a la derecha.
- Las páginas con scroll dejan 60 px arriba para el botón «Menú».
- El pie se reparte en varias líneas y deja sitio abajo para los botones.

## Lista de comprobación (lo que suele fallar)
- [ ] Nada se sale por la derecha (sin scroll horizontal no deseado).
- [ ] El botón «Menú» no tapa títulos ni botones importantes.
- [ ] Los botones flotantes no tapan el pie ni la ficha de Discos.
- [ ] Textos legibles (mínimo ~12 px) y botones de al menos 40 × 40 px.
- [ ] Imágenes con `object-fit: cover` y sin deformarse.
- [ ] Probar en 1440×900, 1024×768, 820×1180, 430×932 y 393×852 (y en un iPhone real: la barra de Safari y la zona de la hora no salen en las capturas).
- [ ] Probar el menú: abrir, cerrar con el velo, con *Escape* y al girar el móvil.
- [ ] Zonas seguras del móvil (`env(safe-area-inset-*)`).
