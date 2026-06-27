import { useTranslations } from 'next-intl'

export const PlaygroundSkeleton = () => {
  const t = useTranslations('playground')

  return (
    <div
      className="mt-10 overflow-hidden rounded border border-hairline"
      aria-busy="true"
      aria-label={t('loading')}
    >
      <div className="flex min-h-[420px] flex-col lg:flex-row">
        <div className="flex flex-1 flex-col border-b border-hairline bg-deep lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-3 border-b border-hairline px-4 py-2.5">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
              <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
              <span className="h-2 w-2 rounded-full bg-[#28C840]" />
            </div>
            <span className="font-mono text-xs text-muted">{t('filename')}</span>
          </div>
          <div className="flex flex-1 animate-pulse flex-col gap-3 p-5">
            <div className="h-3 w-3/4 rounded bg-hairline" />
            <div className="h-3 w-1/2 rounded bg-hairline" />
            <div className="h-3 w-2/3 rounded bg-hairline" />
            <div className="h-3 w-5/6 rounded bg-hairline" />
          </div>
        </div>
        <div className="flex flex-1 flex-col bg-deep">
          <div className="border-b border-hairline px-4 py-2.5">
            <span className="font-body text-xs uppercase tracking-label text-faint">
              {t('output')}
            </span>
          </div>
          <div className="flex flex-1 items-center justify-center">
            <div className="h-16 w-16 animate-pulse rounded-full bg-hairline" />
          </div>
        </div>
      </div>
    </div>
  )
}
