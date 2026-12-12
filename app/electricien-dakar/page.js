import TradeSeoPage from '@/components/TradeSeoPage'
import { SEO_TRADES, tradeMetadata } from '@/lib/seo-trades'

export const metadata = tradeMetadata(SEO_TRADES.electricien)

export default function Page() {
  return <TradeSeoPage trade={SEO_TRADES.electricien} />
}
