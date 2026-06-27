export { metadata, viewport } from 'next-sanity/studio'

type StudioLayoutProps = {
  children: React.ReactNode
}

export default function StudioLayout({ children }: StudioLayoutProps) {
  return children
}
