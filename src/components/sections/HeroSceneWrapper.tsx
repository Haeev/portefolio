'use client'

import dynamic from 'next/dynamic'
import { useReducedMotion } from '@/lib/useReducedMotion'
import { HeroSceneStatic } from '@/components/three/HeroScene'

const HeroSceneDynamic = dynamic(
  () => import('@/components/three/HeroScene').then((m) => m.HeroScene),
  { ssr: false, loading: () => <HeroSceneStatic /> }
)

export const HeroSceneWrapper = () => {
  const reducedMotion = useReducedMotion()
  if (reducedMotion) return <HeroSceneStatic />
  return <HeroSceneDynamic />
}
