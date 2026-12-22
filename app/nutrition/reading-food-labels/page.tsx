import type { Metadata } from "next";
import Link from "next/link";
import { Citation } from "../../components/citation";
import { GuideBreadcrumbs } from "../../components/guide-breadcrumbs";
import { GuideContents } from "../../components/guide-contents";
import { LastUpdated } from "../../components/last-updated";
import { RelatedGuides } from "../../components/related-guides";
import { JsonLd } from "../../components/json-ld";
import {
  READING_FOOD_LABELS_GUIDE,
} from "../../lib/publications";
import {
  buildArticleJsonLd,
  buildGuideBreadcrumbJsonLd,
  buildGuideMetadata,
} from "../../lib/seo";

const guide = READING_FOOD_LABELS_GUIDE;
const { title } = guide;

export const metadata: Metadata = buildGuideMetadata(guide);

const articleJsonLd = buildArticleJsonLd(guide);

const breadcrumbJsonLd = buildGuideBreadcrumbJsonLd(guide);

export default function FoodLabelsGuide() {
  return (
    <main id="main-content">
      <article className="guide-article">
        <header className="guide-intro">
          <GuideBreadcrumbs guide={guide} />
          <p className="eyebrow">Nutrition guide</p>
          <h1>{title}</h1>
          <p className="guide-dek">
            This guide explains what each part of a U.S. Nutrition Facts label
            means and gives you an order for reading it. It follows FDA&apos;s
            consumer guidance for the packaged foods the agency regulates.
            <Citation source={1} /> It does not set personal targets or decide
            whether a food is right for you.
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
          <h2 id="meaning-title">
            Start with serving size, then use the 5% and 20% Daily Value rule
          </h2>
          <div className="guide-copy">
            <p>
              The most useful first question is not whether the package is
              healthy. It is how much food the numbers describe. FDA says a
              serving size reflects the amount people typically eat or drink,
              not a recommended amount. Calories and nutrients are listed for
              that serving, and some labels also show a separate per-package
              column.
              <Citation source={1} />
            </p>
            <p>
              That makes the label a tool for comparing foods, not a score. Our
              approach is to start with the serving, compare like with like, and
              then read only the nutrients that answer your question.
            </p>
            <aside className="key-point" aria-label="Key point">
              <strong>Check how much you will actually eat.</strong> If a
              package holds two servings and you finish it, you generally need
              to double the amounts, unless the label already has a separate
              per-package column.
              <Citation source={1} />
            </aside>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="evidence-title">
          <h2 id="evidence-title">What each part of the Nutrition Facts label means</h2>
          <div className="guide-copy">
            <p>
              This section follows FDA&apos;s regulatory and consumer guidance,
              which sets out how these label fields are meant to be read. That
              guidance does not test whether reading a label changes
              anyone&apos;s health, and we don&apos;t claim that it does.
            </p>
            <dl className="label-terms">
              <div>
                <dt>Serving information</dt>
                <dd>
                  Serving sizes are standardized so that foods can be compared.
                  They reflect what people typically eat, and they are not a
                  recommendation. The calories and nutrients in the per-serving
                  column refer to that amount, and some labels also show a
                  separate per-package column.
                  <Citation source={1} />
                </dd>
              </div>
              <div>
                <dt>Percent Daily Value</dt>
                <dd>
                  Percent Daily Value, or %DV, shows how much one serving adds
                  toward the Daily Value for a nutrient, based on a
                  2,000-calorie reference diet. FDA&apos;s general guide calls
                  5% DV or less low and 20% DV or more high for that nutrient
                  per serving.
                  <Citation source={1} />
                </dd>
              </div>
              <div>
                <dt>Total and added sugars</dt>
                <dd>
                  Total Sugars counts both naturally occurring and added sugars.
                  When a label says “Includes X g Added Sugars,” that amount is
                  already inside Total Sugars, so don&apos;t add it again. FDA
                  lets single-ingredient sugars and syrups leave out the
                  added-sugars grams while still showing the percent Daily
                  Value.
                  <Citation source={1} />
                </dd>
              </div>
              <div>
                <dt>Ingredient list</dt>
                <dd>
                  FDA says ingredients are generally listed by weight, from most
                  to least. We read that as an order, not as exact percentages.
                  FDA also notes that some ingredients may be grouped under
                  terms such as flavors or spices, and that certain incidental
                  additives are exempt.
                  <Citation source={2} />
                </dd>
              </div>
              <div>
                <dt>Allergen information</dt>
                <dd>
                  A Contains statement can name major food allergens, but not
                  every product with an allergen uses one. FDA advises reading
                  the complete ingredient information every time, because
                  formulas can change. May contain statements are voluntary.
                  <Citation source={3} />
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="use-title">
          <h2 id="use-title">How to read a Nutrition Facts label in five steps</h2>
          <div className="guide-copy">
            <ol className="reading-steps">
              <li>
                <h3>Find the serving size.</h3>
                <p>
                  Read the serving size and the servings per container before
                  any other number. Then decide whether you are having one
                  serving, part of one, or more than one.
                  <Citation source={1} />
                </p>
              </li>
              <li>
                <h3>Make the comparison fair.</h3>
                <p>
                  When you compare two products, check first whether their
                  serving sizes match. This like-for-like check is our own rule.
                  Different serving sizes can make side-by-side numbers
                  misleading.
                  <Citation source={1} />
                </p>
              </li>
              <li>
                <h3>Read the amount and %DV together.</h3>
                <p>
                  Use the grams, milligrams, or micrograms for the quantity and
                  the %DV for context. The 5% and 20% guide describes one
                  nutrient in one serving, not the food as a whole.
                  <Citation source={1} />
                </p>
              </li>
              <li>
                <h3>Keep total and added sugars separate.</h3>
                <p>
                  Added sugars are already counted in Total Sugars, so
                  don&apos;t add the two lines together. A single-ingredient
                  sugar or syrup may show only the percent Daily Value for added
                  sugars.
                  <Citation source={1} />
                </p>
              </li>
              <li>
                <h3>Finish with the rest of the package.</h3>
                <p>
                  Use the ingredient list to see which ingredients weigh the
                  most. If allergies are a concern, read the complete ingredient
                  information rather than relying only on a Contains or May
                  contain line.
                  <Citation source={2} /><Citation source={3} />
                </p>
              </li>
            </ol>

            <div className="worked-example">
              <p className="eyebrow">A narrow example</p>
              <p>
                Imagine two products with the same serving size. One lists 4% DV
                for sodium and the other 22% DV. On FDA&apos;s scale, the first
                is low in sodium per serving and the second is high. That tells
                you nothing about their other nutrients, ingredients, price, or
                taste, or about how either one fits the rest of what you eat.
                <Citation source={1} />
              </p>
            </div>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="limits-title">
          <h2 id="limits-title">What a Nutrition Facts label cannot tell you</h2>
          <div className="guide-copy">
            <ul className="limit-list">
              <li>
                Daily Values are general references for U.S. labels, not exact
                personal requirements. Needs and priorities can vary.
                <Citation source={1} />
              </li>
              <li>
                A label lists selected amounts. It can&apos;t tell you by itself
                whether a food is good or bad, or how it fits everything else
                you eat. This is our interpretation.
              </li>
              <li>
                Ingredient order shows which ingredients weigh more than others.
                It does not give exact proportions or tell you what an
                ingredient does to your health.
                <Citation source={2} />
              </li>
              <li>
                Allergen labels have limits. FDA says not every product uses a
                Contains statement, so it advises reading the whole ingredient
                list, and it describes advisory statements such as May contain
                as voluntary.
                <Citation source={3} /> We infer that a missing statement is
                not, by itself, a guarantee that a food is free of an allergen.
              </li>
              <li>
                This guide does not cover Supplement Facts labels, restaurant
                menus, unpackaged foods, or foods regulated by agencies other
                than FDA.
              </li>
            </ul>
            <p>
              If you have a food allergy or suspect one, a medical condition, or
              a prescribed diet, talk with a doctor or registered dietitian
              about what is safe for you to eat.
            </p>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="sources-title">
          <h2 id="sources-title">Sources we read</h2>
          <div className="guide-copy">
            <p>
              These sources are FDA guidance for the packaged foods it regulates in the United States,
              not clinical studies or personal nutrition advice. No commercial
              conflicts were disclosed.
            </p>
            <ol className="source-list">
              <li id="source-1">
                <a href="https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label">
                  How to Understand and Use the Nutrition Facts Label
                </a>
                <p>
                  U.S. Food and Drug Administration. Used for serving
                  information, nutrient fields, %DV, sugars, and comparison
                  conventions. Limitation: regulatory consumer guidance, not a
                  personalized assessment or health-outcome study.
                </p>
              </li>
              <li id="source-2">
                <a href="https://www.fda.gov/food/food-additives-and-gras-ingredients-information-consumers/types-food-ingredients">
                  Types of Food Ingredients
                </a>
                <p>
                  U.S. Food and Drug Administration. Used for ingredient order,
                  grouped terms, and exemptions. Limitation: it does not reveal
                  the exact formulation or health effects of a specific product.
                </p>
              </li>
              <li id="source-3">
                <a href="https://www.fda.gov/consumers/consumer-updates/have-food-allergies-read-label">
                  Have Food Allergies? Read the Label
                </a>
                <p>
                  U.S. Food and Drug Administration. Used for major-allergen
                  declarations, Contains statements, voluntary advisory labels,
                  and repeated label checks. Limitation: general safety
                  education, not an individual allergy-management plan.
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
              The reading order and examples are our own interpretation, built
              from the sources above. No external clinical reviewer
              participated.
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
