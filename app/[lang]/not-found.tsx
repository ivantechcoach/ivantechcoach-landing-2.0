'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { getDefaultLanguage, isValidLanguage } from '@/lib/content'
import esContent from '@/content/es.json'
import caContent from '@/content/ca.json'
import enContent from '@/content/en.json'

const byLang = { es: esContent, ca: caContent, en: enContent }

export default function NotFound() {
  const seg = usePathname()?.split('/')[1] ?? ''
  const lang = isValidLanguage(seg) ? seg : getDefaultLanguage()
  const c = byLang[lang].notFound

  return (
    <main className="min-h-screen flex items-center justify-center bg-[var(--bg)] text-[var(--text)] px-6">
      <div className="max-w-md w-full border border-[var(--border)] bg-[var(--card)] rounded-xl p-8 space-y-4">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--primary)]">
          {`[SYS // ERR ${c.code}]`}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">{c.title}</h1>
        <p className="text-[var(--text-soft)]">{c.description}</p>
        <Link
          href={`/${lang}`}
          className="inline-block rounded-lg bg-[var(--cta-bg)] text-[var(--cta-text)] px-4 py-2 text-sm font-medium"
        >
          {c.home}
        </Link>
      </div>
    </main>
  )
}
