import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import "./case-study.css";

const title = "AI Cluster: engineering a streaming LLM backend";
const description = "How I built Go chat services for HU Utrecht's AI Infrastructure Cluster, with Ollama integration, streaming responses, cancellation and context budgeting.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/engineering/ai-cluster" },
  openGraph: {
    type: "article",
    title,
    description,
    url: "/engineering/ai-cluster",
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function AIClusterCaseStudy() {
  return (
    <article className="engineering-page cluster-study">
      <header className="engineering-hero">
        <div className="shell cluster-hero">
          <Link className="cluster-back" href="/engineering">All engineering work</Link>
          <p className="cluster-kicker">AI Infrastructure Cluster · Tandem-IT / HU Utrecht</p>
          <h1>Engineering the backend<br /><em>behind an AI conversation.</em></h1>
          <p className="cluster-lead">I built Go chat services that connect a browser to Ollama, stream model responses and keep conversation state consistent when requests complete, fail or get cancelled.</p>
          <dl className="cluster-facts">
            <div><dt>My role</dt><dd>Backend development through Tandem-IT</dd></div>
            <div><dt>Core stack</dt><dd>Go, Ollama, HTTP, SSE, Kubernetes</dd></div>
            <div><dt>Project stage</dt><dd>Implemented chat backend · ongoing team platform</dd></div>
          </dl>
        </div>
      </header>

      <nav className="shell cluster-nav" aria-label="Case study sections">
        <a href="#challenge">The challenge</a>
        <a href="#contribution">My contribution</a>
        <a href="#architecture">Architecture</a>
        <a href="#decisions">Engineering decisions</a>
        <a href="#status">Current state</a>
      </nav>

      <section className="shell cluster-section" id="challenge" aria-labelledby="challenge-title">
        <div className="cluster-section-heading"><p className="cluster-kicker">The challenge</p><h2 id="challenge-title">Shared AI infrastructure.<br /><em>Predictable application behavior.</em></h2></div>
        <div className="cluster-prose">
          <p>HU Utrecht&apos;s AI Infrastructure Cluster is a team project intended to give students, lecturers and research groups access to shared infrastructure for running and training AI models. My work focuses on the application backend for language-model chat.</p>
          <p>A model endpoint answers one request. A chat application has to manage the whole conversation. It needs to preserve partial answers, stop work when the user leaves, and decide what to do when the model&apos;s context window or available capacity is exhausted.</p>
          <p>I worked on making those conditions explicit in the API, so the frontend can respond to a defined state instead of guessing what happened.</p>
        </div>
      </section>

      <section className="cluster-panel" id="contribution" aria-labelledby="contribution-title">
        <div className="shell">
          <p className="cluster-kicker">My contribution</p>
          <h2 id="contribution-title">The application logic<br /><em>around model inference.</em></h2>
          <div className="cluster-contributions">
            <div><h3>Streaming model integration</h3><p>I implemented the SSE chat endpoint and Ollama stream handling, including cancellation, startup timeouts and stalled-stream handling.</p></div>
            <div><h3>Conversation lifecycle</h3><p>I built in-memory conversation storage, history and cancellation APIs, with explicit generation states and stable pagination.</p></div>
            <div><h3>Resource controls</h3><p>I added context budgeting and limits on concurrent model requests, with clear API responses when a request cannot be accepted.</p></div>
          </div>
          <p className="cluster-attribution">The wider cluster, frontend and infrastructure are team work. This case study describes my backend contributions within that platform.</p>
        </div>
      </section>

      <section className="shell cluster-section cluster-architecture" id="architecture" aria-labelledby="architecture-title">
        <div className="cluster-section-heading"><p className="cluster-kicker">Architecture</p><h2 id="architecture-title">One request.<br /><em>A defined lifecycle.</em></h2></div>
        <div>
          <figure className="cluster-flow">
            <ol aria-label="Chat request flow">
              <li><span>Browser</span><strong>Send a message</strong><p>An HTTP request starts a generation. Server-Sent Events deliver the answer as it arrives.</p></li>
              <li><span>Go backend</span><strong>Validate and coordinate</strong><p>Check capacity, create conversation state and select the model context.</p></li>
              <li><span>Ollama</span><strong>Generate a response</strong><p>The adapter reads Ollama&apos;s NDJSON stream. The backend stores each text delta before sending it to the browser.</p></li>
            </ol>
            <figcaption>Chat uses HTTP and SSE. The platform&apos;s Kubernetes log and terminal tools use separate WebSocket routes.</figcaption>
          </figure>
          <div className="cluster-prose"><p>The API starts a successful stream with <code>start</code>, sends text in <code>delta</code> events, and finishes with <code>done</code> or <code>error</code>. Conversation and generation IDs let the frontend fetch history and cancel a specific response.</p></div>
        </div>
      </section>

      <section className="cluster-panel" id="decisions" aria-labelledby="decisions-title">
        <div className="shell">
          <p className="cluster-kicker">Engineering decisions</p>
          <h2 id="decisions-title">Designing for the cases<br /><em>after the happy path.</em></h2>
          <div className="cluster-decisions">
            <section><h3>Cancellation reaches the model</h3><p>Closing the browser stream cancels the upstream model request. The cancellation endpoint does the same for an explicit stop action. Already received text remains visible with its final status, and repeated cancellation requests return the existing state.</p><p className="cluster-decision-reason">This avoids continuing a model request after the user has stopped waiting for it.</p></section>
            <section><h3>Startup and inactivity need different timeouts</h3><p>A model can take time to initialise before it sends its first response. I bounded that header wait separately from stream inactivity, rather than putting the entire generation behind one fixed timeout.</p><p className="cluster-decision-reason">A response can continue while it is making progress; a stalled connection still has a deadline.</p></section>
            <section><h3>Conversation history and model context are different</h3><p>The transcript keeps the conversation. Each model request receives the system prompt, the current message and the newest complete turns that fit the input budget, with space reserved for the answer.</p><p className="cluster-decision-reason">The budget uses a conservative byte-based estimate, not an exact tokenizer. It controls context growth without deleting older messages from the transcript.</p></section>
            <section><h3>Capacity limits belong before generation starts</h3><p>A configurable limit bounds concurrent model requests per backend process. When capacity is full, the API returns HTTP 429 before creating a conversation or generation. A conversation also allows only one active generation.</p><p className="cluster-decision-reason">The frontend gets a retryable response, and rejected requests leave no empty conversation records behind.</p></section>
            <section><h3>Pagination should survive a follow-up message</h3><p>Conversation pages use a cursor ordered by creation time and ID. Adding a message does not move an existing conversation across page boundaries.</p><p className="cluster-decision-reason">The ordering is stable during continued conversations. It remains a live listing, so it does not promise a frozen snapshot.</p></section>
          </div>
        </div>
      </section>

      <section className="shell cluster-section" aria-labelledby="verification-title">
        <div className="cluster-section-heading"><p className="cluster-kicker">Verification</p><h2 id="verification-title">Behavior that can<br /><em>be checked.</em></h2></div>
        <div className="cluster-prose">
          <p>The backend includes automated tests for HTTP contracts, stream event ordering, cancellation, conversation state, context selection and capacity rejection. Local HTTP test servers exercise model responses and failure conditions without depending on a live model.</p>
          <p>That makes the important questions concrete: does a cancelled request stop upstream work? Does partial text remain available? Does an oversized prompt fail before changing conversation state?</p>
          <p>Those checks establish application behavior. A university deployment still needs verification with the actual model, GPU capacity and cluster configuration.</p>
        </div>
      </section>

      <section className="cluster-panel" id="status" aria-labelledby="status-title">
        <div className="shell">
          <p className="cluster-kicker">Current state · December 2026</p>
          <h2 id="status-title">A concrete backend.<br /><em>A clear next step.</em></h2>
          <div className="cluster-status">
            <section><h3>Implemented</h3><p>Ollama streaming integration, conversation APIs, cancellation, context budgeting and model request limits. The team repository also includes a package-based backend structure and Docker Compose development setup.</p></section>
            <section><h3>Prepared for deployment</h3><p>A development branch adds Kubernetes deployment configuration, shared-token access and shutdown handling. These changes do not establish that the service is running on the university cluster.</p></section>
            <section><h3>Before wider rollout</h3><p>Conversations currently live in one process and disappear on restart. Durable storage, per-user access and validation on the target cluster are the next requirements for wider use. A shared token does not isolate users&apos; conversations.</p></section>
          </div>
          <p className="cluster-attribution">This case study covers implemented application engineering. Model training support is part of the wider platform&apos;s purpose; this work does not claim a completed training pipeline.</p>
        </div>
      </section>

      <footer className="shell cluster-closing">
        <p className="cluster-kicker">AI engineering &amp; backend development</p>
        <h2>Interested in the decisions<br /><em>behind the implementation?</em></h2>
        <p>I&apos;m happy to discuss the API design, failure handling and tradeoffs behind this work.</p>
        <div className="engineering-hero-actions"><a className="reference-primary" href={`mailto:${site.email}`}>DISCUSS THE PROJECT</a><Link className="cluster-back" href="/engineering">More engineering experience</Link></div>
      </footer>
    </article>
  );
}
