export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        '/secure-wooleen-admin',
        '/login',
        '/provider/login',
        '/provider/dashboard',
        '/provider/subscription',
        '/client/dashboard',
      ],
    },
    sitemap: 'https://wookopro.com/sitemap.xml',
  }
}
