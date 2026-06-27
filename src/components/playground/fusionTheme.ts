import type { SandpackTheme } from '@codesandbox/sandpack-react'

export const fusionSandpackTheme: SandpackTheme = {
  colors: {
    surface1: '#0A0A0C',
    surface2: '#131318',
    surface3: '#23232A',
    clickable: '#8A8B94',
    base: '#F5F4F7',
    disabled: '#52535B',
    hover: '#AB19F5',
    accent: '#AB19F5',
    error: '#F51934',
    errorSurface: '#2A1640',
  },
  syntax: {
    plain: '#F5F4F7',
    comment: { color: '#52535B', fontStyle: 'italic' },
    keyword: { color: '#AB19F5' },
    tag: { color: '#00E5FF' },
    punctuation: { color: '#8A8B94' },
    definition: { color: '#F5F4F7' },
    property: { color: '#AB19F5' },
    static: { color: '#00E5FF' },
    string: { color: '#7BDA91' },
  },
  font: {
    body: 'var(--font-dm-sans, system-ui, sans-serif)',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    size: '13px',
    lineHeight: '1.6',
  },
}
