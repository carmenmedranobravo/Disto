# AGENTS · Quién ha trabajado en Disto

En este proyecto han trabajado una persona (Carmen, que dirige y decide) y varios **agentes de IA** (instancias de Claude dentro de un proyecto de claude.ai). Cada agente tenía un encargo concreto. La definición completa de cada uno está en la carpeta [`agents/`](agents/).

| Agente | Archivo | Rol | Qué ha hecho |
|---|---|---|---|
| Carmen | [agents/carmen-directora.md](agents/carmen-directora.md) | Directora de arte y revisora | Idea, diseño de la PEC 3, decisiones de contenido y aprobación final |
| Coordinador | [agents/coordinador.md](agents/coordinador.md) | Organiza el trabajo | Recibe las peticiones, las reparte en hilos y guarda la memoria del proyecto |
| Desarrollo web | [agents/desarrollo-web.md](agents/desarrollo-web.md) | Maquetador front-end | Primera versión de las 5 páginas a partir del wireframe |
| Inicio / collage | [agents/inicio-collage.md](agents/inicio-collage.md) | Diseñador de composición | Recorrido de carátulas del inicio y recortes de imágenes |
| Organización y responsive | [agents/organizacion-responsive.md](agents/organizacion-responsive.md) | Revisor de código | Separar CSS/JS, menú móvil, accesibilidad, git y documentación |
| Contenido y multimedia | [agents/contenido-multimedia.md](agents/contenido-multimedia.md) | Editor de contenido | Catálogo de 32 discos, fichas, vídeos, música de fondo y recortes |

## Reglas comunes para todos los agentes

1. **Solo HTML, CSS y JavaScript.** Sin frameworks ni librerías.
2. **Carmen decide.** Lo que la IA propone es una propuesta; si Carmen lo rechaza, se cambia.
3. **Marcar lo que hace la IA** con comentarios `IA ·` en el código y una cabecera `Origen:` en cada CSS/JS.
4. **Respetar el diseño de la PEC 3** (ver [skills/estilo-visual.md](skills/estilo-visual.md)).
5. **Anotar en [PLAN.md](PLAN.md)** cada cambio importante.
6. **No publicar nada fuera** (GitHub, redes) sin que Carmen lo pida: el `git push` lo hace ella.
7. **No tocar `media/`**: es el material original de Carmen. La web usa copias en `assets/`.
