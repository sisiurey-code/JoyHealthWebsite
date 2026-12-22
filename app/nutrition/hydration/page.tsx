import type { Metadata } from "next";
import Link from "next/link";
import { Citation } from "../../components/citation";
import { GuideBreadcrumbs } from "../../components/guide-breadcrumbs";
import { GuideContents } from "../../components/guide-contents";
import { LastUpdated } from "../../components/last-updated";
import { RelatedGuides } from "../../components/related-guides";
import { JsonLd } from "../../components/json-ld";
import {
  HYDRATION_GUIDE,
} from "../../lib/publications";
import {
  buildArticleJsonLd,
  buildGuideBreadcrumbJsonLd,
  buildGuideMetadata,
} from "../../lib/seo";

const guide = HYDRATION_GUIDE;
const { title } = guide;

export const metadata: Metadata = buildGuideMetadata(guide);

const articleJsonLd = buildArticleJsonLd(guide);

const breadcrumbJsonLd = buildGuideBreadcrumbJsonLd(guide);

export default function HydrationGuide() {
  return (
    <main id="main-content">
      <article className="guide-article">
        <header className="guide-intro">
          <GuideBreadcrumbs guide={guide} />
          <p className="eyebrow">Nutrition guide</p>
          <h1>{title}</h1>
          <p className="guide-dek">
            The adult reference values are 3.7 liters of total water per day for
            men and 2.7 liters for women, and total water counts other beverages
            and food, not just plain water.
            <Citation source={1} /> This guide explains what those numbers
            include and why they are not an exact requirement for any one person
            or day.
          </p>
          <div className="guide-meta" role="group" aria-label="Article details"><p>Prepared by <strong>Joy Health</strong></p><LastUpdated page={guide} /></div>
        </header>

        <GuideContents />

        <section className="guide-section" aria-labelledby="meaning-title">
          <h2 id="meaning-title">How much water should you drink? First define total water</h2>
          <div className="guide-copy">
            <p>
              The National Academies uses <em>total water</em> to mean drinking
              water, the water in other beverages, and the moisture in foods.
              <Citation source={1} /> Counting bottles of water captures only
              part of that.
            </p>
            <p>
              The adult numbers are Adequate Intakes, or AIs. They were set from
              the median intakes observed in the United States, because there
              was not enough evidence to set an average requirement and a
              Recommended Dietary Allowance. The report also says a wide range
              of intakes can be compatible with normal hydration.
              <Citation source={1} />
            </p>
            <aside className="key-point" aria-label="Key point"><strong>Ask what the number counts.</strong> Total water, beverage water, and plain drinking water are not interchangeable terms.</aside>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="evidence-title">
          <h2 id="evidence-title">How much water per day do the reference values say?</h2>
          <div className="guide-copy">
            <p>
              These values describe total water for apparently healthy people in
              the United States and Canada. They make more sense once you know
              how they were worked out and what they leave out.
            </p>
            <dl className="label-terms">
              <div>
                <dt>Total-water AI</dt>
                <dd>
                  The adult AI is 3.7 liters per day for men and 2.7 liters per
                  day for women. Those totals include beverages and food. They
                  come from median intakes, not from a measured requirement for
                  each person.
                  <Citation source={1} />
                </dd>
              </div>
              <div>
                <dt>Beverage estimate</dt>
                <dd>
                  Among adults ages 19 to 30 in the source data, beverages
                  supplied about 3.0 liters for men and 2.2 liters for women,
                  roughly 81% of total water. That is part of the total, not an
                  extra amount to add.
                  <Citation source={1} />
                </dd>
              </div>
              <div>
                <dt>Food contribution</dt>
                <dd>
                  Food supplied about 19% of total water in the report&apos;s
                  source data. The
                  share varies with what you eat, so read it as background, not
                  a rule for every meal or day.
                  <Citation source={1} />
                </dd>
              </div>
              <div>
                <dt>Variation</dt>
                <dd>
                  The National Academies notes that needs vary from day to day
                  with activity and climate. CDC says recommendations also vary
                  with age, sex, pregnancy, and breastfeeding.
                  <Citation source={1} /><Citation source={2} />
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="use-title">
          <h2 id="use-title">How to use the daily water reference values</h2>
          <div className="guide-copy">
            <ol className="reading-steps">
              <li>
                <h3>Know what kind of number it is.</h3>
                <p>
                  Read 3.7 and 2.7 liters as total-water figures for groups of
                  adults, not exact requirements or plain-water prescriptions.
                  <Citation source={1} />
                </p>
              </li>
              <li>
                <h3>Count every source.</h3>
                <p>
                  Plain water, other beverages, and the moisture in food all
                  count toward total water. The beverage estimate is already
                  inside that total, so don&apos;t add it on top.
                  <Citation source={1} />
                </p>
              </li>
              <li>
                <h3>Notice the context.</h3>
                <p>
                  Activity, climate, age, sex, and life stage all affect how
                  well a population figure fits your situation.
                  <Citation source={1} /><Citation source={2} />
                </p>
              </li>
              <li>
                <h3>Stop where the guide stops.</h3>
                <p>
                  Heat, prolonged exercise, vomiting or diarrhea, pregnancy,
                  breastfeeding, older age, and conditions that restrict fluid
                  all need more context than a formula can give, so this guide
                  doesn&apos;t offer one.
                </p>
              </li>
            </ol>
            <div className="worked-example">
              <p className="eyebrow">A reference, not a jug size</p>
              <p>
                An AI of 2.7 liters does not mean drinking 2.7 liters of plain
                water on top of your coffee, tea, milk, soup, and fruit.
                Everything that contains water counts toward the total, and how
                much comes from each source varies.
                <Citation source={1} />
              </p>
            </div>
            <p>
              Comparing plain water with a sports drink or powder? Our guide to{" "}
              <Link href="/nutrition/electrolyte-drinks">electrolytes versus water</Link>{" "}
              takes hydration, exercise losses, fuel, and added ingredients one
              at a time.
            </p>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="limits-title">
          <h2 id="limits-title">When the daily water numbers do not apply</h2>
          <div className="guide-copy">
            <ul className="limit-list">
              <li>
                The AIs come from older, self-reported intake data. They are not
                measured requirements for individuals.
              </li>
              <li>
                The categories of men and women come from the source report.
                They do not capture every body size, physiology, or
                circumstance.
              </li>
              <li>
                This guide does not diagnose dehydration from urine color,
                thirst, headache, or any other single sign.
              </li>
              <li>
                It does not give instructions for exercise, heat, illness,
                pregnancy, breastfeeding, or fluid restriction.
              </li>
            </ul>
            <p>
              Talk with a doctor about symptoms that persist, an illness,
              questions about medicines, or a condition that changes your fluid
              or electrolyte needs. Get urgent help in an emergency.
            </p>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="sources-title">
          <h2 id="sources-title">Sources we read</h2>
          <div className="guide-copy">
            <p>
              The National Academies
              supplies the reference values and explains how they were derived, and CDC
              adds what makes recommendations vary. Neither one assesses an
              individual.
            </p>
            <ol className="source-list">
              <li id="source-1"><a href="https://www.nationalacademies.org/read/10925/chapter/6">Dietary Reference Intakes for Water, Potassium, Sodium, Chloride, and Sulfate, Chapter 4: Water</a><p>Institute of Medicine, 2005. Used for total-water definitions, AIs, source proportions, variability, and limitations. The values were based on older self-reported median intakes, and the report states that industry contributors helped fund the broader DRI project while conclusions remained those of the authoring panel.</p></li>
              <li id="source-2"><a href="https://www.cdc.gov/healthy-weight-growth/water-healthy-drinks/index.html">About Water and Healthier Drinks</a><p>Centers for Disease Control and Prevention. Used only for current factors that vary daily recommendations. Limitation: general consumer guidance, not a clinical formula.</p></li>
            </ol>
          </div>
        </section>

        <RelatedGuides guide={guide} />

        <section className="guide-provenance" aria-labelledby="about-title"><div><p className="eyebrow">About this guide</p><h2 id="about-title">Prepared by Joy Health</h2></div><div><p>
          Joy Health is an educational publisher, not a medical practice. The
          reading steps are our own interpretation, built from the sources
          above. No external clinical reviewer participated.
        </p><Link href="/standards">Read our editorial standards</Link></div></section>
        <aside className="medical-note" aria-label="Medical information notice"><strong>Medical information notice:</strong> Joy Health offers general education, not medical advice, diagnosis, or treatment. Seek qualified care for personal medical questions and urgent help for emergencies.</aside>
      </article>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
    </main>
  );
}
