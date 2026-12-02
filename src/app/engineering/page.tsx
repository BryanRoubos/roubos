import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Engineer & Backend Developer",
  description: "Bryan Roubos, Software Engineering student at HU Utrecht. Explore Go backend engineering, model integration and streaming APIs for the AI Infrastructure Cluster.",
  alternates: { canonical: "/engineering" },
  openGraph: {
    title: "AI Engineer & Backend Developer | Bryan Roubos",
    description: "Go backend services, model integration and streaming APIs for HU Utrecht's AI Infrastructure Cluster. Explore my engineering work and technical case study.",
    url: "/engineering",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Engineer & Backend Developer | Bryan Roubos",
    description: "Go backend services, model integration and streaming APIs for HU Utrecht's AI Infrastructure Cluster.",
  },
};

export default function Engineering() {
  return (
    <div className="engineering-page">
      <section className="engineering-hero" aria-labelledby="engineering-title">
        <div className="shell engineering-hero-inner">
          <div className="engineering-hero-main">
            <span className="eyebrow">01 / AI ENGINEERING &amp; SYSTEMS</span>
            <h1 id="engineering-title">AI engineering.<br /><em>Reliable systems.</em></h1>
            <p>{site.headline}</p>
            <p>Through Tandem-IT, I build the backend behavior behind AI applications: model integration, streaming responses and conversation management for HU Utrecht&apos;s AI Infrastructure Cluster.</p>
            <div className="engineering-hero-actions">
              <Link className="reference-primary" href="/engineering/ai-cluster">READ THE AI CLUSTER CASE STUDY</Link>
              <a className="text-link" href={site.github} target="_blank" rel="noopener noreferrer">View GitHub</a>
            </div>
          </div>
          <aside className="engineering-hero-aside" aria-label="Engineering focus">
            <span className="eyebrow">ENGINEERING FOCUS</span>
            <h2>Backend development<br /><em>for AI infrastructure.</em></h2>
            <p>Through Tandem-IT, I help develop the backend of HU Utrecht&apos;s internal AI platform, built to support students, lecturers, research groups and study programs running and training models on shared GPU infrastructure.</p>
            <span className="engineering-hero-aside-foot">TANDEM-IT / HU UTRECHT</span>
          </aside>
        </div>
      </section>

      <section className="engineering-evidence shell" aria-label="Experience at a glance">
        <div><span>AI INFRASTRUCTURE</span><strong>Tandem-IT · HU Utrecht</strong><p>Backend internship</p></div>
        <div><span>50,000+ USERS</span><strong>Groupvibe</strong><p>Platform I helped develop</p></div>
        <div><span>3RD OF 9 TEAMS</span><strong>Digital Product Passport</strong><p>Four-day hackathon</p></div>
      </section>

      <section className="section-space engineering-feature" id="projects" aria-labelledby="engineering-project-title">
        <div className="shell two-column-section">
          <div>
            <span className="eyebrow">02 / CURRENT ENGINEERING WORK</span>
            <h2 id="engineering-project-title">Inside the AI<br /><em>Infrastructure Cluster.</em></h2>
            <p className="engineering-feature-note">Go / Ollama / SSE / Kubernetes</p>
          </div>
          <div className="prose engineering-feature-copy">
            <p className="engineering-lead">AI computing should be available beyond a single lab or project.</p>
            <p>HU Utrecht&apos;s AI Infrastructure Cluster is an internal platform intended for students, lecturers, research groups and entire study programs to run and train AI models using shared GPU infrastructure.</p>
            <p>My contributions include the Go chat backend: streaming Ollama responses to the browser, managing conversations, and cancelling model requests without losing the text already received.</p>
            <p className="engineering-question">The engineering challenge is keeping the application predictable when a model starts slowly, a user cancels, or shared inference capacity is full.</p>
            <p>I implemented context budgeting, model request limits and stable conversation pagination to handle those conditions. The case study explains the request flow, the tradeoffs and the next steps toward wider use.</p>
            <div className="engineering-hero-actions"><Link className="reference-primary" href="/engineering/ai-cluster">EXPLORE THE TECHNICAL CASE STUDY</Link></div>
            <p className="engineering-project-status">Ongoing team project. The chat backend is implemented; university deployment and wider rollout remain separate milestones.</p>
          </div>
        </div>
      </section>

      <section className="section-space panel-section" id="experience" aria-labelledby="engineering-experience-title">
        <div className="shell">
          <div className="section-title-meta"><span>03 / SELECTED EXPERIENCE</span><span>REAL WORK, REAL PROBLEMS</span></div>
          <h2 className="engineering-section-heading" id="engineering-experience-title">Work with <em>real context.</em></h2>
          <div className="career-timeline">
            <div className="career-entry"><div className="career-date">2026</div><div><span className="eyebrow">TANDEM-IT / HU UTRECHT</span><h3>AI Infrastructure Cluster</h3><p>Backend work on an internal platform for running and training AI models across HU Utrecht.</p></div></div>
            <div className="career-entry"><div className="career-date">2025 - 2026</div><div><span className="eyebrow">BACKEND / PRODUCT</span><h3>Groupvibe</h3><p>Board member and backend developer at a social platform with more than 50,000 users. I contributed to software and product decisions alongside the team.</p></div></div>
            <div className="career-entry"><div className="career-date">2026 / HACKATHON</div><div><span className="eyebrow">DIGITAL PRODUCT PASSPORT</span><h3>Third place out of nine teams</h3><p>Contributed backend APIs and data integration to a construction supply-chain prototype using verifiable credentials and signed CO₂ data.</p></div></div>
          </div>
          <p className="engineering-earlier">Earlier work includes founding WebSneller and building DesignAudit, a website analysis tool combining performance, accessibility and AI-assisted recommendations.</p>
        </div>
      </section>

      <section className="section-space engineering-skills">
        <div className="shell two-column-section">
          <div><span className="eyebrow">04 / TOOLKIT &amp; DIRECTION</span><h2>Practical tools.<br /><em>Deeper questions.</em></h2></div>
          <div className="prose">
            <div className="engineering-skill-group"><h3>Engineering</h3><p>Backend development with Go, APIs, Kubernetes and related tooling. Earlier projects involved TypeScript, Node.js, SQL and Python.</p></div>
            <div className="engineering-skill-group"><h3>Where I want to go</h3><p>Deeper into model integration, retrieval, evaluation and the engineering behind reliable AI applications.</p></div>
          </div>
        </div>
      </section>
      <section className="next-page"><div className="shell"><span>OUTSIDE CODE</span><Link href="/where-the-light-falls">Where the Light Falls</Link></div></section>
    </div>
  );
}
