import type { Metadata } from "next";
import Link from "next/link";
import { Citation } from "../../components/citation";
import { GuideBreadcrumbs } from "../../components/guide-breadcrumbs";
import { GuideContents } from "../../components/guide-contents";
import { LastUpdated } from "../../components/last-updated";
import { RelatedGuides } from "../../components/related-guides";
import { JsonLd } from "../../components/json-ld";
import {
  ELECTROLYTE_DRINKS_GUIDE,
} from "../../lib/publications";
import {
  buildArticleJsonLd,
  buildGuideBreadcrumbJsonLd,
  buildGuideMetadata,
} from "../../lib/seo";

const guide = ELECTROLYTE_DRINKS_GUIDE;
const { title } = guide;

export const metadata: Metadata = buildGuideMetadata(guide);

const articleJsonLd = buildArticleJsonLd(guide);

const breadcrumbJsonLd = buildGuideBreadcrumbJsonLd(guide);

export default function ElectrolyteDrinksGuide() {
  return (
    <main id="main-content">
      <article className="guide-article">
        <header className="guide-intro">
          <GuideBreadcrumbs guide={guide} />
          <p className="eyebrow">Nutrition guide</p>
          <h1>{title}</h1>
          <p className="guide-dek">
            An electrolyte drink can be a simple mineral mix or a much busier
            product with carbohydrate, protein, creatine, caffeine, or other
            ingredients. Start with the job you need it to do, then check
            whether a serving actually matches.
          </p>
          <div className="guide-meta" role="group" aria-label="Article details">
            <p>Prepared by <strong>Joy Health</strong></p>
            <LastUpdated page={guide} />
          </div>
        </header>

        <GuideContents />

        <section className="guide-section" aria-labelledby="meaning-title">
          <h2 id="meaning-title">Electrolytes vs. water: the context decides</h2>
          <div className="guide-copy">
            <p>
              Electrolytes are electrically charged minerals. Sodium helps
              regulate the volume of fluid outside your cells. Potassium is
              concentrated inside them and plays a part in fluid balance, nerve
              signals, and muscle contraction.
              <Citation source={1} /> A drink can contain both without being
              something you need for every walk, desk day, or glass of water.
            </p>
            <p>
              For active people, the answer shifts with how long and how hard
              they exercise, the conditions around them, how much they sweat, how used to
              the heat they are, their body size, their clothing, and their
              chances to drink. The National Athletic Trainers&apos; Association
              says those differences make universal replacement instructions
              impossible.
              <Citation source={2} />
            </p>
            <p>
              Start with our guide to <Link href="/nutrition/hydration">how much water
              counts as total water</Link> when the question is ordinary daily hydration rather
              than a product or exercise decision.
            </p>
            <aside className="key-point" aria-label="Key point">
              <strong>“Contains electrolytes” names ingredients, not a need.</strong>{" "}
              You still have to ask how much, in what serving, with what else,
              and for what situation.
            </aside>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="evidence-title">
          <h2 id="evidence-title">What to compare on an electrolyte drink label</h2>
          <div className="guide-copy">
            <p>
              A label and an expert position statement answer different
              questions. The label describes the serving. The position statement
              helps explain why the same drink can be useful in one setting and
              unnecessary, or too much, in another.
            </p>
            <dl className="label-terms">
              <div>
                <dt>Serving size</dt>
                <dd>
                  Amounts are usually listed per serving, and a container or
                  packet can hold more than one. Put products on the same
                  serving size before you compare them.
                  <Citation source={3} />
                </dd>
              </div>
              <div>
                <dt>Sodium</dt>
                <dd>
                  Sodium can matter when you lose a lot of sweat, but the Daily
                  Value on the label is a reference for a whole day, not a
                  personal target for replacing what you sweat out. FDA sets that Daily Value at
                  2,300 mg.
                  <Citation source={2} /><Citation source={3} />
                </dd>
              </div>
              <div>
                <dt>Potassium</dt>
                <dd>
                  Many foods and some supplements contain potassium. Kidney
                  disease, and medicines that change how the body clears
                  potassium, can make added potassium unsafe, so a higher number
                  is not always better.
                  <Citation source={1} />
                </dd>
              </div>
              <div>
                <dt>Carbohydrate</dt>
                <dd>
                  Carbohydrate can supply fuel during long or demanding
                  activity, which is a different job from replacing fluid. A
                  joint position paper on sports nutrition ties fueling to the
                  event, the training load, the timing, and what each person
                  tolerates.
                  <Citation source={4} />
                </dd>
              </div>
              <div>
                <dt>Added ingredients</dt>
                <dd>
                  Protein, creatine, caffeine, vitamins, or botanicals turn a
                  hydration drink into a product with several jobs. Each brings
                  its own serving and safety questions, and FDA notes that
                  supplements can interact with medicines and other supplements.
                  <Citation source={5} />{" "}
                  <strong>Joy Health interpretation:</strong> read every active
                  ingredient instead of letting “electrolyte” stand in for the
                  whole formula.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="use-title">
          <h2 id="use-title">How to decide between water and an electrolyte drink</h2>
          <div className="guide-copy">
            <ol className="reading-steps">
              <li>
                <h3>Name the job first.</h3>
                <p>
                  Decide whether you want an everyday drink, a way to replace
                  real exercise losses, extra fuel, or one of the other active
                  ingredients. Those are different jobs.
                </p>
              </li>
              <li>
                <h3>Put the servings on the same footing.</h3>
                <p>
                  Check the scoops, packets, fluid ounces, and servings per
                  container, and whether the amounts shown match what you would
                  actually mix or drink.
                  <Citation source={3} />
                </p>
              </li>
              <li>
                <h3>Read every active line.</h3>
                <p>
                  Note the sodium, the potassium, and the carbohydrate or added
                  sugars. Then look for protein, creatine, caffeine, vitamins,
                  and other active ingredients. The whole panel is the product,
                  not the word on the front.
                </p>
              </li>
              <li>
                <h3>Match the situation without forcing a formula.</h3>
                <p>
                  Longer, harder, hotter, or sweatier activity raises different
                  questions from a short routine session. Sweat loss varies
                  widely from person to person, and both too little and too much
                  fluid can be harmful.
                  <Citation source={2} />
                </p>
              </li>
              <li>
                <h3>Check whether the simpler option wins.</h3>
                <p>
                  Water and ordinary meals may already be enough for activity
                  shorter than about an hour.
                  <Citation source={2} /> A combined product earns its price
                  when you need what is in it and the convenience helps, not
                  simply because the front label sounds more complete.
                </p>
              </li>
            </ol>

            <div className="worked-example">
              <p className="eyebrow">One label, several jobs</p>
              <p>
                Imagine a powder with sodium, potassium, carbohydrate, protein,
                and creatine. Calling it an “electrolyte drink” hides most of
                the decision, because it is also a fuel and a supplement.
                Compare a full serving with what you already eat, drink, and
                take. Then decide whether combining those jobs is useful or just
                adds cost and overlap.
              </p>
            </div>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="limits-title">
          <h2 id="limits-title">When electrolyte guidance needs more context than this guide</h2>
          <div className="guide-copy">
            <ul className="limit-list">
              <li>
                This guide does not work out your sweat rate or tell you how
                much fluid, sodium, potassium, carbohydrate, or supplement to
                take.
              </li>
              <li>It does not cover vomiting, diarrhea, oral rehydration therapy, heat illness, or other clinical treatment.</li>
              <li>
                Kidney, heart, and endocrine conditions, and any condition that
                restricts fluid, can change whether electrolytes are safe.
              </li>
              <li>
                Some medicines change how the body handles potassium or sodium,
                so check with a doctor or pharmacist first.
              </li>
              <li>
                Formulas, flavors, serving sizes, and labels can change. Read
                the package you are actually considering.
              </li>
            </ul>
            <p>
              Talk with a doctor about symptoms that persist, an illness,
              questions about medicines, or a condition that changes your fluid
              or electrolyte needs. Get urgent help for confusion, collapse,
              severe weakness, seizures, or any other emergency.
            </p>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="sources-title">
          <h2 id="sources-title">Sources we read</h2>
          <div className="guide-copy">
            <p>
              The exercise papers give
              context, FDA explains labels and regulation, and NIH covers how
              potassium works and when it can be unsafe. None of them gives a
              plan for an individual.
            </p>
            <ol className="source-list">
              <li id="source-1">
                <a href="https://ods.od.nih.gov/factsheets/Potassium-HealthProfessional/">
                  NIH Office of Dietary Supplements, Potassium Fact Sheet for Health Professionals
                </a>
                <p>
                  Used for potassium&apos;s physiological roles, food sources,
                  kidney handling, and medication-related safety. It is a broad
                  nutrient review, not sports-drink guidance.
                </p>
              </li>
              <li id="source-2">
                <a href="https://www.nata.org/sites/default/files/2025-08/fluid_replacement_for_the_physically_active.pdf">
                  National Athletic Trainers&apos; Association Position Statement: Fluid Replacement for the Physically Active
                </a>
                <p>
                  McDermott BP et al., Journal of Athletic Training, 2017. Used
                  for variability, fluid-overload risk, sweat-loss context, and
                  the conditions under which carbohydrate-electrolyte beverages
                  may help (activity longer than an hour or repeated intense
                  intervals) versus plain water for shorter efforts. Important
                  limitation:
                  several authors disclosed consulting, speaking, advisory, or
                  research relationships with Gatorade, Danone, PepsiCo, and
                  other commercial organizations.
                </p>
              </li>
              <li id="source-3">
                <a href="https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label">
                  U.S. Food and Drug Administration, How to Understand and Use the Nutrition Facts Label
                </a>
                <p>
                  Used for serving-size interpretation, percent Daily Value,
                  sodium, potassium, and added-sugar context. Daily Values are
                  label references, not exercise prescriptions.
                </p>
              </li>
              <li id="source-4">
                <a href="https://www.sciencedirect.com/science/article/pii/S221226721501802X">
                  Position of the Academy of Nutrition and Dietetics, Dietitians of Canada, and the American College of Sports Medicine: Nutrition and Athletic Performance
                </a>
                <p>
                  Thomas DT, Erdman KA, Burke LM, 2016. Used only for the role of
                  event context, timing, tolerance, and carbohydrate in sports
                  fueling. It is a professional position paper, not a product
                  comparison.
                </p>
              </li>
              <li id="source-5">
                <a href="https://www.fda.gov/food/information-consumers-using-dietary-supplements/questions-and-answers-dietary-supplements">
                  U.S. Food and Drug Administration, Questions and Answers on Dietary Supplements
                </a>
                <p>
                  Used for the distinction between supplement labeling and
                  premarket approval, plus general interaction and safety
                  context.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <RelatedGuides guide={guide} />

        <section className="guide-provenance" aria-labelledby="about-title">
          <div>
            <p className="eyebrow">About this guide</p>
            <h2 id="about-title">Prepared by Joy Health</h2>
          </div>
          <div>
            <p>
              Joy Health is an educational publisher, not a medical practice.
              The label-reading steps are our own interpretation, built from the
              sources above. No external clinical reviewer participated.
            </p>
            <Link href="/standards">Read our editorial standards</Link>
          </div>
        </section>

        <aside className="medical-note" aria-label="Medical information notice">
          <strong>Medical information notice:</strong> Joy Health offers general
          education, not medical advice, diagnosis, or treatment. Seek qualified
          care for personal medical questions and urgent help for emergencies.
        </aside>
      </article>

      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
    </main>
  );
}
