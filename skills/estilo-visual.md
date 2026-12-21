# Skill · Estilo visual (PEC 3)

## Paleta (variables en `css/disto.css`)
| Variable | Valor | Uso |
|---|---|---|
| `--ink` | `#0B0B0B` | Texto, bordes, botones oscuros |
| `--paper` | `#FFFFFF` | Fondo del contenido |
| `--acc` | `#FF5A1F` | Acento naranja: hover, página activa, botón principal |
| `--line` | `#D4D4D0` | Bordes suaves |
| `--mute` | `#6C6A64` | Texto secundario |
| fondo | `#E6E6E2` | Fondo general detrás del menú |

## Tipografía
- **Bricolage Grotesque** 800 *condensed* para títulos y botones.
- **Azeret Mono** en mayúsculas y con espaciado para etiquetas, fechas y menú.

## Componentes
- **Botón gota** (`.btn`): bordes irregulares que cambian al pasar el ratón (eco del logo).
- **Píldora** (`.pill`), **botón flotante** (`.fab`), **pie con pegatinas** (`.dfoot`).
- Pegatinas giradas unos grados; nunca recto del todo.

## Reglas
- Usar siempre las variables, no colores sueltos.
- El naranja es el acento: poco y con intención.
- Las animaciones usan la curva `cubic-bezier(.3,1.6,.5,1)` (rebote suave).
