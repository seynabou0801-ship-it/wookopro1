import './globals.css'

export const metadata = {
  metadataBase: new URL('https://wookopro.com'),
  title: 'WookoPRO - Marketplace de Services au Sénégal',
  description:
    "Application connectée à WhatsApp qui met en relation clients et artisans qualifiés à Dakar et au Sénégal : plombier, électricien, menuisier et autres professionnels.",
  alternates: { canonical: 'https://wookopro.com' },
  openGraph: {
    title: 'WookoPRO - Marketplace de Services au Sénégal',
    description:
      "Application connectée à WhatsApp qui met en relation clients et artisans qualifiés à Dakar et au Sénégal.",
    url: 'https://wookopro.com',
    siteName: 'Wooko PRO',
    locale: 'fr_SN',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  )
}