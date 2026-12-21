# Skill · Git y documentación

## Git
- Un commit por cambio con sentido, mensaje en español y en presente: `Arregla el menú en móvil`.
- `.gitignore` deja fuera archivos del sistema y del editor.
- `.gitattributes` fuerza finales de línea LF y marca las imágenes como binarias.
- Antes de subir: `git status` limpio y la web probada en el navegador.

## Subir a GitHub (la primera vez)
```
git remote add origin https://github.com/USUARIO/disto-ia.git
git branch -M main
git push -u origin main
```

## Documentación
- Cada cambio importante → una línea en `PLAN.md` (fecha, quién y por qué).
- Si cambia un agente o una forma de trabajar → actualizar `AGENTS.md` / `SKILLS.md`.
- README siempre al día: páginas, interacciones y proceso con IA.
