import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ContactSection from '@/components/common/ContactSection';
import { offerings } from './offerings';
import styles from './service.module.css';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(offerings).map(service => ({ service }));

export async function generateMetadata({ params }) {
    const { service } = await params;
    const offer = offerings[service];
    if (!offer) notFound();
    return { title: offer.title + ' | Next App', description: offer.description,
        alternates: { canonical: 'https://www.nextappinc.com/services/' + service },
        robots: { index: true, follow: true } };
}

export default async function ServicePage({ params }) {
    const { service } = await params;
    const offer = offerings[service];
    if (!offer) notFound();
    return <main>
        <section className={styles.hero}><div className={'container ' + styles.split}>
            <div><h1>{offer.title}</h1><p>{offer.intro}</p><a className={styles.cta} href="#contact">Discuss your project</a></div>
            <Image className={styles.image} src={offer.image} alt={offer.imageAlt} width={640} height={450} priority />
        </div></section>
        <section className={'container ' + styles.details}><h2>{offer.heading}</h2>
            <div className={styles.cards}>{offer.options.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
            <h2>What to bring to a first conversation</h2><p>{offer.brief}</p>
            <div className={styles.links}>{offer.related.map(([label, href]) => <Link key={href} href={href}>{label} →</Link>)}</div>
        </section>
        <ContactSection key={service} initialService={offer.name} />
    </main>;
}
