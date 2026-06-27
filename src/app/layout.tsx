import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Loïc Nowakowski',
}

const RootLayout = ({ children }: { children: React.ReactNode }) => children

export default RootLayout
