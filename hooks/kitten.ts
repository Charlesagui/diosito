// Drawn small, so: big eyes, thick strokes, few details.
const frame = (label: string, eyes: string, mouth: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 44" width="40" height="37">
<style>
.eyes{animation:blink 5s infinite;transform-origin:24px 25px}
.ear{animation:twitch 6s infinite;transform-origin:36px 14px}
@keyframes blink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}
@keyframes twitch{0%,88%,94%,100%{transform:rotate(0deg)}91%{transform:rotate(9deg)}}
@media (prefers-reduced-motion:reduce){.eyes,.ear{animation:none}}
</style>
<title>${label}</title>
<g stroke-linecap="round" stroke-linejoin="round">
<path d="M8 21L8 4L21 11z" fill="#f2a65a" stroke="#a85f1f" stroke-width="1.500"/>
<path d="M11 14V9l5 3z" fill="#f7b8b8"/>
<g class="ear"><path d="M40 21L40 4L27 11z" fill="#f2a65a" stroke="#a85f1f" stroke-width="1.500"/><path d="M37 14V9l-5 3z" fill="#f7b8b8"/></g>
<ellipse cx="24" cy="26" rx="19" ry="16" fill="#f2a65a" stroke="#a85f1f" stroke-width="1.500"/>
<path d="M24 12v5M19 12.500l1 4M29 12.500l-1 4" stroke="#a85f1f" stroke-width="2"/>
<ellipse cx="24" cy="34" rx="8.500" ry="6" fill="#fff4e6"/>
<path d="M9 31l-7-1M9 34l-6 2M39 31l7-1M39 34l6 2" stroke="#a89a8c" stroke-width="1.200"/>
${eyes}
<path d="M22 30h4l-2 2.500z" fill="#e06c75" stroke="#e06c75"/>
${mouth}
</g>
</svg>`

// One brow up, half a smile: it has something to say.
export const TALKING = frame(
  'Escarcha opinando',
  '<g class="eyes"><circle cx="15.500" cy="25" r="4" fill="#26201b"/><circle cx="32.500" cy="25" r="4" fill="#26201b"/><circle cx="17" cy="23.500" r="1.400" fill="#fff"/><circle cx="34" cy="23.500" r="1.400" fill="#fff"/></g><path d="M29 18.500l7-1.500" stroke="#26201b" stroke-width="1.800"/><path d="M11.500 20.500h7.500" stroke="#26201b" stroke-width="1.800"/>',
  '<path d="M19 35q3 2 5-1q3 4 7-1" fill="none" stroke="#26201b" stroke-width="1.500"/>',
)

// Lids half down, flat mouth: watching, unconvinced.
export const WATCHING = frame(
  'Escarcha mirando',
  '<g class="eyes"><path d="M11.500 24.500a4 4 0 0 0 8 0zM28.500 24.500a4 4 0 0 0 8 0z" fill="#26201b"/><path d="M11 24.500h9M28 24.500h9" stroke="#26201b" stroke-width="1.800"/></g>',
  '<path d="M20.500 35.500h7" stroke="#26201b" stroke-width="1.500"/>',
)
