// Wraps English runs inside Arabic text in <bdi> (same rule as the old site).
const RE = /([A-Za-z][A-Za-z0-9+#.&;/\- ]*[A-Za-z0-9+#]|[A-Za-z])/g
export default function Bdi({ children }) {
  if (typeof children !== 'string') return children ?? null
  return children.split(RE).map((p, i) => (i % 2 ? <bdi key={i}>{p}</bdi> : p))
}
