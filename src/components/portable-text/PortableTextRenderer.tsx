import Link from 'next/link'
import {
  PortableText,
  type PortableTextComponents,
} from '@portabletext/react'
import type { PortableTextBlock } from '@portabletext/types'

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="font-body text-base leading-relaxed text-muted">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="font-heading text-2xl font-bold text-primary">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-heading text-xl font-bold text-primary">{children}</h3>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc space-y-2 pl-5 font-body text-base text-muted">{children}</ul>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-primary">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ children, value }) => {
      const href = value?.href
      if (!href) return <>{children}</>

      return (
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-violet underline-offset-4 transition-colors hover:underline"
        >
          {children}
        </Link>
      )
    },
  },
}

type PortableTextRendererProps = {
  value: PortableTextBlock[]
}

export const PortableTextRenderer = ({ value }: PortableTextRendererProps) => {
  if (!value?.length) return null

  return (
    <div className="flex flex-col gap-4">
      <PortableText value={value} components={components} />
    </div>
  )
}
