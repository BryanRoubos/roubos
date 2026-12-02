import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import "./reference-home.css";

export default function Home() {
  return (
    <div className="reference-home">
      <section className="reference-hero" aria-labelledby="reference-headline" id="home">
        <div className="reference-hero-backdrop" aria-hidden="true">
          <span className="reference-hero-arc reference-hero-arc-a" />
          <span className="reference-hero-arc reference-hero-arc-b" />
          <span className="reference-hero-photo"><Image unoptimized src="/hero.jpg" alt="Bryan Roubos portfolio hero portrait" fill sizes="(max-width: 780px) 100vw, 65vw" priority /></span>
        </div>
        <div className="shell reference-hero-shell">
          <div className="reference-hero-copy">
            <div className="reference-overline"><span>BRYAN ROUBOS</span><i /></div>
            <h1 id="reference-headline">I build systems.<br /><em>And worlds.</em></h1>
            <p className="reference-deck">AI Engineer &amp; Backend Developer</p>
            <p className="reference-positioning">Software Engineering Student @ HU Utrecht<br />Python, Go, Kubernetes</p>
            <p className="reference-intro">Through Tandem-IT, I build Go backend services for HU Utrecht&apos;s AI Infrastructure Cluster. My work connects language models to streaming chat APIs, with conversation state, cancellation and context limits. Outside code, I write <em>Where the Light Falls</em>, an original fantasy novel.</p>
            <div className="reference-hero-actions">
              <Link href="/engineering" className="reference-primary">EXPLORE ENGINEERING</Link>
              <Link className="reference-secondary" href="/where-the-light-falls">ENTER WHERE THE LIGHT FALLS</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="shell reference-selected" aria-labelledby="selected-title" id="selected">
        <h2 id="selected-title">Two sides of my work</h2>
        <div className="reference-cards">
          <Link className="reference-card reference-card-work" href="/engineering">
            <div className="reference-card-art" aria-hidden="true" />
            <div className="reference-card-overlay" aria-hidden="true" />
            <div className="reference-card-copy">
              <span className="reference-card-category">AI / SYSTEMS / ENGINEERING</span>
              <h3>AI Engineering &amp;<br />Systems</h3>
              <p>Model integration, streaming APIs and backend systems for HU Utrecht&apos;s AI Infrastructure Cluster. Explore the decisions behind my work.</p>
              <span className="reference-card-action">EXPLORE ENGINEERING</span>
            </div>
          </Link>
          <Link className="reference-card reference-card-world" href="/where-the-light-falls">
            <div className="reference-card-art" aria-hidden="true" />
            <div className="reference-card-overlay" aria-hidden="true" />
            <div className="reference-card-copy">
              <span className="reference-card-category">WRITING / WORLDBUILDING / VISUAL DEVELOPMENT</span>
              <h3>Where the<br />Light Falls</h3>
              <p>A missing sister. A city divided by a canyon. An original novel told through writing, characters and an illustrated world.</p>
              <span className="reference-card-action">ENTER THE WORLD</span>
            </div>
          </Link>
        </div>
      </section>

      <section className="portfolio-now shell" aria-labelledby="portfolio-now-title">
        <span className="reference-section-index">01 / ENGINEERING FOCUS</span>
        <div>
          <h2 id="portfolio-now-title">The engineering <em>behind the answer.</em></h2>
          <p>A useful AI application needs more than a model response. I work on the backend behavior around it: keeping conversations coherent, stopping requests when users cancel, and handling the limits of shared model infrastructure.</p>
          <Link href="/engineering/ai-cluster" className="portfolio-inline-link">READ THE AI CLUSTER CASE STUDY</Link>
        </div>
      </section>

      <section className="reference-contact shell" id="contact">
        <span className="reference-section-index">02 / CONNECT</span>
        <div>
          <h2>Have something<br /><em>worth building?</em></h2>
          <p>I’m open to conversations about AI engineering, intelligent systems, and creative projects.</p>
          <div className="reference-contact-links">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LINKEDIN</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer">GITHUB</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
