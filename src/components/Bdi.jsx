// Wraps English runs inside Arabic text in <bdi> so they keep their own order.
// A run is English words joined by spaces, ': ', ' - ', ' + ' or ' & ', and may include
// numbers ("React 19", "09 2D Array Intro") and fully English parentheses ("Maximilian (Node)").
const W = "(?:[0-9]+ )*[0-9]*[A-Za-z][A-Za-z0-9+#.&;/'\\-]*"
const P = "\\([A-Za-z0-9+#.&;/' \\-]+\\)"
const RE = new RegExp(`(${W}(?:(?: |: | - | \\+ | & )(?:${W}|${P}|[0-9]+))*)`, 'g')
export default function Bdi({ children }) {
  if (typeof children !== 'string') return children ?? null
  return children.split(RE).map((p, i) => (i % 2 ? <bdi key={i}>{p}</bdi> : p))
}
