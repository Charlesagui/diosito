# Escarcha

Un gatito que vive arriba del input de Claude Code y, al terminar cada turno, opina con sarcasmo útil: un riesgo que nadie nombró, algo sin probar, un paso que falta. Si no tiene nada que aportar, se calla.

- `/escarcha` lo calla o lo despierta.
- El botón "Cerrar" descarta el comentario.
- Cada comentario es una llamada corta a Haiku con el último pedido y la respuesta, recortados. Se suma al consumo de la sesión.
- En la terminal se ve como una carita de texto.

## Instalación

En la app de escritorio: **+** al lado del input, **Plugins**, **Add marketplace** con `charlesagui/escarcha`, y después **Add plugin**.

En una sesión de terminal:

```
/plugin install escarcha --marketplace charlesagui/escarcha
```

Desde una consola:

```bash
claude plugin install escarcha --marketplace charlesagui/escarcha
```

