# Diosito

A kitten that lives above the Claude Code prompt. When a turn ends, he tells you one thing, blunt and objective: an uncomfortable truth, or an idea worth having. If he has nothing useful to add, he stays quiet.

He is asked to answer in the language you write in. In the terminal he is a face made of text.

*[En español](#en-español)*

## Install

In the desktop app: **+** next to the prompt, **Plugins**, **Add marketplace** with `Charlesagui/diosito`, then **Add plugin**.

In a terminal session:

```
/plugin install diosito --marketplace Charlesagui/diosito
```

From a shell:

```bash
claude plugin install diosito --marketplace Charlesagui/diosito
```

## Use

- `/diosito` mutes him or wakes him up, for the current session.
- **Dismiss** clears the comment.

## What he sends and what it costs

- Each time a turn of the main conversation ends with an answer, and he isn't muted, he makes one call to Claude Sonnet through your own Claude Code session. It counts toward your plan or API usage.
- That call holds your last request, Claude's answer, and a short summary of up to the last few turns with his own earlier comments. Long texts are cut. If your conversation has sensitive data in it, that excerpt can too.
- He contacts no other service, and writes nothing to disk himself. The recent turns are kept in memory only.
- He doesn't read your files, run commands, or change what Claude does.

## What each hook does

Claude Code warns on install that a hook may approve or rewrite tool calls. Diosito has no hook on tool calls or permissions. These are all the hooks he has, in [`hooks/register.tsx`](hooks/register.tsx):

| Hook | What it does |
| --- | --- |
| `session.start` | Registers the `/diosito` command. |
| `command.run` | Answers `/diosito` only, to mute or wake him. It doesn't see or change other commands. |
| `turn.start` | Keeps your request in memory for the comment and clears the previous one. It passes the request on unchanged. |
| `turn.complete` | Asks Sonnet for the comment, without delaying the turn or changing the answer. |
| `ui.render` | Draws the kitten, his comment and the Dismiss button above the prompt. |

## En español

Un gatito que vive arriba del input de Claude Code. Al terminar cada turno te dice una sola cosa, objetiva y cruda: una verdad incómoda o una idea que valga la pena. Si no tiene nada que aportar, se calla. Se le pide que opine en el idioma en que le escribís.

- `/diosito` lo calla o lo despierta, en la sesión actual.
- El botón **Dismiss** descarta el comentario.
- Cada turno que termina con una respuesta es una llamada a Sonnet desde tu propia sesión, y suma a tu consumo. Lleva tu último pedido, la respuesta y un resumen de los turnos recientes, todo recortado. No usa ningún otro servicio ni guarda nada en disco.

Al instalarlo, Claude Code avisa que un hook puede aprobar o reescribir acciones. Diosito no tiene ninguno sobre las acciones ni los permisos: sólo registra y atiende `/diosito`, mira cuándo empieza y termina cada turno, y dibuja el gato.

## License

[MIT](LICENSE)
