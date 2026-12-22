import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import PrincipleIcon from '@/components/PrincipleIcon';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, breadcrumbJsonLd, webPageJsonLd, orgRef } from '@/lib/seo';
import { about, site, cta } from '@/lib/site';

export const metadata = pageMetadata('about');

// Content from the client's About copy (23 Dec). Section ids match the Who We Are menu.
export default function AboutPage() {
  return (
    <>
      <JsonLd data={[breadcrumbJsonLd('about'), webPageJsonLd('about', 'AboutPage', { mainEntity: orgRef() })]} />
      <PageHero eyebrow="Who we are" title="About ACENEURONS" lead={about.tagline} />

      <section className="section">
        <div className="container ab-intro">
          <Reveal variant="blur">
            <p className="lead" style={{ marginTop: 0 }}>{about.intro[0]}</p>
            <p className="body">{about.intro[1]}</p>
          </Reveal>
          <Reveal variant="zoom" delay={150} className="ab-belief">
            <p className="ab-belief-label">Core belief</p>
            <p className="ab-belief-text">{about.coreBelief}</p>
          </Reveal>
        </div>
      </section>

      <section id="vision" className="section bg-mist">
        <div className="container">
          <Reveal variant="clip">
            <p className="eyebrow">Vision &amp; Mission</p>
            <h2 className="h2" style={{ marginBottom: 40 }}>Where we are going, and why.</h2>
          </Reveal>
          <Reveal variant="up" stagger className="ab-vm">
            <div className="ab-vm-card ab-vm-vision">
              <span className="ab-vm-icon"><PrincipleIcon name="eye" size={26} /></span>
              <p className="ab-vm-label">Vision</p>
              <p className="ab-vm-text">{about.vision}</p>
            </div>
            <div className="ab-vm-card ab-vm-mission">
              <span className="ab-vm-icon"><PrincipleIcon name="target" size={26} /></span>
              <p className="ab-vm-label">Mission</p>
              <p className="ab-vm-text">{about.mission}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="values" className="section">
        <div className="container">
          <Reveal variant="clip">
            <p className="eyebrow">Our approach &amp; values</p>
            <h2 className="h2" style={{ marginBottom: 40 }}>What guides every engagement.</h2>
          </Reveal>
          <Reveal variant="flip" stagger className="ab-values">
            {about.values.map((v) => (
              <div key={v.title} className="card tilt">
                <span className="ind-icon"><PrincipleIcon name={v.icon} size={28} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="location" className="section bg-mist">
        <div className="container split" style={{ alignItems: 'center' }}>
          <Reveal variant="left">
            <p className="eyebrow">Where we operate</p>
            <h2 className="h2 h2-sm">Engineering and delivery across geographies.</h2>
            <p className="lead">{about.operateIntro}</p>
            <p className="body" style={{ marginTop: 16 }}>
              <strong className="addr-label"><PrincipleIcon name="pin" size={18} />Registered address</strong>
              <br />
              {site.legalName}, {site.address}
            </p>
          </Reveal>
          <Reveal variant="up" stagger className="ab-operate">
            {about.operate.map((o) => (
              <div key={o.label} className="ab-operate-item">
                <span className="ind-icon ab-small-icon"><PrincipleIcon name={o.icon} size={20} /></span>
                {o.label}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="why" className="section">
        <div className="container pr-split">
          <Reveal variant="left" className="pr-side">
            <p className="eyebrow">Why work with us</p>
            <h2 className="h2 h2-sm">Why Work With Us?</h2>
            <p className="lead">Five reasons organizations choose ACENEURONS as their engineering partner.</p>
            <Link href={cta.href} className="btn btn-primary mt-24">{cta.label}</Link>
          </Reveal>
          <Reveal variant="up" stagger as="ul" className="pr-list">
            {about.whyWorkWithUs.map((w) => (
              <li key={w.title}>
                <span className="pr-icon"><PrincipleIcon name={w.icon} size={22} /></span>
                <div>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
