// Wraps English runs inside Arabic text in <bdi> so they keep their own order.
// A run is English words joined by spaces, ': ', ' - ', ' + ' or ' & ', and may include
// numbers ("React 19", "09 2D Array Intro") and fully English parentheses ("Maximilian (Node)").
const W = "(?:[0-9]+ )*[0-9]*[A-Za-z][A-Za-z0-9+#.&;/'\\-]*"
const P = "\\([A-Za-z0-9+#.&;/' \\-]+\\)"
const RE = new RegExp(`(${W}(?:(?: |: | - | \\+ | & )(?:${W}|${P}|[0-9]+))*)`, 'g')
// Sentence punctuation at the end of an English run belongs to the Arabic sentence, not to the run:
// "... على App Store." must end with the period on the left, after the English words.
const TAIL = /[.;:,!?]+$/
export default function Bdi({ children }) {
  if (typeof children !== 'string') return children ?? null
  // Pure English text needs no help, and marks added to it would flip a dir="auto" line to RTL.
  if (!/[\u0600-\u06FF]/.test(children)) return children
  return children.split(RE).map((p, i) => {
    if (i % 2 === 0) return p
    const t = (p.match(TAIL) || [''])[0]
    return t ? [<bdi key={i}>{p.slice(0, p.length - t.length)}</bdi>, '\u200F' + t] : <bdi key={i}>{p}</bdi>
  })
}
