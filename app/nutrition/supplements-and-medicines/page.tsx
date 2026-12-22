import type { Metadata } from "next";
import Link from "next/link";
import { Citation } from "../../components/citation";
import { GuideBreadcrumbs } from "../../components/guide-breadcrumbs";
import { GuideContents } from "../../components/guide-contents";
import { JsonLd } from "../../components/json-ld";
import { LastUpdated } from "../../components/last-updated";
import { RelatedGuides } from "../../components/related-guides";
import { SourceList, type Source } from "../../components/source-list";
import { SUPPLEMENTS_AND_MEDICINES_GUIDE } from "../../lib/publications";
import {
  buildArticleJsonLd,
  buildGuideBreadcrumbJsonLd,
  buildGuideMetadata,
} from "../../lib/seo";

const guide = SUPPLEMENTS_AND_MEDICINES_GUIDE;
const { title } = guide;

export const metadata: Metadata = buildGuideMetadata(guide);

const breadcrumbJsonLd = buildGuideBreadcrumbJsonLd(guide);

const drugLabel = (setId: string) =>
  `https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=${setId}`;

const sources: readonly Source[] = [
  {
    title: "Jantoven (warfarin sodium) tablets: prescribing information and medication guide",
    url: drugLabel("19a69a72-ac5d-45d5-a94d-a5aaecbe4730"),
    publisher: "Upsher-Smith Laboratories, on NIH DailyMed",
    note: "Interaction, food, and patient-advice sections read. Used for vitamin K, botanicals, and bleeding signs. The label says few well-controlled studies of botanicals with warfarin exist.",
  },
  {
    title: "Synthroid (levothyroxine sodium) tablets: prescribing information",
    url: drugLabel("1e11ad30-1041-4520-10b0-8f9d30d30fcc"),
    publisher: "AbbVie, on NIH DailyMed",
    note: "Interaction and patient-advice sections read. Used for calcium, iron, and antacid timing and for biotin and thyroid tests.",
  },
  {
    title: "St. John's Wort: Usefulness and Safety",
    url: "https://www.nccih.nih.gov/health/st-johns-wort",
    publisher: "NIH National Center for Complementary and Integrative Health, updated May 2025",
    note: "Used for the range of medicines it can weaken.",
  },
  {
    title: "Changes in Prescription and Over-the-Counter Medication and Dietary Supplement Use Among Older Adults in the United States, 2005 vs 2011",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5024734/",
    publisher: "Qato DM et al., JAMA Internal Medicine, 2016",
    note: "Abstract, interaction table, limitations, and disclosures read. Used for how many older adults use supplements and were at risk of an interaction, and for fish oil with warfarin. Limitations: the data are from 2010 to 2011, and it measured possible interactions, not harm. One author disclosed paid consulting work.",
  },
  {
    title: "Mixing Medications and Dietary Supplements Can Endanger Your Health",
    url: "https://www.fda.gov/consumers/consumer-updates/mixing-medications-and-dietary-supplements-can-endanger-your-health",
    publisher: "U.S. Food and Drug Administration, June 2, 2022",
    note: "Used for how interactions happen, combined bleeding risk, surgery, and what to bring to a visit.",
  },
  {
    title: "Ginkgo: Usefulness and Safety",
    url: "https://www.nccih.nih.gov/health/ginkgo",
    publisher: "NIH National Center for Complementary and Integrative Health, updated February 2025",
    note: "Used for bleeding risk with blood thinners.",
  },
  {
    title: "Garlic: Usefulness and Safety",
    url: "https://www.nccih.nih.gov/health/garlic",
    publisher: "NIH National Center for Complementary and Integrative Health, updated February 2025",
    note: "Used for bleeding risk with supplements, as distinct from garlic in food.",
  },
  {
    title: "Eliquis (apixaban) tablets: prescribing information and medication guide",
    url: drugLabel("e9481622-7cc6-418a-acb6-c5450daae9b0"),
    publisher: "E.R. Squibb & Sons, on NIH DailyMed",
    note: "Interaction and patient-advice sections read. Used for St. John's wort and the warning against stopping without advice.",
  },
  {
    title: "Fosamax (alendronate sodium) tablets: prescribing information",
    url: drugLabel("14e931fd-2c5f-4d90-b7db-5980706f4a56"),
    publisher: "Organon, on NIH DailyMed",
    note: "Dosing, interaction, and patient-advice sections read. Used for calcium timing, how to take the tablet, and when the label itself calls for calcium and vitamin D.",
  },
  {
    title: "Ciprofloxacin tablets: prescribing information",
    url: drugLabel("acb03e72-ce94-58c5-e053-2a95a90a683a"),
    publisher: "Method Pharmaceuticals, on NIH DailyMed",
    note: "Interaction sections read. Used for timing around minerals and multivitamins. One example of its antibiotic class; other antibiotics have their own directions.",
  },
  {
    title: "Zestril (lisinopril) tablets: prescribing information",
    url: drugLabel("838c2d78-d2d8-4981-9ec9-e50ef9e1a5d8"),
    publisher: "Upsher-Smith Laboratories, on NIH DailyMed",
    note: "Used for potassium supplements and salt substitutes.",
  },
  {
    title: "Zoloft (sertraline hydrochloride): prescribing information",
    url: drugLabel("fda754f6-d0f3-4dce-a17a-927d64f912f7"),
    publisher: "Viatris, on NIH DailyMed",
    note: "Used for St. John's wort, tryptophan, and serotonin syndrome.",
  },
  {
    title: "Coenzyme Q10",
    url: "https://www.nccih.nih.gov/health/coenzyme-q10",
    publisher: "NIH National Center for Complementary and Integrative Health, updated January 2019",
    note: "Used for possible interactions with warfarin and insulin.",
  },
];

const articleJsonLd = buildArticleJsonLd(guide, sources);

export default function SupplementsAndMedicinesGuide() {
  return (
    <main id="main-content">
      <article className="guide-article">
        <header className="guide-intro">
          <GuideBreadcrumbs guide={guide} />
          <p className="eyebrow">Nutrition guide</p>
          <h1>{title}</h1>
          <p className="guide-dek">
            Several everyday supplements do. A change in vitamin K can alter
            how warfarin works.
            <Citation source={1} /> Calcium and iron can reduce how much
            levothyroxine, a thyroid medicine, the body absorbs.
            <Citation source={2} /> St. John&apos;s wort can weaken many
            medicines, including some heart and cancer drugs.
            <Citation source={3} /> Some problems are solved by timing, and
            others mean not combining the two. A pharmacist can check a whole
            list, which this guide cannot. Do not stop a prescribed medicine
            because of something you read here.
          </p>
          <div className="guide-meta" role="group" aria-label="Article details"><p>Prepared by <strong>Joy Health</strong></p><LastUpdated page={guide} /></div>
        </header>

        <GuideContents />

        <section className="guide-section" aria-labelledby="meaning-title">
          <h2 id="meaning-title">Why does this matter more for older adults?</h2>
          <div className="guide-copy">
            <p>
              Because many take both. In a U.S. survey of
              adults aged 62 to 85 in 2010 and 2011, about 88% used at least
              one prescription medicine and 64% used a dietary supplement.
              About 15% were taking a combination that could cause a major
              interaction, counting medicines with each other as well as with
              supplements. The survey did not measure how many people were
              harmed.
              <Citation source={4} />
            </p>
            <p>
              FDA describes the basic problem: a supplement can change how a
              medicine is absorbed, broken down, or cleared, so a person ends
              up with too much or too little of it.
              <Citation source={5} /> Supplements can also add to a
              medicine&apos;s effect. Warfarin, aspirin, ginkgo, and vitamin E
              can each thin the blood, and FDA warns that combining them may
              raise the risk of internal bleeding or stroke.
              <Citation source={5} />
            </p>
            <aside className="key-point" aria-label="Key point"><strong>Natural does not mean safe to combine.</strong> FDA names herbal products and fish oil as examples people wrongly assume cannot hurt them.<Citation source={5} /></aside>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="evidence-title">
          <h2 id="evidence-title">Which supplements affect which medicines?</h2>
          <div className="guide-copy">
            <p>
              These entries come from the medicines&apos; own U.S. labels and
              from NIH. The list is a set of common examples, not a complete
              one, so a medicine that is missing has not been cleared.
            </p>
            <dl className="label-terms">
              <div>
                <dt>Warfarin (Jantoven), a blood thinner</dt>
                <dd>
                  Keep vitamin K steady: more of it can weaken the medicine.
                  The label says garlic and ginkgo may add to bleeding, while
                  coenzyme Q10, St. John&apos;s wort, and ginseng may reduce
                  its effect. It calls for more frequent blood tests when a
                  botanical is started or stopped.
                  <Citation source={1} /> A study of older adults also lists
                  fish oil with warfarin as a possible bleeding risk,
                  <Citation source={4} /> and NIH gives bleeding cautions for
                  ginkgo and for garlic supplements.
                  <Citation source={6} /><Citation source={7} />
                </dd>
              </div>
              <div>
                <dt>Apixaban (Eliquis), a blood thinner</dt>
                <dd>
                  Avoid St. John&apos;s wort, which lowers the amount of the
                  medicine in the body.
                  <Citation source={8} /> NIH says ginkgo and garlic
                  supplements may raise the risk of bleeding with
                  anticoagulants, the group apixaban belongs to.
                  <Citation source={6} /><Citation source={7} /> The advice
                  to keep vitamin K steady is about warfarin, which works by
                  blocking vitamin K.
                  <Citation source={1} />
                </dd>
              </div>
              <div>
                <dt>Levothyroxine (Synthroid), for the thyroid</dt>
                <dd>
                  Keep iron, calcium supplements, and antacids at least 4 hours
                  away. Biotin can also distort thyroid blood tests, and the
                  label says to stop it at least 2 days before one.
                  <Citation source={2} />
                </dd>
              </div>
              <div>
                <dt>Alendronate (Fosamax), for osteoporosis</dt>
                <dd>
                  Calcium and antacids interfere with its absorption, so the
                  tablet is taken first, with a full glass of plain water, at
                  least 30 minutes before any other medicine, food, or drink.
                  The label also says not to lie down for at least 30 minutes
                  and until after the first food of the day, and that people
                  who cannot sit or stand upright that long should not take
                  it. Calcium is not off limits: the same label tells patients
                  to take it, at another time, if their diet falls short.
                  <Citation source={9} />
                </dd>
              </div>
              <div>
                <dt>Ciprofloxacin, an antibiotic</dt>
                <dd>
                  Take it at least 2 hours before or 6 hours after antacids,
                  multivitamins, or supplements with calcium, iron, magnesium,
                  aluminum, or zinc. The label also says not to take it with
                  milk, yogurt, or calcium-fortified juice alone, though a meal
                  that includes them is fine.
                  <Citation source={10} /> Other antibiotics differ, so ask
                  about the one prescribed.
                </dd>
              </div>
              <div>
                <dt>Lisinopril (Zestril), for blood pressure</dt>
                <dd>
                  Potassium supplements and salt substitutes that contain
                  potassium can push blood potassium too high, especially with
                  kidney problems or diabetes.
                  <Citation source={11} />
                </dd>
              </div>
              <div>
                <dt>Sertraline (Zoloft), an antidepressant</dt>
                <dd>
                  St. John&apos;s wort and tryptophan raise the risk of
                  serotonin syndrome, which can be life-threatening.
                  <Citation source={12} />
                </dd>
              </div>
              <div>
                <dt>Insulin, for diabetes</dt>
                <dd>
                  NIH says coenzyme Q10 may interact with it.
                  <Citation source={13} />
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="use-title">
          <h2 id="use-title">How to check a parent&apos;s supplements, or your own</h2>
          <div className="guide-copy">
            <ol className="reading-steps">
              <li>
                <h3>Put everything in one list.</h3>
                <p>Include prescriptions, over-the-counter medicines, vitamins, powders, and herbal products, with the dose and how often each is taken. FDA suggests bringing the list to every visit, or putting all the bottles in a bag.<Citation source={5} /></p>
              </li>
              <li>
                <h3>Write down the time of day.</h3>
                <p>Several of the problems above are about timing, and a list without times will not show them.</p>
              </li>
              <li>
                <h3>Look for repeats.</h3>
                <p>The same vitamin or mineral can be in more than one bottle. For the products on this site, the <Link href="/usana#stack">stack builder</Link> adds up the daily totals. It does not check medicines.</p>
              </li>
              <li>
                <h3>Ask before starting or stopping.</h3>
                <p>That includes stopping. The warfarin label tells patients not to start or discontinue herbal products or other drugs without advice.<Citation source={1} /></p>
              </li>
              <li>
                <h3>Mention supplements before surgery.</h3>
                <p>FDA says a health professional may ask for them to be stopped two or three weeks ahead.<Citation source={5} /></p>
              </li>
            </ol>
            <div className="worked-example">
              <p className="eyebrow">Worked example: the products on this site</p>
              <p>These are label amounts at the full daily directions, matched against the list above.</p>
              <ul>
                <li><strong><Link href="/supplements/cellsentials">CellSentials</Link> and <Link href="/supplements/healthpak">HealthPak</Link>:</strong> each has 540 µg of vitamin K and 134 mg of vitamin E a day, and both matter with warfarin. Ask the prescriber before starting, stopping, or skipping either product. Both also contain calcium, magnesium, and zinc, so the timing advice applies, plus biotin, which can distort thyroid tests, and some coenzyme Q10.</li>
                <li><strong><Link href="/supplements/biomega">BiOmega</Link> (fish oil) and <Link href="/supplements/procosa">Procosa</Link> (glucosamine):</strong> both carry bleeding cautions with warfarin, explained on their pages. Procosa also contains some potassium and magnesium.</li>
                <li><strong><Link href="/supplements/magnecal-d">MagneCal D</Link>:</strong> calcium and magnesium, so timing matters with levothyroxine, alendronate, and ciprofloxacin.</li>
                <li><strong><Link href="/supplements/core-aminos">Core Aminos</Link>:</strong> calcium, with the same timing advice, and tryptophan, which matters with sertraline and other medicines that affect serotonin.</li>
                <li><strong><Link href="/supplements/coquinone-30">CoQuinone 30</Link>:</strong> coenzyme Q10, which matters with warfarin and insulin.</li>
                <li><strong><Link href="/supplements/clear-protein-creatine">Clear Protein + Creatine</Link>:</strong> potassium, which matters with lisinopril, and calcium and magnesium, so the timing advice applies. Creatine can also raise a common kidney blood test, as the <Link href="/nutrition/creatine">creatine guide</Link> explains.</li>
              </ul>
              <p>Bring the label to the pharmacist. An interaction not listed here has not been ruled out.</p>
            </div>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="limits-title">
          <h2 id="limits-title">When to call someone, and what this guide leaves out</h2>
          <div className="guide-copy">
            <p>
              For anyone taking warfarin or apixaban, the medication guides say
              to call a health care provider right away about signs of
              bleeding, including unusual bruising, pink or brown urine, and
              red or black stools.
              <Citation source={1} /><Citation source={8} /> Get emergency help for heavy bleeding, a
              serious fall or head injury, trouble breathing, or sudden
              confusion.
            </p>
            <p>
              Never stop a blood thinner on your own to make room for a
              supplement. The Eliquis medication guide warns that stopping it
              raises the risk of stroke.
              <Citation source={8} />
            </p>
            <ul className="limit-list">
              <li>Evidence on herbs is thin. The warfarin label says few well-controlled studies exist and that the strength of herbal products varies.<Citation source={1} /></li>
              <li>Each entry uses one label for one medicine. Other brands and related medicines can carry different directions.</li>
              <li>This guide does not cover interactions between medicines, or cancer, HIV, or transplant medicines in any detail. Those need a pharmacist&apos;s check every time.</li>
            </ul>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="sources-title">
          <h2 id="sources-title">Sources we read</h2>
          <div className="guide-copy">
            <p>
              Drug labels change,
              so check the current label or ask a pharmacist. A manufacturer
              writes its own label, and FDA approves the labels of approved
              medicines.
            </p>
            <SourceList sources={sources} />
          </div>
        </section>

        <RelatedGuides guide={guide} />

        <section className="guide-provenance" aria-labelledby="about-title"><div><p className="eyebrow">About this guide</p><h2 id="about-title">Prepared by Joy Health</h2></div><div><p>Joy Health is an educational publisher, not a medical practice. Choosing which medicines to include, and matching them to product labels, is our work. No pharmacist or other clinical reviewer participated.</p><Link href="/standards">Read our editorial standards</Link></div></section>
        <aside className="medical-note" aria-label="Medical information notice"><strong>Medical information notice:</strong> Joy Health offers general education, not medical advice, diagnosis, or treatment. Seek qualified care for personal medical questions and urgent help for emergencies.</aside>
      </article>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
    </main>
  );
}
