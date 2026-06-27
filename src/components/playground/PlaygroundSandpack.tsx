'use client'

import { useState } from 'react'
import {
  SandpackCodeEditor,
  SandpackPreview,
  SandpackProvider,
} from '@codesandbox/sandpack-react'
import { useTranslations } from 'next-intl'
import { playgroundDemos } from '@/components/playground/demos'
import { fusionSandpackTheme } from '@/components/playground/fusionTheme'

export const PlaygroundSandpack = () => {
  const t = useTranslations('playground')
  const [activeDemoId, setActiveDemoId] = useState(playgroundDemos[0].id)

  const activeDemo =
    playgroundDemos.find((demo) => demo.id === activeDemoId) ?? playgroundDemos[0]

  const handleDemoChange = (demoId: string) => {
    setActiveDemoId(demoId)
  }

  const handleDemoKeyDown = (event: React.KeyboardEvent, demoId: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleDemoChange(demoId)
    }
  }

  return (
    <div className="playground-sandpack mt-10 overflow-hidden rounded border border-hairline">
      <div className="flex flex-wrap items-center gap-2 border-b border-hairline bg-deep px-4 py-3">
        {playgroundDemos.map((demo) => {
          const isActive = demo.id === activeDemo.id

          return (
            <button
              key={demo.id}
              type="button"
              onClick={() => handleDemoChange(demo.id)}
              onKeyDown={(event) => handleDemoKeyDown(event, demo.id)}
              aria-pressed={isActive}
              aria-label={t(`demos.${demo.id}`)}
              className={`rounded-sharp border px-3 py-1.5 font-body text-[11px] uppercase tracking-label transition-colors ${
                isActive
                  ? 'border-violet bg-violet/10 text-violet'
                  : 'border-hairline text-muted hover:border-violet/40 hover:text-primary'
              }`}
            >
              {t(`demos.${demo.id}`)}
            </button>
          )
        })}
      </div>

      <SandpackProvider
        key={activeDemo.id}
        theme={fusionSandpackTheme}
        template={activeDemo.template}
        files={activeDemo.files}
        options={{
          autorun: true,
          autoReload: true,
          recompileMode: 'immediate',
          recompileDelay: 300,
          externalResources: [],
        }}
      >
        <div className="flex min-h-[420px] flex-col lg:flex-row">
          <div className="flex min-h-[280px] flex-1 flex-col border-b border-hairline bg-deep lg:min-h-[420px] lg:border-b-0 lg:border-r">
            <div className="flex items-center gap-3 border-b border-hairline px-4 py-2.5">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
                <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
                <span className="h-2 w-2 rounded-full bg-[#28C840]" />
              </div>
              <span className="font-mono text-xs text-muted">{activeDemo.filename}</span>
            </div>
            <SandpackCodeEditor
              showTabs={false}
              showLineNumbers
              wrapContent
              style={{ flex: 1, minHeight: '320px', height: '100%' }}
            />
          </div>

          <div className="flex min-h-[280px] flex-1 flex-col bg-deep lg:min-h-[420px]">
            <div className="border-b border-hairline px-4 py-2.5">
              <span className="font-body text-xs uppercase tracking-label text-faint">
                {t('output')}
              </span>
            </div>
            <SandpackPreview
              showNavigator={false}
              showRefreshButton={false}
              showOpenInCodeSandbox={false}
              style={{ flex: 1, minHeight: '280px', height: '100%' }}
            />
          </div>
        </div>
      </SandpackProvider>
    </div>
  )
}
