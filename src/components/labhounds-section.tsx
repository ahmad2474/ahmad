import Image from "next/image";
import { LABHOUNDS, LAB_TESTS } from "@/lib/labhounds";

const Arrow = () => <span aria-hidden="true">↗</span>;

export function LabHoundsSection() {
  return (
    <section id="labhounds" className="narrative-section labhounds-section" aria-labelledby="labhounds-title" tabIndex={-1}>
      <div className="section-grid labhounds-grid">
        <div className="section-copy">
          <p className="eyebrow section-index"><span />06 / FOUNDER, LABHOUNDS</p>
          <h2 id="labhounds-title" className="section-title">I test AI tools. <span>Then publish the proof.</span></h2>
          <p className="section-intro">LabHounds is my testing lab for AI tools and automation. I run every test and publish what it cost and what broke.</p>
          <div className="labhounds-actions">
            <a className="button-primary" href={LABHOUNDS.url}>Visit LabHounds <Arrow /></a>
            <a className="button-secondary" href={LABHOUNDS.tools}>10 free tools <Arrow /></a>
            <a className="button-secondary" href={LABHOUNDS.templates}>n8n templates <Arrow /></a>
          </div>
        </div>
        <div className="lab-record">
          <div className="lab-record-top">
            <Image className="lab-wordmark" src="/brand/labhounds-wordmark-white.svg" alt="LabHounds" width={4251} height={628} unoptimized />
            <span className="eyebrow">FROM THE LAB</span>
          </div>
          <ol className="lab-tests">
            {LAB_TESTS.map((test, index) => (
              <li key={test.href}><a href={test.href}>
                <span className="lab-test-index" aria-hidden="true">0{index + 1}</span>
                <span className="lab-test-copy"><strong>{test.title}</strong><span>{test.result}</span><small>Tested {test.tested}</small></span>
                <span className="lab-test-arrow" aria-hidden="true">↗</span>
              </a></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
