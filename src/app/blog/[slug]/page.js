import Link from 'next/link';
import { notFound } from 'next/navigation';
import ContactSection from '@/components/common/ContactSection';
import { getPost, getPosts } from '@/lib/blog';
import styles from '../blog.module.css';

const base = 'https://www.nextappsinc.com';
export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map(post => ({ slug: post.slug }));

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const post = getPost(slug);
    if (!post) notFound();
    return { title: post.title + ' | Next Apps', description: post.description,
        alternates: { canonical: '/blog/' + slug },
        openGraph: { type: 'article', title: post.title, description: post.description, url: base + '/blog/' + slug,
            publishedTime: post.date, authors: [post.author], images: [{ url: base + post.cover }] },
        robots: { index: true, follow: true } };
}

export default async function BlogArticle({ params }) {
    const { slug } = await params;
    const post = getPost(slug);
    if (!post) notFound();
    const url = base + '/blog/' + slug;
    const jsonLd = [
        { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.description, datePublished: post.date,
            dateModified: post.date, mainEntityOfPage: url, url, image: base + post.cover, wordCount: post.words,
            author: { '@type': 'Organization', name: 'Next Apps', url: base },
            publisher: { '@type': 'Organization', name: 'Next Apps', url: base, logo: { '@type': 'ImageObject', url: base + '/logo.png' } } },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: base },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: base + '/blog' },
            { '@type': 'ListItem', position: 3, name: post.title, item: url }] },
    ];
    return <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        <section className={styles.hero}><div className="container">
            <p className={styles.crumbs}><Link href="/">Home</Link> / <Link href="/blog">Blog</Link></p>
            <h1>{post.title}</h1>
            <p>{post.description}</p>
            <div className={styles.meta}><time dateTime={post.date}>{post.dateLabel}</time><span>{post.readTime}</span><span>By {post.author}</span></div>
        </div></section>
        <article className={'container ' + styles.article}>
            {/* The HTML comes from this repository's own markdown files, merged through a reviewed pull request. */}
            <div className={styles.body} dangerouslySetInnerHTML={{ __html: post.html }} />
            <p className={styles.footer}><Link href="/blog">← All articles</Link><Link href="/contact-us">Talk to us about your project →</Link></p>
        </article>
        <ContactSection />
    </main>;
}
