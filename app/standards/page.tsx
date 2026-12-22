import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { PUBLICATIONS } from "../lib/publications";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata(PUBLICATIONS.standards);

const standards = [
  {
    title: "How we weigh evidence",
    copy: "We prefer primary research, systematic reviews, and guidance from accountable public-health institutions. We describe limitations, conflicts, and uncertainty instead of flattening them into a verdict.",
  },
  {
    title: "How we cite sources",
    copy: "Health guides list their sources and separate what a source says from our interpretation. Each guide and product page shows when it was last updated. That date moves when the facts or sources change, not when we reword a sentence.",
  },
  {
    title: "Who writes and reviews",
    copy: "Joy Health is an educational publisher, not a medical practice. We do not claim clinical authority, and we name qualified reviewers and their credentials only when they actually took part.",
  },
  {
    title: "How we recommend products",
    copy: "We compare products using stated criteria, practical tradeoffs, and the available evidence.",
  },
  {
    title: "How we correct errors",
    copy: "We correct substantive errors promptly. When a correction changes the meaning of a guide, we say what changed instead of quietly rewriting the record.",
  },
];

/** Stable fragment for each standard, e.g. `#how-we-correct-errors`. */
function standardId(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function StandardsPage() {
  return (
    <div className="page-shell policy-shell">
      <SiteHeader active="standards" />
      <main className="site-shell" id="main-content">
        <section className="policy-intro">
          <p className="eyebrow">Editorial policy</p>
          <h1>Editorial and recommendation standards</h1>
          <p>
            These rules apply to every guide and product recommendation we
            publish.
          </p>
        </section>
        <div className="policy-grid">
          {standards.map((standard, index) => (
            <section key={standard.title} id={standardId(standard.title)}>
              <p className="standard-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div>
                <h2>{standard.title}</h2>
                <p>{standard.copy}</p>
              </div>
            </section>
          ))}
        </div>
        <div className="policy-close">
          <aside
            className="medical-note"
            aria-label="Medical information notice"
          >
            <strong>Important:</strong> Joy Health offers general education,
            not medical advice, diagnosis, or treatment. Seek qualified care
            for personal medical questions and urgent help for emergencies.
          </aside>
          <div className="policy-close-action">
            <p className="eyebrow">In practice</p>
            <h2>Every guide lists the sources it used.</h2>
            <Link className="primary-link" href="/nutrition">
              Browse nutrition guides <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
