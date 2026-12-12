import Link from 'next/link'
import { WHATSAPP_NUMBER, SEO_TRADES } from '@/lib/seo-trades'

export default function TradeSeoPage({ trade }) {
  const url = `https://wookopro.com/${trade.slug}`
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(trade.whatsappMessage)}`
  const otherTrades = Object.values(SEO_TRADES).filter((item) => item.slug !== trade.slug)
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: trade.title,
        description: trade.description,
        serviceType: trade.serviceType,
        areaServed: { '@type': 'City', name: 'Dakar' },
        provider: { '@type': 'Organization', name: 'Wooko PRO', url: 'https://wookopro.com' },
        url,
      },
      {
        '@type': 'FAQPage',
        mainEntity: trade.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://wookopro.com' },
          { '@type': 'ListItem', position: 2, name: trade.h1, item: url },
        ],
      },
    ],
  }

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-bold">
            <span className="text-[#0B2A4A]">WOOKO</span>
            <span className="text-[#FF6A00]">PRO</span>
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#25D366] px-4 py-2 font-semibold text-white hover:bg-[#20BA5A]"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <article className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
        <nav aria-label="Fil d’Ariane" className="mb-6 text-sm text-slate-500">
          <Link href="/" className="hover:text-[#FF7A00]">Accueil</Link>
          <span aria-hidden="true"> / </span>
          <span>{trade.h1}</span>
        </nav>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">{trade.h1}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">{trade.intro}</p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex rounded-2xl bg-[#25D366] px-7 py-4 text-lg font-bold text-white shadow-lg hover:bg-[#20BA5A]"
        >
          Demander un devis sur WhatsApp
        </a>
        <p className="mt-3 text-sm text-slate-500">WhatsApp : +33 7 77 36 94 62</p>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">{trade.servicesTitle}</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {trade.services.map((service) => (
              <li key={service} className="rounded-xl border bg-slate-50 px-4 py-3">{service}</li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Comment ça marche</h2>
          <ol className="mt-5 space-y-3">
            {trade.steps.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF7A00] font-bold text-white">
                  {index + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Questions fréquentes</h2>
          <div className="mt-5 space-y-5">
            {trade.faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-bold">{faq.question}</h3>
                <p className="mt-1 leading-relaxed text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <nav aria-label="Autres métiers à Dakar" className="mt-14 border-t pt-8">
          <h2 className="text-xl font-bold">Autres artisans à Dakar</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {otherTrades.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/${item.slug}`}
                  className="inline-flex rounded-xl border px-4 py-2 font-medium hover:border-[#FF7A00] hover:text-[#FF7A00]"
                >
                  {item.h1.split(' — ')[0]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </main>
  )
}
