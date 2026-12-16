import { offerings } from './services/[service]/offerings';
import { getPosts } from '@/lib/blog';

const base = 'https://www.nextappsinc.com';

const services = [
    'android-app-development-services', 'app-prototyping-services', 'app-store-optimization-services',
    'ar-vr-app-development-services', 'blockchain-mobile-app-development-services',
    'cross-platform-app-development-services', 'flutter-app-development-services',
    'ios-app-development-services', 'mobile-game-development-services',
    'mobile-web-app-development-services', 'react-native-app-development-services',
    'wearable-app-development-services', ...Object.keys(offerings),
];

const industries = [
    'agencies', 'automotive', 'ecommerce', 'education', 'finance',
    'healthcare', 'insurance', 'real-estate', 'travel',
].map(name => `${name}-app-development`);

export default function sitemap() {
    return [
        { url: base, priority: 1 },
        ...services.map(slug => ({ url: `${base}/services/${slug}`, priority: 0.9 })),
        ...industries.map(slug => ({ url: `${base}/industries/${slug}`, priority: 0.8 })),
        ...['about-us', 'case-studies', 'contact-us', 'blog'].map(slug => ({ url: `${base}/${slug}`, priority: 0.7 })),
        ...getPosts().map(post => ({ url: `${base}/blog/${post.slug}`, lastModified: post.date, priority: 0.6 })),
        ...['privacy-policy', 'terms-and-conditions'].map(slug => ({ url: `${base}/${slug}`, priority: 0.3 })),
    ];
}
