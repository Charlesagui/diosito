# Diosito

Un gatito que vive arriba del input de Claude Code y, al terminar cada turno, opina, objetivo y crudo: una verdad incómoda o, si se le ocurre, una idea que valga la pena. Si no tiene nada que aportar, se calla.

- `/diosito` lo calla o lo despierta.
- El botón "Cerrar" descarta el comentario.
- Cada comentario es una llamada a Sonnet con el último pedido, la respuesta y un resumen de los turnos recientes, todo recortado. Se suma al consumo de la sesión.
- En la terminal se ve como una carita de texto.

## Instalación

En la app de escritorio: **+** al lado del input, **Plugins**, **Add marketplace** con `Charlesagui/escarcha`, y después **Add plugin**.

En una sesión de terminal:

```
/plugin install diosito --marketplace Charlesagui/escarcha
```

Desde una consola:

```bash
claude plugin install diosito --marketplace Charlesagui/escarcha
```

