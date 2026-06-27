import type { SandpackPredefinedTemplate } from '@codesandbox/sandpack-react'

export type PlaygroundDemo = {
  id: string
  filename: string
  template: SandpackPredefinedTemplate
  files: Record<string, { code: string; active?: boolean }>
}

export const playgroundDemos: PlaygroundDemo[] = [
  {
    id: 'pulse',
    filename: 'Pulse.jsx',
    template: 'react',
    files: {
      '/App.js': {
        active: true,
        code: `export default function App() {
  return (
    <div className="stage">
      <div className="pulse">
        <span className="ring" />
        <span className="ring" />
        <span className="ring" />
        <span className="core" />
      </div>
      <p className="label">Edit the color or ring count</p>
      <style>{\`
        .stage {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          background: #0A0A0C;
          font-family: system-ui, sans-serif;
        }
        .pulse {
          position: relative;
          width: 8rem;
          height: 8rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ring {
          position: absolute;
          border: 1px solid #AB19F5;
          border-radius: 9999px;
          animation: pulse-ring 2s ease-out infinite;
        }
        .ring:nth-child(1) { inset: 0; opacity: 0.4; }
        .ring:nth-child(2) { inset: 12.5%; opacity: 0.6; animation-delay: 0.4s; }
        .ring:nth-child(3) { inset: 25%; opacity: 0.8; animation-delay: 0.8s; }
        .core {
          width: 0.75rem;
          height: 0.75rem;
          border-radius: 9999px;
          background: #AB19F5;
          box-shadow: 0 0 20px #AB19F5;
        }
        .label {
          margin: 0;
          font-size: 11px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #52535B;
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.85); opacity: 0.9; }
          100% { transform: scale(1.35); opacity: 0; }
        }
      \`}</style>
    </div>
  )
}`,
      },
    },
  },
  {
    id: 'neon',
    filename: 'NeonGrid.jsx',
    template: 'react',
    files: {
      '/App.js': {
        active: true,
        code: `const cells = Array.from({ length: 36 }, (_, i) => i)

export default function App() {
  return (
    <div className="stage">
      <div className="grid">
        {cells.map((cell) => (
          <span
            key={cell}
            className="cell"
            style={{ animationDelay: \`\${cell * 0.08}s\` }}
          />
        ))}
      </div>
      <p className="label">36 cells · staggered glow</p>
      <style>{\`
        .stage {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          background: #0A0A0C;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(6, 2.5rem);
          gap: 0.35rem;
        }
        .cell {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 2px;
          background: #16161E;
          animation: glow 2.4s ease-in-out infinite;
        }
        .label {
          margin: 0;
          font-size: 11px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #52535B;
          font-family: system-ui, sans-serif;
        }
        @keyframes glow {
          0%, 100% { background: #16161E; box-shadow: none; }
          50% { background: #4A1F80; box-shadow: 0 0 12px #AB19F5; }
        }
      \`}</style>
    </div>
  )
}`,
      },
    },
  },
  {
    id: 'fibonacci',
    filename: 'Fibonacci.js',
    template: 'react',
    files: {
      '/App.js': {
        active: true,
        code: `const fib = (n) => (n <= 1 ? n : fib(n - 1) + fib(n - 2))

const sequence = Array.from({ length: 14 }, (_, i) => fib(i))
const golden = sequence.slice(1).map((v, i) => (v / sequence[i]).toFixed(3))

export default function App() {
  return (
    <div className="stage">
      <h1 className="title">Fibonacci</h1>
      <div className="row">
        {sequence.map((value, index) => (
          <span key={index} className="chip">{value}</span>
        ))}
      </div>
      <p className="hint">φ ratios: {golden.join(' · ')}</p>
      <style>{\`
        .stage {
          min-height: 100vh;
          padding: 2rem;
          background: #0A0A0C;
          color: #F5F4F7;
          font-family: ui-monospace, monospace;
        }
        .title {
          margin: 0 0 1rem;
          font-size: 1.25rem;
          color: #AB19F5;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .chip {
          padding: 0.35rem 0.6rem;
          border: 1px solid #23232A;
          border-radius: 2px;
          font-size: 0.85rem;
          background: #131318;
        }
        .hint {
          margin-top: 1.25rem;
          font-size: 0.75rem;
          color: #52535B;
          line-height: 1.6;
        }
      \`}</style>
    </div>
  )
}`,
      },
    },
  },
]
