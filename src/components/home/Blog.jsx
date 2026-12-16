import Link from "next/link";
import styles from "./Blog.module.css";
import MyButton from '@/components/layout/MyButton';
import { getPosts } from '@/lib/blog';

/** The three newest articles from content/blog. Renders nothing until the first article is published. */
const Blog = () => {
    const posts = getPosts().slice(0, 3);
    if (!posts.length) return null;
    return (
        <section className={styles.blogSection}>
            <div className="container">
                <div className={styles.headerRow}>
                    <h2 className={styles.heading}>
                        Our <span className={styles.underlinedText}>
                            <span className={styles.highlight}>Blog</span>
                        </span>
                    </h2>
                    <div className={styles.viewMoreBtn}>
                        <MyButton text="View More" link="/blog" className="btn_white" />
                    </div>
                </div>

                <div className="row g-4">
                    {posts.map((post) => (
                        <div key={post.slug} className="col-lg-4 col-md-4">
                            <div className={styles.blogCard}>
                                <div className={styles.cardThumb}>
                                    <img src={post.cover} alt="" loading="lazy" />
                                </div>
                                <h3 className={styles.cardTitle}>{post.title}</h3>
                                <p className={styles.cardDesc}>{post.description}</p>
                                <div className={styles.cardMeta}>
                                    <div className={styles.metaItem}>
                                        <span className={styles.metaIcon}>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                                <line x1="3" y1="10" x2="21" y2="10"></line>
                                            </svg>
                                        </span>
                                        <time dateTime={post.date}>{post.dateLabel}</time>
                                    </div>
                                    <div className={styles.metaItem}>
                                        <span className={styles.metaIcon}>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <circle cx="12" cy="12" r="10"></circle>
                                                <polyline points="12 6 12 12 16 14"></polyline>
                                            </svg>
                                        </span>
                                        <span>{post.readTime}</span>
                                    </div>
                                </div>
                                <Link href={'/blog/' + post.slug} className={styles.readLink}>
                                    Read Article
                                    <svg width="50" height="50" viewBox="0 0 36 36" fill="none">
                                        <path d="M27 19V25C27 25.5304 26.7893 26.0391 26.4142 26.4142C26.0391 26.7893 25.5304 27 25 27H11C10.4696 27 9.96086 26.7893 9.58579 26.4142C9.21071 26.0391 9 25.5304 9 25V11C9 10.4696 9.21071 9.96086 9.58579 9.58579C9.96086 9.21071 10.4696 9 11 9H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M27 9L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M21 9H27V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;
