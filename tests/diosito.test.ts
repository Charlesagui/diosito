import { expect, mock, test } from 'claude-code/testing'

const BAND = {
  plugin: 'diosito',
  component: 'AbovePrompt',
  props: { hasSurvey: false },
} as const
const usage = { input_tokens: 1, output_tokens: 1, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 }
const DONE = { answer: 'Listo, sin tests.', durationMs: 5, isAborted: false, turnId: 't', reason: 'answer' } as const

for (const [reply, shown] of [['Sin tests, qué valiente.', true], ['NADA', false], ['NOTHING', false], ['No tests, valiente.', true]] as const) {
  test(`reply "${reply}" shown: ${shown}`, async ($, on) => {
    const clock = mock.clock(on)
    let asked = ''
    on('turn.start', (_, e) => ({ turnId: e.turnId }))
    on('turn.complete', (_, e) => ({ text: e.answer }))
    on('model.complete', (_, e) => {
      asked = e.prompt
      return { value: { isAnswered: true, text: reply, usage } } as never
    })
    await $.turn.start({ text: 'arreglá el login', turnId: 't' } as never)
    await $.turn.complete(DONE)
    await clock.settle()
    for (const surface of ['terminal', 'desktop', 'mobile'] as const) {
      const ui = await $.ui.mount({ ...BAND, surface } as never)
      const row = await ui.find({ type: 'Text', text: /valiente/ })
      expect(row !== undefined && row !== null).toBe(shown)
      if (surface !== 'terminal') {
        const art = await ui.find({ type: 'Svg' })
        expect((art?.props as { alt?: string }).alt).toBe(shown ? 'Diosito talking' : 'Diosito watching')
      }
      await ui.unmount()
    }
    expect(asked.includes('arreglá el login')).toBe(true)
    expect(asked.endsWith('en el idioma del pedido:')).toBe(true)
  })
}

test('muted, it asks no model', async ($, on) => {
  let calls = 0
  on('turn.complete', (_, e) => ({ text: e.answer }))
  on('model.complete', () => {
    calls += 1
    return { value: { isAnswered: true, text: 'x', usage } } as never
  })
  await $.command.run({ command: 'diosito', args: '' } as never)
  await $.turn.complete(DONE)
  expect(calls).toBe(0)
})
