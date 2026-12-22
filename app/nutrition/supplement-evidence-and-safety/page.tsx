import type { Metadata } from "next";
import Link from "next/link";
import { Citation } from "../../components/citation";
import { GuideBreadcrumbs } from "../../components/guide-breadcrumbs";
import { GuideContents } from "../../components/guide-contents";
import { LastUpdated } from "../../components/last-updated";
import { RelatedGuides } from "../../components/related-guides";
import { JsonLd } from "../../components/json-ld";
import {
  SUPPLEMENT_EVIDENCE_GUIDE,
} from "../../lib/publications";
import {
  buildArticleJsonLd,
  buildGuideBreadcrumbJsonLd,
  buildGuideMetadata,
} from "../../lib/seo";

const guide = SUPPLEMENT_EVIDENCE_GUIDE;
const { title } = guide;

export const metadata: Metadata = buildGuideMetadata(guide);

const articleJsonLd = buildArticleJsonLd(guide);

const breadcrumbJsonLd = buildGuideBreadcrumbJsonLd(guide);

export default function SupplementEvidenceAndSafetyGuide() {
  return (
    <main id="main-content">
      <article className="guide-article">
        <header className="guide-intro">
          <GuideBreadcrumbs guide={guide} />
          <p className="eyebrow">Nutrition guide</p>
          <h1>{title}</h1>
          <p className="guide-dek">
            In the United States, FDA does not approve dietary supplements for
            safety or effectiveness before they are sold.
            <Citation source={1} /> That leaves the label, the marketing claim,
            the research, the product&apos;s identity, and your own safety to
            check separately. This guide takes them one at a time, so one
            reassuring detail does not stand in for the rest.
          </p>
          <div className="guide-meta" role="group" aria-label="Article details">
            <p>Prepared by <strong>Joy Health</strong></p>
            <LastUpdated page={guide} />
          </div>
        </header>

        <GuideContents />

        <section className="guide-section" aria-labelledby="meaning-title">
          <h2 id="meaning-title">Are dietary supplements FDA approved before they are sold?</h2>
          <div className="guide-copy">
            <p>
              FDA does not approve dietary supplements for safety,
              effectiveness, or labeling before they are sold. Companies are
              responsible for meeting the requirements that apply to them, and
              FDA&apos;s enforcement comes mainly after a product is on the
              market.
              <Citation source={1} /> That does not prove a specific product is
              unsafe. It does mean you can&apos;t assume anyone approved it
              first.
            </p>
            <p>
              So there are five separate questions to ask. What does the label
              declare? What is the product&apos;s regulatory status? What
              evidence supports the exact claim? What is known about its
              identity and quality? What safety issues matter for the person
              taking it?
            </p>
            <aside className="key-point" aria-label="Key point">
              <strong>One check cannot answer all five questions.</strong> A
              complete label is not proof of benefit, and a quality seal is not
              proof that a supplement is safe or effective.
            </aside>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="evidence-title">
          <h2 id="evidence-title">What a Supplement Facts label, a quality seal, and a study can each tell you</h2>
          <div className="guide-copy">
            <p>
              Each source here has its own job. FDA covers regulation, labeling,
              and enforcement notices. NIH&apos;s Office of Dietary Supplements
              covers labels and quality. The Federal Trade Commission (FTC)
              covers the evidence expected behind advertising claims. None of
              them evaluates every supplement or replaces a safety check for one
              person.
            </p>
            <dl className="label-terms">
              <div>
                <dt>Supplement Facts</dt>
                <dd>
                  The label gives the serving size, the declared dietary
                  ingredients, and their amounts, with other ingredients listed
                  separately. It tells you what the company declares, not
                  whether the product will do what it claims.
                  <Citation source={1} /><Citation source={2} />
                </dd>
              </div>
              <div>
                <dt>Advertising evidence</dt>
                <dd>
                  FTC guidance says objective health and safety claims need
                  competent and reliable scientific evidence. The exact wording
                  matters. Evidence for one ingredient, dose, group of people,
                  or outcome may not support a broader claim.
                  <Citation source={3} />
                </dd>
              </div>
              <div>
                <dt>Identity and quality</dt>
                <dd>
                  An independent quality seal may cover manufacturing,
                  ingredient identity, label accuracy, or contaminants,
                  depending on the program. NIH cautions that a seal does not
                  guarantee a product is safe or effective.
                  <Citation source={2} />
                </dd>
              </div>
              <div>
                <dt>Safety context</dt>
                <dd>
                  Supplements can interact with medicines or with other
                  supplements, and they can matter around surgery or with a
                  health condition. The answer depends on the actual product and
                  the person taking it, not just the type of supplement.
                  <Citation source={2} />
                </dd>
              </div>
              <div>
                <dt>Enforcement notices</dt>
                <dd>
                  FDA&apos;s health-fraud database lists some products cited in
                  agency actions, but FDA says it represents only a small
                  fraction of potentially hazardous products. Absence from the
                  database is not evidence of safety.
                  <Citation source={4} />
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="use-title">
          <h2 id="use-title">How to check a supplement&apos;s evidence and safety in six steps</h2>
          <div className="guide-copy">
            <ol className="reading-steps">
              <li>
                <h3>Write down the exact product and label.</h3>
                <p>
                  Note the dietary ingredients, their form, the amount per
                  serving, the serving size, the other ingredients, the
                  warnings, and the company. Don&apos;t reduce a product with
                  many ingredients to the biggest word on the front.
                  <Citation source={1} /><Citation source={2} />
                </p>
              </li>
              <li>
                <h3>Write down the exact claim.</h3>
                <p>
                  Separate what the product actually claims from the benefit you
                  hope for. A vague word such as “support” does not, by itself,
                  name an outcome anyone could measure.
                  <Citation source={3} />
                </p>
              </li>
              <li>
                <h3>Match the evidence to the claim.</h3>
                <p>
                  Check that the research covers the relevant ingredient or
                  product, form, dose, group of people, outcome, comparison, and
                  length of time. An association, a lab result, or a study of a
                  different formula is not proof of this product&apos;s claim.
                  <Citation source={3} />
                </p>
              </li>
              <li>
                <h3>Keep quality separate from efficacy.</h3>
                <p>
                  Read what a certification program actually tests. Confirming a
                  product&apos;s identity or manufacturing quality does not show
                  that taking it improves a health outcome.
                  <Citation source={2} />
                </p>
              </li>
              <li>
                <h3>Ask a pharmacist about safety.</h3>
                <p>
                  Go over your medicines, other supplements, any surgery,
                  pregnancy, breastfeeding, allergies, and health conditions
                  with a pharmacist or other qualified professional who can
                  review the exact product.
                  <Citation source={2} />
                </p>
              </li>
              <li>
                <h3>Look for warnings, but don&apos;t take silence as approval.</h3>
                <p>
                  Search FDA&apos;s warnings, recalls, and health-fraud notices.
                  An empty search does not mean the product was approved or
                  found safe.
                  <Citation source={4} />
                </p>
              </li>
            </ol>
            <div className="worked-example">
              <p className="eyebrow">A narrow example</p>
              <p>
                A bottle can carry a Supplement Facts panel, a “supports” claim,
                and a quality seal. Those tell you about the label, the
                advertising, and one quality program. They still do not show
                that the product delivers the benefit, or that it is safe for
                someone taking medicines. Each question needs its own evidence.
                <Citation source={2} /><Citation source={3} />
              </p>
            </div>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="limits-title">
          <h2 id="limits-title">What this supplement checklist does not do</h2>
          <div className="guide-copy">
            <ul className="limit-list">
              <li>This guide does not recommend products, brands, ingredients, doses, or retailers.</li>
              <li>
                It does not diagnose a deficiency or evaluate treatment for a
                symptom or condition.
              </li>
              <li>
                A label that looks right does not prove that it is accurate, or
                that the product works or is safe.
              </li>
              <li>
                A quality seal answers only the questions its program sets out
                to test.
              </li>
              <li>
                Not appearing in an FDA warning database does not mean a product
                has been reviewed or cleared.
              </li>
              <li>
                General interaction warnings can&apos;t replace a review of one
                person&apos;s medicines, conditions, and intended use.
              </li>
            </ul>
            <p>
              Talk with a doctor or pharmacist about any decision that involves
              medicines, surgery, pregnancy or breastfeeding, symptoms, or a
              diagnosed condition. If you suspect a bad reaction to a
              supplement, seek medical care.
            </p>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="sources-title">
          <h2 id="sources-title">Sources we read</h2>
          <div className="guide-copy">
            <p>
              These sources cover U.S. regulation, labeling, advertising, quality, and enforcement. They
              do not show that a particular supplement works, or that it is safe
              for a particular person.
            </p>
            <ol className="source-list">
              <li id="source-1">
                <a href="https://www.fda.gov/consumers/consumer-updates/fda-101-dietary-supplements">FDA 101: Dietary Supplements</a>
                <p>U.S. Food and Drug Administration. Used for premarket status, company responsibility, postmarket oversight, and Supplement Facts basics. Limitation: consumer regulatory guidance, not a product evaluation.</p>
              </li>
              <li id="source-2">
                <a href="https://ods.od.nih.gov/HealthInformation/ODS_Frequently_Asked_Questions/">Frequently Asked Questions: Dietary Supplements</a>
                <p>NIH Office of Dietary Supplements. Used for label content, interactions, and limits of quality seals. Limitation: general education and no certification-program endorsement.</p>
              </li>
              <li id="source-3">
                <a href="https://www.ftc.gov/business-guidance/resources/health-products-compliance-guidance">Health Products Compliance Guidance</a>
                <p>Federal Trade Commission, 2022. Used for advertising substantiation and evidence-matching principles. Limitation: FTC staff business guidance; it is not a clinical review and does not have the force of law.</p>
              </li>
              <li id="source-4">
                <a href="https://www.fda.gov/consumers/health-fraud-scams/health-fraud-product-database">Health Fraud Product Database</a>
                <p>U.S. Food and Drug Administration. Used for the limits of enforcement-database searches. Limitation: FDA states that the database contains only a small fraction of potentially hazardous products.</p>
              </li>
            </ol>
          </div>
        </section>

        <RelatedGuides guide={guide} />

        <section className="guide-provenance" aria-labelledby="about-title">
          <div><p className="eyebrow">About this guide</p><h2 id="about-title">Prepared by Joy Health</h2></div>
          <div><p>
            Joy Health is an educational publisher, not a medical practice. The
            five questions are our own interpretation, built from the sources
            above. No external clinical reviewer participated.
          </p><Link href="/standards">Read our editorial standards</Link></div>
        </section>
        <aside className="medical-note" aria-label="Medical information notice"><strong>Medical information notice:</strong> Joy Health offers general education, not medical advice, diagnosis, or treatment. Seek qualified care for personal medical questions and urgent help for emergencies.</aside>
      </article>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
    </main>
  );
}
