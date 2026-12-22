import type { Metadata } from "next";
import Link from "next/link";
import { Citation } from "../../components/citation";
import { GuideBreadcrumbs } from "../../components/guide-breadcrumbs";
import { GuideContents } from "../../components/guide-contents";
import { LastUpdated } from "../../components/last-updated";
import { RelatedGuides } from "../../components/related-guides";
import { JsonLd } from "../../components/json-ld";
import {
  BALANCED_MEALS_GUIDE,
} from "../../lib/publications";
import {
  buildArticleJsonLd,
  buildGuideBreadcrumbJsonLd,
  buildGuideMetadata,
} from "../../lib/seo";

const guide = BALANCED_MEALS_GUIDE;
const { title } = guide;

export const metadata: Metadata = buildGuideMetadata(guide);

const articleJsonLd = buildArticleJsonLd(guide);

const breadcrumbJsonLd = buildGuideBreadcrumbJsonLd(guide);

export default function BalancedMealsGuide() {
  return (
    <main id="main-content">
      <article className="guide-article">
        <header className="guide-intro">
          <GuideBreadcrumbs guide={guide} />
          <p className="eyebrow">Nutrition guide</p>
          <h1>{title}</h1>
          <p className="guide-dek">
            There is no Joy Health score for a perfect plate. This guide offers
            a flexible way to notice what a meal already has and decide whether
            one easy addition would help. You won&apos;t find portions, calorie
            counts, or an ideal plate shape here.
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
          <h2 id="meaning-title">What makes a balanced meal?</h2>
          <div className="guide-copy">
            <p>
              By <em>balanced meal</em> we mean one that combines more than one
              kind of useful food and still leaves room for your appetite, your
              culture, your preferences, and the food you can get. That is our
              own shorthand, not a federal definition or a universal formula.
            </p>
            <p>
              The scientific report that advised the federal guidelines defines
              a dietary pattern by how much, and how often, people usually have
              foods and drinks over a period or life stage. It adds that a
              pattern can also be looked at within one occasion, such as
              breakfast or a snack.
              <Citation source={1} /> We read that to mean a single meal can add
              to the bigger pattern without having to copy all of it.
            </p>
            <aside className="key-point" aria-label="Key point">
              <strong>Begin with what is already there.</strong> A bowl, a stew,
              a sandwich, or a table of shared dishes can be the starting point.
              Mixed dishes count, and nothing needs its own compartment.
            </aside>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="evidence-title">
          <h2 id="evidence-title">What the Dietary Guidelines and evidence can tell us</h2>
          <div className="guide-copy">
            <p>
              Current federal policy names broad food groups, including protein
              foods, dairy, vegetables, fruits, fats, and whole grains. It also
              says calorie needs differ with individual characteristics and
              activity.
              <Citation source={2} /> That is guidance for a whole population,
              not a plan for one person&apos;s plate.
            </p>
            <dl className="label-terms">
              <div>
                <dt>Patterns, not perfection</dt>
                <dd>
                  The advisory report looks at how people eat over time. It says
                  those patterns are shaped by food availability, cooking
                  methods, social and economic conditions, shared norms,
                  personal preference, and cultural foodways.
                  <Citation source={1} />
                </dd>
              </div>
              <div>
                <dt>Categories, not compartments</dt>
                <dd>
                  Federal policy names food categories. It does not ask you to
                  fit every one onto a divided plate at every meal, and the
                  approach in this guide is ours, not the government&apos;s.
                  <Citation source={2} />
                </dd>
              </div>
              <div>
                <dt>Models, not personal outcomes</dt>
                <dd>
                  Food pattern modeling works out how changing the types or
                  amounts of food in a pattern might affect whether modeled
                  nutrient needs are met.
                  <Citation source={3} /> It is not a clinical trial, and it
                  does not show that this guide&apos;s approach changes
                  anyone&apos;s health.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="use-title">
          <h2 id="use-title">How to build a balanced meal in four steps</h2>
          <div className="guide-copy">
            <ol className="reading-steps">
              <li>
                <h3>Name what is already in the meal.</h3>
                <p>
                  Start with the food in front of you. Notice the broad groups
                  in it, including the ingredients inside a mixed dish. There is
                  no need to take the dish apart.
                </p>
              </li>
              <li>
                <h3>Look for combination and variety.</h3>
                <p>
                  See whether the meal draws on more than one food group, such
                  as a protein food, vegetables or fruit, a whole grain or other
                  starchy food, dairy, or a source of fat. Not every meal needs
                  all of them. The guidelines do say to prioritize protein foods
                  at every meal.
                  <Citation source={2} />
                </p>
              </li>
              <li>
                <h3>Choose one useful change, if any.</h3>
                <p>
                  If an addition suits your appetite, budget, and taste, and is
                  easy to get, choose the simplest one. If the meal already
                  works, leave it alone. This is our suggestion, not a clinical
                  rule.
                </p>
              </li>
              <li>
                <h3>Return to the longer view.</h3>
                <p>
                  Look for variety across meals and days instead of grading each
                  plate. Research on dietary patterns looks well beyond a single
                  meal.
                  <Citation source={1} />
                </p>
              </li>
            </ol>

            <div className="worked-example">
              <p className="eyebrow">Different structures can work</p>
              <p>
                Rice and beans with salsa and avocado. Lentil soup with bread
                and fruit. Yogurt, or a fortified alternative, with oats,
                berries, and nuts. A noodle bowl with tofu or chicken and
                vegetables. No two share a plate shape, yet each combines
                several familiar foods. They are examples, not personalized
                portions, and we are not saying they are nutritionally equal.
              </p>
            </div>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="limits-title">
          <h2 id="limits-title">What this meal framework does not do</h2>
          <div className="guide-copy">
            <ul className="limit-list">
              <li>
                <em>Balanced</em> means only what we said above. It is not a
                nutrient score or a promise about your health.
              </li>
              <li>
                Federal policy is guidance for a population. It says that needs
                vary, and we have not turned its categories or serving goals
                into personal targets.
                <Citation source={2} />
              </li>
              <li>
                The advisory report fed into the federal process, but it is not
                the final 2025–2030 policy. We use each one for its own purpose.
                <Citation source={2} /><Citation source={1} />
              </li>
              <li>
                Food pattern models rest on structured assumptions and modeled
                nutrient goals. They can&apos;t reproduce every real meal, budget,
                preference, or individual response.
                <Citation source={3} />
              </li>
              <li>
                This guide does not cover therapeutic diets, weight-loss plans,
                pregnancy, children, eating-disorder treatment, or fueling for
                sport.
              </li>
            </ul>
            <p>
              If a medical condition, allergy, prescribed diet, or recovery plan
              shapes what you eat, talk through any changes with a doctor or
              registered dietitian.
            </p>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="sources-title">
          <h2 id="sources-title">Sources we read</h2>
          <div className="guide-copy">
            <p>
              Each of these sources does a different job. The Dietary Guidelines
              are the current policy, the
              earlier advisory scientific report explains dietary patterns, and
              the modeling page describes a method. We did not use them to claim
              that a meal changes your health.
            </p>
            <ol className="source-list">
              <li id="source-1">
                <a href="https://www.dietaryguidelines.gov/sites/default/files/2024-12/Part%20D_Ch%202_Dietary%20Patterns_FINAL_508.pdf">
                  Scientific Report of the 2025 Dietary Guidelines Advisory
                  Committee, Part D, Chapter 2: Dietary Patterns
                </a>
                <p>
                  Used for the definition and influences of dietary patterns.
                  Limitation: an advisory report submitted before the final
                  policy. We did not use its reviews of health outcomes.
                </p>
              </li>
              <li id="source-2">
                <a href="https://www.realfood.gov/documents/DGA.pdf">
                  Dietary Guidelines for Americans, 2025–2030
                </a>
                <p>
                  U.S. Department of Health and Human Services and U.S.
                  Department of Agriculture. Used for current policy categories
                  and its statement that individual calorie needs vary.
                  Limitation: a brief population policy document, not an
                  individualized plan or a test of this guide&apos;s approach.
                </p>
              </li>
              <li id="source-3">
                <a href="https://www.dietaryguidelines.gov/2025-advisory-committee-report/food-pattern-modeling">
                  Food Pattern Modeling for the 2025 Advisory Committee Report
                </a>
                <p>
                  DietaryGuidelines.gov. Used to describe the modeling method,
                  its protocols, and its questions. Limitation: models can
                  illustrate nutrient implications but do not prescribe an
                  individual meal or prove a health outcome.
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
              The approach and the examples are our own interpretation, built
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
