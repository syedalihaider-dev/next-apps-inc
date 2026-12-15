export default function robots() {
    return {
        rules: { userAgent: '*', allow: '/', disallow: '/api/' },
        sitemap: 'https://www.nextappsinc.com/sitemap.xml',
    };
}
