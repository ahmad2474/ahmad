import { IdentityField } from "@/components/identity-field";
import { AgenticScene } from "@/components/agentic-scene";
import { AgenticChapter } from "@/components/agentic-chapter";
import { AssistantSection } from "@/components/assistant-section";
import { InfrastructureSection } from "@/components/infrastructure-section";
import { ProjectsSection } from "@/components/projects-section";
import { LabHoundsSection } from "@/components/labhounds-section";
import { ContactSection } from "@/components/contact-section";
import { CopyrightYear } from "@/components/copyright-year";
import { MobileNavigation } from "@/components/mobile-navigation";
import { PageControls } from "@/components/page-controls";
import { PROFILE_SCHEMA, WEBSITE_SCHEMA, jsonLd } from "@/lib/site-seo";
import { LABHOUNDS } from "@/lib/labhounds";
import { JOURNAL_ARTICLES } from "@/lib/journal";
import Link from "next/link";

function Arrow() {
  return <span className="arrow" aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <><script id="ahmad-website" type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(WEBSITE_SCHEMA) }} /><script id="ahmad-profile" type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(PROFILE_SCHEMA) }} /><AgenticScene /><PageControls /><div className="portfolio" id="identity">
      <header className="site-header">
        <a className="wordmark" href="#identity" aria-label="Ahmad Hassan, home">AHMAD HASSAN</a>
        <nav className="desktop-navigation" aria-label="Main navigation">
          <a className="nav-link" href="#ahmad-ai">Ahmad.AI</a>
          <Link className="nav-link" href="/projects">Work</Link>
          {JOURNAL_ARTICLES.length > 0 && <Link className="nav-link" href="/blog">Journal</Link>}
          <a className="nav-link" href="#contact">Contact</a>
        </nav>
        <MobileNavigation />
        <a className="header-link" href="https://github.com/ahmad2474">GitHub <Arrow /></a>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="environment" aria-hidden="true">
            <div className="environment-light" />
            <div className="environment-grid" />
            <div className="environment-horizon" />
            <div className="environment-floor" />
          </div>
          <div className="scene-index eyebrow" aria-hidden="true"><span className="index-rule" /><span>01 / THE ENGINEER</span></div>
          <div className="hero-copy">
            <p className="identity-kicker eyebrow">INTELLIGENCE MEETS INFRASTRUCTURE</p>
            <h1 id="hero-title"><span>AHMAD</span><span>HASSAN<span className="name-period">.</span></span></h1>
            <p className="role"><span className="hero-founder">FOUNDER, <a href={LABHOUNDS.url}><span>LABHOUNDS</span> <Arrow /></a></span> <span>AI ENGINEER</span> <span>DEVOPS ENGINEER</span></p>
            <p className="hero-headline">I build agents that act.<br />Infrastructure that scales.</p>
            <p className="hero-location">Based in Lahore, Pakistan.</p>
          </div>
          <IdentityField />
          <div className="hero-actions">
            <a className="button-primary" href="https://wa.me/923026849341" target="_blank" rel="noopener noreferrer">Chat on WhatsApp <Arrow /><span className="sr-only"> (opens in a new tab)</span></a>
            <a className="button-secondary" href="mailto:ahmad_warraich@outlook.com">Get in touch <Arrow /></a>
          </div>
          <aside className="engineering-notes" aria-labelledby="notes-title">
            <p className="eyebrow notes-intro">HUMAN AT THE CORE.<br />SYSTEMS AROUND IT.</p>
            <h2 id="notes-title">Intelligence,<br /><span>engineered.</span></h2>
            <dl className="disciplines">
              <div><dt><span aria-hidden="true">01</span> AGENTIC AI</dt><dd>Reason. Verify. Act.</dd></div>
              <div><dt><span aria-hidden="true">02</span> CONTEXT & RAG</dt><dd>Grounded in evidence.</dd></div>
              <div><dt><span aria-hidden="true">03</span> INFRASTRUCTURE</dt><dd>Built to operate.</dd></div>
            </dl>
          </aside>
          <div className="hero-closing"><p className="scroll-cue"><span aria-hidden="true">↓</span> SCROLL TO EXPLORE</p></div>
        </section>
        <AssistantSection />
        <InfrastructureSection />
        <AgenticChapter />
        <ProjectsSection />
        <noscript><div className="no-script-projects"><p>Also explore <a href="https://github.com/ahmad2474/insightloop">InsightLoop</a>, a custom agent for guarded BigQuery investigation. <a href="https://github.com/ahmad2474/cloudops-rag">CloudOps Knowledge Assistant</a> is in development; its repository includes hybrid retrieval, search-time permissions and grounded-answer checks. The <Link href="/projects/n8n-lead-routing">n8n lead workflow</Link> checks website form leads, saves them in HubSpot and alerts Slack.</p></div></noscript>
        <LabHoundsSection />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <div className="footer-identity"><p>Ahmad Hassan</p><p className="footer-copyright">© <CopyrightYear initialYear={new Date().getFullYear()} /> All rights reserved.</p></div>
        <span className="footer-center" aria-hidden="true">IDENTITY <span>|</span> INTELLIGENCE <span>|</span> INFRASTRUCTURE</span>
        <a href="mailto:ahmad_warraich@outlook.com">Let’s build something intelligent. <Arrow /></a>
      </footer>
    </div></>
  );
}
