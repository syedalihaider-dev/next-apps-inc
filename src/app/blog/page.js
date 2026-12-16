import Link from 'next/link';
import ContactSection from '@/components/common/ContactSection';
import { getPosts } from '@/lib/blog';
import styles from './blog.module.css';

export const metadata = {
    title: 'Blog | Practical guides on building apps and software | Next Apps',
    description: 'Practical guides from Next Apps on planning, budgeting and choosing a partner for mobile apps, web platforms and custom software.',
    alternates: { canonical: '/blog' },
    robots: { index: true, follow: true },
};

export default function BlogPage() {
    const posts = getPosts();
    return <main>
        <section className={styles.hero}><div className="container">
            <h1>Guides for people planning an app</h1>
            <p>Practical, plain-English articles on planning, budgeting, comparing options and preparing for a build, written from the work we do every day.</p>
        </div></section>
        <section className={'container ' + styles.list}>
            {posts.length ? <div className={styles.grid}>{posts.map(post => <article key={post.slug} className={styles.card}>
                <h2><Link href={'/blog/' + post.slug}>{post.title}</Link></h2>
                <p>{post.description}</p>
                <div className={styles.cardMeta}><time dateTime={post.date}>{post.dateLabel}</time><span>{post.readTime}</span></div>
            </article>)}</div>
            : <p className={styles.empty}>The first articles are on their way. In the meantime, <Link href="/contact-us">tell us about your project</Link>.</p>}
        </section>
        <ContactSection />
    </main>;
}
