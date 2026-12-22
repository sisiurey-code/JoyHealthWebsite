import type { Metadata } from "next";
import Link from "next/link";
import { Citation } from "../../components/citation";
import { GuideBreadcrumbs } from "../../components/guide-breadcrumbs";
import { GuideContents } from "../../components/guide-contents";
import { LastUpdated } from "../../components/last-updated";
import { RelatedGuides } from "../../components/related-guides";
import { JsonLd } from "../../components/json-ld";
import {
  PROTEIN_AND_FIBER_GUIDE,
} from "../../lib/publications";
import {
  buildArticleJsonLd,
  buildGuideBreadcrumbJsonLd,
  buildGuideMetadata,
} from "../../lib/seo";

const guide = PROTEIN_AND_FIBER_GUIDE;
const { title } = guide;

export const metadata: Metadata = buildGuideMetadata(guide);

const articleJsonLd = buildArticleJsonLd(guide);

const breadcrumbJsonLd = buildGuideBreadcrumbJsonLd(guide);

export default function ProteinAndFiberGuide() {
  return (
    <main id="main-content">
      <article className="guide-article">
        <header className="guide-intro">
          <GuideBreadcrumbs guide={guide} />
          <p className="eyebrow">Nutrition guide</p>
          <h1>{title}</h1>
          <p className="guide-dek">
            Protein and fiber can turn up in the same food, but they are
            different nutrients, and no single score covers both. This guide
            explains what each one is, which foods supply it, and what the
            recommended amounts mean. It does not set a target for you.
          </p>
          <div className="guide-meta" role="group" aria-label="Article details">
            <p>
              Prepared by <strong>Joy Health</strong>
            </p>
            <LastUpdated page={guide} />
          </div>
        </header>

        <GuideContents />

        <section className="guide-section" aria-labelledby="meaning-title">
          <h2 id="meaning-title">Which foods contribute protein, fiber, or both?</h2>
          <div className="guide-copy">
            <p>
              Protein is a group of molecules built from amino acids, and the
              National Academies describes proteins as structural and functional
              parts of cells.
              <Citation source={1} /> Dietary fiber, as FDA uses the term on
              labels, is a defined category of nondigestible carbohydrates, plus
              lignin.
              <Citation source={2} />
            </p>
            <p>
              Some foods can supply both. Current federal guidance lists beans,
              peas, lentils, nuts, seeds, and soy as plant protein foods.
              <Citation source={3} /> Because they are plants, we infer that
              some also contain what FDA calls intrinsic fiber, which it
              illustrates with vegetables, whole grains, and fruits.
              <Citation source={2} /> The actual grams depend on the food, how
              it is prepared, and the serving, so we don&apos;t treat these
              foods as interchangeable.
            </p>
            <aside className="key-point" aria-label="Key point">
              <strong>Ask two questions.</strong> What in this meal supplies
              protein? What supplies fiber? Answering one does not answer the
              other.
            </aside>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="evidence-title">
          <h2 id="evidence-title">How much protein and fiber is recommended? RDA, AI, and Daily Value</h2>
          <div className="guide-copy">
            <p>
              Nutrition numbers can seem to contradict each other until you know
              where each one comes from. Three systems are at work below:
              Dietary Reference Intakes from the National Academies, Daily
              Values that FDA sets for U.S. labels, and goals in current federal
              dietary policy. They answer different questions.
            </p>
            <dl className="label-terms">
              <div>
                <dt>Protein RDA</dt>
                <dd>
                  For healthy adults, the National Academies&apos; Recommended
                  Dietary Allowance (RDA) is 0.8 g per kilogram of body weight a
                  day. An RDA is meant to cover the needs of nearly all healthy
                  people in a group. It is not the Daily Value on a label, and
                  it is not an assessment of you.
                  <Citation source={1} />
                </dd>
              </div>
              <div>
                <dt>Current protein policy goal</dt>
                <dd>
                  The Dietary Guidelines for Americans, 2025–2030 set a separate
                  protein goal of 1.2 to 1.6 g per kilogram a day, adjusted as
                  needed for individual calorie needs. That is current federal
                  policy, not a new RDA.
                  <Citation source={3} />
                </dd>
              </div>
              <div>
                <dt>Protein Daily Value</dt>
                <dd>
                  FDA&apos;s Daily Value for protein is 50 g. The percent Daily
                  Value on a label shows how much one serving adds toward that
                  figure. It is a labeling reference, so we don&apos;t use it as
                  a personal target.
                  <Citation source={4} />
                </dd>
              </div>
              <div>
                <dt>Fiber Adequate Intake</dt>
                <dd>
                  The National Academies based the Adequate Intake (AI) for
                  total fiber on 14 g per 1,000 calories, which gives different
                  amounts by age and sex. An AI is used when there is not enough
                  evidence to set an average requirement and an RDA. We have not
                  turned the formula into a personal calculation.
                  <Citation source={1} />
                </dd>
              </div>
              <div>
                <dt>Fiber Daily Value</dt>
                <dd>
                  FDA&apos;s Daily Value for dietary fiber is 28 g. That is a
                  single labeling figure, separate from the Adequate Intakes,
                  which vary by age and sex.
                  <Citation source={4} />
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="use-title">
          <h2 id="use-title">How to use protein and fiber numbers on food labels</h2>
          <div className="guide-copy">
            <ol className="reading-steps">
              <li>
                <h3>Start with the food, not a nutrient score.</h3>
                <p>
                  Name what is in the meal. Current policy lists both animal and
                  plant protein foods, and FDA gives vegetables, fruits, whole
                  grains, cereal bran, and flours as examples with intrinsic
                  fiber.
                  <Citation source={2} /><Citation source={3} />
                </p>
              </li>
              <li>
                <h3>Keep the two searches separate.</h3>
                <p>
                  A protein food may have little fiber, and a fiber source may
                  have little protein. Foods such as beans and lentils can
                  supply both, which is worth noticing but not something every
                  meal needs.
                </p>
              </li>
              <li>
                <h3>Check the serving size on packaged foods.</h3>
                <p>
                  Protein and dietary fiber are listed in grams on the Nutrition
                  Facts panel. Read the serving size first, then the grams and
                  any percent Daily Value shown for that serving.
                  <Citation source={4} /> Our guide to{" "}
                  <Link href="/nutrition/reading-food-labels">reading a Nutrition Facts label</Link>{" "}
                  goes through the whole panel.
                </p>
              </li>
              <li>
                <h3>Know which number you are looking at.</h3>
                <p>
                  Ask whether a figure is an RDA, an AI, an FDA Daily Value, or
                  a federal policy goal. They answer different questions, so
                  don&apos;t add them together.
                </p>
              </li>
            </ol>

            <div className="worked-example">
              <p className="eyebrow">A narrow comparison</p>
              <p>
                Imagine a packaged food with 10 g of protein and 7 g of dietary
                fiber per serving. Against FDA&apos;s Daily Values of 50 g and
                28 g, that is 20% for protein and 25% for fiber. The percentages
                describe one serving of that food. They do not mean it covers
                20% or 25% of what you need, or that the two nutrients are
                equivalent.
                <Citation source={4} />
              </p>
            </div>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="limits-title">
          <h2 id="limits-title">What these protein and fiber numbers do not tell you</h2>
          <div className="guide-copy">
            <ul className="limit-list">
              <li>
                This guide explains the reference systems. It does not choose
                one for you or work out an intake goal.
              </li>
              <li>
                The RDA and AI apply to healthy people in the age and life-stage
                groups they were set for. The current federal protein goal is a
                separate policy statement.
                <Citation source={1} /><Citation source={3} />
              </li>
              <li>
                FDA&apos;s fiber category includes intrinsic plant fiber and
                some isolated or synthetic fibers. Sharing a label category does
                not mean they all have the same effects.
                <Citation source={2} />
              </li>
              <li>
                The foods named here are possible sources. We do not compare how
                much they supply, how well they are digested, their amino acids,
                or their health effects.
              </li>
              <li>
                Bodybuilding, protein powders, weight change, kidney disease,
                digestive treatment, pregnancy, and individual nutrition plans
                are outside this guide.
              </li>
            </ul>
            <p>
              If a medical condition, prescribed diet, digestive concern, or
              life stage changes what you need, talk with a doctor or registered
              dietitian.
            </p>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="sources-title">
          <h2 id="sources-title">Sources we read</h2>
          <div className="guide-copy">
            <p>
              The National
              Academies report defines the reference intakes, FDA defines the
              label terms and Daily Values, and the Dietary Guidelines state
              current federal policy. We did not use them to make claims about
              health effects.
            </p>
            <ol className="source-list">
              <li id="source-1">
                <a href="https://www.nationalacademies.org/publications/11537">
                  Dietary Reference Intakes: The Essential Guide to Nutrient
                  Requirements
                </a>
                <p>
                  Institute of Medicine of the National Academies, 2006. Used
                  for protein and fiber definitions, the adult protein RDA, the
                  total-fiber AI basis, and DRI vocabulary. Limitation: a
                  consensus summary of the 2005 macronutrient report, not a
                  current federal policy goal or an individual assessment.
                </p>
              </li>
              <li id="source-2">
                <a href="https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/questions-and-answers-dietary-fiber">
                  Questions and Answers on Dietary Fiber
                </a>
                <p>
                  U.S. Food and Drug Administration. Used for the regulatory
                  dietary-fiber definition and intrinsic plant-fiber examples.
                  Limitation: a shared label category does not establish
                  identical effects for every fiber type or food.
                </p>
              </li>
              <li id="source-3">
                <a href="https://www.realfood.gov/documents/DGA.pdf">
                  Dietary Guidelines for Americans, 2025–2030
                </a>
                <p>
                  U.S. Department of Health and Human Services and U.S.
                  Department of Agriculture. Used for current protein-source
                  categories and its separately labeled protein goal.
                  Limitation: federal population policy, not a DRI, label rule,
                  or personalized prescription.
                </p>
              </li>
              <li id="source-4">
                <a href="https://www.fda.gov/food/nutrition-facts-label/daily-value-nutrition-and-supplement-facts-labels">
                  Daily Value on the Nutrition and Supplement Facts Labels
                </a>
                <p>
                  U.S. Food and Drug Administration. Used for the 50-gram
                  protein Daily Value, 28-gram dietary-fiber Daily Value, and
                  percent Daily Value meaning. Limitation: label references are
                  not individualized requirements.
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
              The steps and examples are our own interpretation, built from the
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
