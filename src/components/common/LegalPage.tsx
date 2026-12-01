import type { ReactNode } from 'react'
import { Container, PageHeader } from '@/components/common/ui'
import { usePageMeta } from '@/hooks/usePageMeta'

export function LegalPage({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  usePageMeta(title, description)
  return (
    <>
      <PageHeader title={title} description={description} />
      <Container className="max-w-3xl py-10 sm:py-14">
        <div className="space-y-4 leading-relaxed text-ink [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-maroon-800 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
          {children}
        </div>
        <p className="mt-10 rounded-2xl bg-gold-100 p-4 text-sm text-gold-700">
          This is a plain-language starting point written for this website. Please have it reviewed by a qualified adviser and updated with the store&rsquo;s legal details before launch.
        </p>
      </Container>
    </>
  )
}
