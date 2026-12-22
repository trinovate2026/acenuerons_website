import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/seo';
import PrincipleIcon from '@/components/PrincipleIcon';
import { industries, industriesIntro, cta } from '@/lib/site';

export const metadata = pageMetadata('industries');

// Client copy, 23 Dec: eight industries, each with its focus areas as tags, plus "And beyond".
export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('industries')} />
      <PageHero eyebrow="Industries" title={industriesIntro.title} lead={industriesIntro.lead} />
      <section className="section">
        <div className="container">
          <Reveal variant="clip">
            <p className="eyebrow">By industry</p>
            <h2 className="h2" style={{ marginBottom: 40 }}>Focus areas</h2>
          </Reveal>
          <Reveal variant="flip" stagger className="ind-grid">
            {industries.map((ind, i) => (
              <article key={ind.id} id={ind.id} className="card card-top tilt" style={{ borderTopColor: ['#142738', '#0b7b57', '#1dbe86'][i % 3], scrollMarginTop: 120 }}>
                <span className="ind-icon"><PrincipleIcon name={ind.icon} size={28} /></span>
                <h3 className="ind-name">{ind.name}</h3>
                <div className="ind-tags">
                  {ind.focus.map((f) => (
                    <span key={f}>{f}</span>
                  ))}
                </div>
              </article>
            ))}
          </Reveal>
          <Reveal variant="up" className="ind-beyond">
            <span className="ind-icon ind-beyond-icon"><PrincipleIcon name="globe" size={26} /></span>
            <div>
              <h3>And beyond</h3>
              <p>{industriesIntro.beyond}</p>
            </div>
            <Link href={cta.href} className="btn btn-gold">{industriesIntro.cta}</Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
