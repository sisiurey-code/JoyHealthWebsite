import type { Metadata } from "next";
import Link from "next/link";
import { Citation } from "../../components/citation";
import { GuideBreadcrumbs } from "../../components/guide-breadcrumbs";
import { GuideContents } from "../../components/guide-contents";
import { LastUpdated } from "../../components/last-updated";
import { RelatedGuides } from "../../components/related-guides";
import { JsonLd } from "../../components/json-ld";
import {
  CARBOHYDRATES_AND_FATS_GUIDE,
} from "../../lib/publications";
import {
  buildArticleJsonLd,
  buildGuideBreadcrumbJsonLd,
  buildGuideMetadata,
} from "../../lib/seo";

const guide = CARBOHYDRATES_AND_FATS_GUIDE;
const { title } = guide;

export const metadata: Metadata = buildGuideMetadata(guide);

const articleJsonLd = buildArticleJsonLd(guide);

const breadcrumbJsonLd = buildGuideBreadcrumbJsonLd(guide);

export default function CarbohydratesAndFatsGuide() {
  return (
    <main id="main-content">
      <article className="guide-article">
        <header className="guide-intro">
          <GuideBreadcrumbs guide={guide} />
          <p className="eyebrow">Nutrition guide</p>
          <h1>{title}</h1>
          <p className="guide-dek">
            Carbohydrate and fat are umbrella categories, not verdicts. This
            guide looks under each one: what the label lines mean, which foods
            they come from, and what current policy says. It does not say how
            much of your diet each should be, or prescribe a therapeutic diet.
          </p>
          <div className="guide-meta" role="group" aria-label="Article details">
            <p>Prepared by <strong>Joy Health</strong></p>
            <LastUpdated page={guide} />
          </div>
        </header>

        <GuideContents />

        <section className="guide-section" aria-labelledby="meaning-title">
          <h2 id="meaning-title">What do carbohydrate and fat mean on a Nutrition Facts label?</h2>
          <div className="guide-copy">
            <p>
              On a U.S. Nutrition Facts label, Total Carbohydrate sits above
              separate lines for Dietary Fiber, Total Sugars, and Added Sugars.
              Added Sugars is already part of Total Sugars, so it is not an
              extra amount to add. Total Fat sits above Saturated Fat and Trans
              Fat in the same way.
              <Citation source={1} />
            </p>
            <p>
              Those lines tell you more than the words <em>carbohydrate</em> or{" "}
              <em>fat</em> alone. Even so, they say little by themselves about
              where the food came from, what else is in it, how it was prepared,
              or how it fits the rest of what you eat.
            </p>
            <aside className="key-point" aria-label="Key point">
              <strong>Move from umbrella to type.</strong> Ask which
              carbohydrate or which fat, from what food, in what serving, and
              compared with what alternative.
            </aside>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="evidence-title">
          <h2 id="evidence-title">Types of carbohydrates and fats, and where they come from</h2>
          <div className="guide-copy">
            <p>
              The sources here do two jobs. FDA defines the U.S. label fields.
              The World Health Organization (WHO) and the current U.S. Dietary
              Guidelines set policy for whole populations. None of them tests
              the steps below or gives you a personal diet plan.
            </p>
            <dl className="label-terms">
              <div>
                <dt>Carbohydrate fields</dt>
                <dd>
                  Total Carbohydrate is the broad amount. Dietary Fiber, Total
                  Sugars, and Added Sugars add detail. Total Sugars has no
                  percent Daily Value on the label.
                  <Citation source={1} />
                </dd>
              </div>
              <div>
                <dt>Fat fields</dt>
                <dd>
                  Total Fat, Saturated Fat, and Trans Fat are listed separately.
                  FDA sets Daily Values for total and saturated fat, but not for
                  trans fat.
                  <Citation source={1} />
                </dd>
              </div>
              <div>
                <dt>Carbohydrate sources</dt>
                <dd>
                  WHO recommends that people age 2 and older get their
                  carbohydrate primarily from whole grains, vegetables, fruits,
                  and pulses such as beans and lentils. This is global
                  public-health policy, not a rule for every meal.
                  <Citation source={2} />
                </dd>
              </div>
              <div>
                <dt>Fat replacement</dt>
                <dd>
                  WHO recommends limiting saturated and trans fats, and it names
                  what to have instead: polyunsaturated fats, monounsaturated
                  fats from plant sources, and carbohydrates from foods with
                  naturally occurring fiber. The replacement is part of the
                  recommendation, not an optional detail.
                  <Citation source={3} />
                </dd>
              </div>
              <div>
                <dt>Current U.S. policy</dt>
                <dd>
                  The Dietary Guidelines for Americans, 2025–2030 prioritize
                  fiber-rich whole grains and say to significantly reduce highly
                  processed, refined carbohydrates. They state that no amount of
                  added sugars is recommended and suggest no more than 10 g in
                  one meal. FDA&apos;s Daily Value for added sugars is a
                  labeling reference, not a policy limit.
                  <Citation source={4} /><Citation source={1} /> The guidelines
                  also say saturated fat should generally not exceed 10% of
                  total daily calories. They do not repeat WHO&apos;s advice on
                  replacements, and they note that more research is needed on
                  which types of fat best support long-term health.
                  <Citation source={4} /> All of this is policy for a
                  population, not a treatment target for you.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="use-title">
          <h2 id="use-title">How to compare carbohydrates and fats in real foods</h2>
          <div className="guide-copy">
            <ol className="reading-steps">
              <li>
                <h3>Read the serving size first.</h3>
                <p>
                  The grams and percent Daily Values describe the listed
                  serving, so check that the serving sizes match before you
                  compare two foods.
                  <Citation source={1} />
                </p>
              </li>
              <li>
                <h3>Open the umbrella.</h3>
                <p>
                  For carbohydrate, look at fiber, total sugars, and added
                  sugars when they answer your question. For fat, look at total,
                  saturated, and trans fat. The top line alone can hide the
                  difference.
                </p>
              </li>
              <li>
                <h3>Name the food source.</h3>
                <p>
                  A number can&apos;t tell you whether carbohydrate came from a
                  whole grain, a pulse, a fruit, a vegetable, or something else,
                  or whether fat came from a food rich in unsaturated or
                  saturated fat. Check the ingredient list and think about the
                  food itself.
                  <Citation source={2} /><Citation source={3} />
                </p>
              </li>
              <li>
                <h3>Name the replacement.</h3>
                <p>
                  If a choice cuts one thing back, ask what takes its place. We
                  treat “less saturated fat” as half an answer until you know
                  which food or nutrient replaced it.
                  <Citation source={3} />
                </p>
              </li>
            </ol>
            <div className="worked-example">
              <p className="eyebrow">A narrow comparison</p>
              <p>
                Suppose two products have the same serving size and the same
                Total Carbohydrate. One may still have more Dietary Fiber or
                more Added Sugars, so an equal top line does not make them the
                same. Equal Total Fat can hide different amounts of Saturated
                Fat in the same way. The comparison is useful, but it is only
                one part of the picture.
                <Citation source={1} />
              </p>
            </div>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="limits-title">
          <h2 id="limits-title">What this guide does not decide about carbohydrates and fats</h2>
          <div className="guide-copy">
            <ul className="limit-list">
              <li>
                Neither carbohydrate nor fat is one substance, and neither works
                as a health score.
              </li>
              <li>
                A policy recommendation is not proof that one food, by itself,
                causes an outcome.
              </li>
              <li>
                Advice about replacing a nutrient depends on what replaces it
                and on the rest of the diet.
              </li>
              <li>
                Labels do not capture every difference among starches, fibers,
                sugars, or fatty acids.
              </li>
              <li>
                This guide does not cover diabetes, cholesterol treatment,
                ketogenic or low-fat prescriptions, glycemic-index plans, or
                weight loss.
              </li>
            </ul>
            <p>
              If you have a diagnosed condition or a prescribed diet, talk with
              your doctor or dietitian about decisions that depend on your lab
              results, medicines, symptoms, or treatment plan.
            </p>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="sources-title">
          <h2 id="sources-title">Sources we read</h2>
          <div className="guide-copy">
            <p>
              FDA explains how the
              label works. WHO and the Dietary Guidelines set population policy.
              We did not use them to make claims about health outcomes.
            </p>
            <ol className="source-list">
              <li id="source-1">
                <a href="https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label">How to Understand and Use the Nutrition Facts Label</a>
                <p>FDA. Used for carbohydrate and fat fields, sugars, and Daily Value context. Limitation: label guidance, not an outcome study or personal target.</p>
              </li>
              <li id="source-2">
                <a href="https://www.who.int/publications/i/item/9789240073593">Carbohydrate intake for adults and children</a>
                <p>World Health Organization, 2023. Used for preferred carbohydrate-source policy. Limitation: global population guidance, not a U.S. label rule or personal plan.</p>
              </li>
              <li id="source-3">
                <a href="https://www.who.int/publications/i/item/9789240073630">Saturated fatty acid and trans-fatty acid intake for adults and children</a>
                <p>World Health Organization, 2023. Used for limits and replacement categories. Limitation: policy based on evidence of varying design and certainty. We draw no cause-and-effect claim from it.</p>
              </li>
              <li id="source-4">
                <a href="https://www.realfood.gov/documents/DGA.pdf">Dietary Guidelines for Americans, 2025–2030</a>
                <p>HHS and USDA. Used for current U.S. whole-grain, refined-carbohydrate, added-sugars, and saturated-fat policy. Limitation: population guidance, not individualized treatment.</p>
              </li>
            </ol>
          </div>
        </section>

        <RelatedGuides guide={guide} />

        <section className="guide-provenance" aria-labelledby="about-title">
          <div><p className="eyebrow">About this guide</p><h2 id="about-title">Prepared by Joy Health</h2></div>
          <div><p>
            Joy Health is an educational publisher, not a medical practice. The
            comparison steps are our own interpretation, built from the sources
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
