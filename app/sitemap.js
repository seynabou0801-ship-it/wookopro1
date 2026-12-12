export default function sitemap() {
  const baseUrl = 'https://wookopro.com'
  return [
    { url: baseUrl, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/plombier-dakar`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/electricien-dakar`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/menuisier-dakar`, changeFrequency: 'weekly', priority: 0.9 },
  ]
}
