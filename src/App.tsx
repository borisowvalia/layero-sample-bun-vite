export default function App() {
  return (
    <main
      style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        maxWidth: 640,
        margin: '4rem auto',
        padding: '0 1rem',
        lineHeight: 1.5,
      }}
    >
      <h1>Layero × Bun</h1>
      <p data-testid="bun-marker">
        Static SPA built with <strong>Bun</strong> as the package manager, plus
        Vite&nbsp;+&nbsp;React, on Layero.
      </p>
      <p>
        If you can read this, the bun <em>static</em> build path (builder v101 →
        <code> bun install</code> via the verdaccio mirror → <code>bun run build</code>)
        works end-to-end.
      </p>
    </main>
  )
}
