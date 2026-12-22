import type { Metadata } from "next";
import Link from "next/link";
import { Citation } from "../../components/citation";
import { GuideBreadcrumbs } from "../../components/guide-breadcrumbs";
import { GuideContents } from "../../components/guide-contents";
import { JsonLd } from "../../components/json-ld";
import { LastUpdated } from "../../components/last-updated";
import { RelatedGuides } from "../../components/related-guides";
import { SourceList, type Source } from "../../components/source-list";
import { OLDER_ADULT_PROTEIN_GUIDE } from "../../lib/publications";
import {
  buildArticleJsonLd,
  buildGuideBreadcrumbJsonLd,
  buildGuideMetadata,
} from "../../lib/seo";
import { USANA_CLEAR_PROTEIN_LAUNCH } from "../../lib/supplement-sources";

const guide = OLDER_ADULT_PROTEIN_GUIDE;
const { title } = guide;

export const metadata: Metadata = buildGuideMetadata(guide);

const breadcrumbJsonLd = buildGuideBreadcrumbJsonLd(guide);

const sources: readonly Source[] = [
  {
    title: "Protein intake and exercise for optimal muscle function with aging: Recommendations from the ESPEN Expert Group",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4208946/",
    publisher: "Deutz NEP et al., Clinical Nutrition, 2014",
    note: "Read for its recommendations, the RDA it compares them with, and its kidney guidance. Limitation: expert consensus from a 2013 workshop, not a trial. We found no conflict statement in the version we read.",
  },
  {
    title: "Evidence-based recommendations for optimal dietary protein intake in older people: a position paper from the PROT-AGE Study Group",
    url: "https://doi.org/10.1016/j.jamda.2013.05.021",
    publisher: "Bauer J et al., Journal of the American Medical Directors Association, 2013",
    note: "Abstract only. Used for the daily range it advises after 65 and its exception for severe kidney disease. Expert consensus. Its database record lists funding from Shire, Novartis, and Pfizer.",
  },
  {
    title: "Dietary Guidelines for Americans, 2025–2030",
    url: "https://www.realfood.gov/documents/DGA.pdf",
    publisher: "U.S. Department of Health and Human Services and U.S. Department of Agriculture",
    note: "Used for the protein serving goal and the section on older adults. Limitation: federal population policy, not a personal prescription.",
  },
  {
    title: "Systematic review and meta-analysis of protein intake to support muscle mass and function in healthy adults",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8978023/",
    publisher: "Nunes EA et al., Journal of Cachexia, Sarcopenia and Muscle, 2022",
    note: "Abstract, results on age, and disclosures read. Used for protein with resistance exercise at 65 and older. Conflicts: funded through ILSI Europe, whose task force has food-industry members. Three authors work for Abbott Nutrition, International Flavors & Fragrances, and Givaudan, and several others disclose dairy, beef, or nutrition-company funding.",
  },
  {
    title: "Effect of Protein Intake on Lean Body Mass in Functionally Limited Older Men: A Randomized Clinical Trial",
    url: "https://doi.org/10.1001/jamainternmed.2018.0008",
    publisher: "Bhasin S et al., JAMA Internal Medicine, 2018",
    note: "Abstract, funding, and disclosures read. Used for the comparison of 0.8 with 1.3 g/kg a day. Conflicts: Abbott Laboratories, Bariatrix Nutrition, and the National Dairy Council provided the supplements, and authors disclose dairy, egg, beef, and beverage-industry ties. Limitation: 92 men with physical limitations, over six months.",
  },
  {
    title: "Effects of protein supplementation on muscle mass, muscle strength, and physical performance in older adults with physical inactivity: a systematic review and meta-analysis",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11978179/",
    publisher: "Zhang L, Liu G, Huang X, He F. BMC Geriatrics, 2025",
    note: "Abstract, eligibility rules, and conclusions read. Used for inactive adults 60 and older. The authors declare no competing interests. Limitation: only six trials, and the review counts amino acids and HMB as well as protein.",
  },
  {
    title: "Effects of resistance training combined with creatine supplementation on muscle strength, physical function, and muscle mass in older adults: a systematic review and three-level meta-analysis",
    url: "https://doi.org/10.3389/fnut.2026.1919884",
    publisher: "Yao L, Yang D, Gao J. Frontiers in Nutrition, 2026",
    note: "Abstract only; it does not state conflicts. Used for creatine with training at 60 and older. Limitation: 11 trials in generally healthy older adults; the authors say not to extend the findings to frail people.",
  },
  {
    title: "Older Adult Activity: An Overview",
    url: "https://www.cdc.gov/physical-activity-basics/guidelines/older-adults.html",
    publisher: "U.S. Centers for Disease Control and Prevention, December 4, 2025",
    note: "Used for the weekly activity recommendations at 65 and older.",
  },
  USANA_CLEAR_PROTEIN_LAUNCH,
  {
    title: "Healthy Eating for Adults with Chronic Kidney Disease",
    url: "https://www.niddk.nih.gov/health-information/kidney-disease/chronic-kidney-disease-ckd/healthy-eating-adults-chronic-kidney-disease",
    publisher: "NIH National Institute of Diabetes and Digestive and Kidney Diseases",
    note: "Used for how protein needs change with kidney disease and dialysis.",
  },
];

const articleJsonLd = buildArticleJsonLd(guide, sources);

/** Grams a day by body weight: weight in kilograms times each reference, rounded. */
const POUNDS_PER_KILOGRAM = 2.20462;
const weights = [120, 150, 180, 210] as const;
const grams = (pounds: number, perKilogram: number) =>
  Math.round((pounds / POUNDS_PER_KILOGRAM) * perKilogram);

export default function OlderAdultProteinGuide() {
  return (
    <main id="main-content">
      <article className="guide-article">
        <header className="guide-intro">
          <GuideBreadcrumbs guide={guide} />
          <p className="eyebrow">Nutrition guide</p>
          <h1>{title}</h1>
          <p className="guide-dek">
            The standard allowance is 0.8 g of protein per kilogram of body
            weight a day at every adult age, but a European expert group
            advises healthy older people to get at least 1.0 to 1.2 g.
            <Citation source={1} /> For someone who weighs 150 pounds, that is
            the difference between about 54 g and 68 to 82 g a day. The
            evidence for strength exercise is clearer than the evidence for
            extra protein. People with kidney
            disease need their own number from their care team.
          </p>
          <div className="guide-meta" role="group" aria-label="Article details"><p>Prepared by <strong>Joy Health</strong></p><LastUpdated page={guide} /></div>
        </header>

        <GuideContents />

        <section className="guide-section" aria-labelledby="meaning-title">
          <h2 id="meaning-title">How many grams of protein is that a day?</h2>
          <div className="guide-copy">
            <p>
              Three references are in use, and they answer different questions.
              The Recommended Dietary Allowance, 0.8 g per kilogram, is the
              same for healthy adults of all ages.
              <Citation source={1} /> Two expert groups that looked at aging
              advise at least 1.0 to 1.2 g per kilogram for people older than
              65. They share several members, so they are not fully independent.
              <Citation source={1} /><Citation source={2} /> The current U.S.
              dietary guidelines set a goal of 1.2 to 1.6 g per kilogram for
              the general population, adjusted to calorie needs.
              <Citation source={3} /> For the early 60s, only the first and
              last of these apply.
            </p>
            <div className="facts-table-wrap">
              <table className="facts-table">
                <caption>Protein a day by body weight, calculated from each reference</caption>
                <thead>
                  <tr>
                    <th scope="col">Body weight</th>
                    <th scope="col">Standard allowance, 0.8 g/kg</th>
                    <th scope="col">Expert groups after 65, 1.0 to 1.2 g/kg</th>
                    <th scope="col">U.S. guidelines, 1.2 to 1.6 g/kg</th>
                  </tr>
                </thead>
                <tbody>
                  {weights.map((pounds) => (
                    <tr key={pounds}>
                      <th scope="row">{`${pounds} lb`}</th>
                      <td>{`${grams(pounds, 0.8)} g`}</td>
                      <td>{`${grams(pounds, 1.0)} to ${grams(pounds, 1.2)} g`}</td>
                      <td>{`${grams(pounds, 1.2)} to ${grams(pounds, 1.6)} g`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Why advise more with age? Older muscle can respond less to the
              same amount of protein, which the expert group calls anabolic
              resistance.
              <Citation source={1} /> The dietary guidelines make a related
              point about food: some older adults need fewer calories but the
              same or more protein, vitamin B12, vitamin D, and calcium.
              <Citation source={3} />
            </p>
            <aside className="key-point" aria-label="Key point"><strong>These are reference ranges, not a prescription.</strong> The table multiplies body weight by each published figure. It does not account for illness, kidney function, or appetite.</aside>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="evidence-title">
          <h2 id="evidence-title">Does eating more protein keep you strong?</h2>
          <div className="guide-copy">
            <p>
              Extra protein by itself did not build muscle in the studies of
              older adults we read. Alongside strength exercise, the added gain
              at this age is small and uncertain.
            </p>
            <dl className="label-terms">
              <div>
                <dt>With strength exercise</dt>
                <dd>
                  A 2022 analysis of 74 trials in healthy adults found that
                  extra protein added a small amount of lean mass in people
                  doing resistance exercise. At 65 and older, the overall gain
                  was not statistically significant. It was significant at
                  about 1.2 to 1.6 g per kilogram a day, but that result
                  depended on one trial, and the authors say the exercise
                  itself may explain most of it. The effect on everyday
                  physical function was minimal.
                  <Citation source={4} />
                </dd>
              </div>
              <div>
                <dt>More protein by itself</dt>
                <dd>
                  In a six-month trial, 92 men aged 65 and older with physical
                  limitations ate either 0.8 or 1.3 g per kilogram a day. Lean
                  mass, strength, and walking speed did not differ between the
                  two amounts, whether or not the men also received
                  testosterone.
                  <Citation source={5} />
                </dd>
              </div>
              <div>
                <dt>Older adults who are inactive</dt>
                <dd>
                  A 2025 review of six trials found no significant effect of
                  protein supplements on lean mass in adults who were inactive,
                  including those who began a training program during the study.
                  Results for strength and physical performance were mixed.
                  <Citation source={6} />
                </dd>
              </div>
              <div>
                <dt>Creatine with training</dt>
                <dd>
                  In generally healthy adults 60 and older, creatine added a
                  small strength gain to resistance training. Effects on muscle mass and physical
                  function were not statistically significant.
                  <Citation source={7} /> The{" "}
                  <Link href="/nutrition/creatine">creatine guide</Link> covers
                  kidney tests and who should ask first.
                </dd>
              </div>
            </dl>
            <p className="usana-interpretation">
              <strong>Joy Health interpretation:</strong> the expert groups
              recommend more protein than the trials can fully justify. We read
              the higher range as a reasonable target to discuss, and the
              exercise as the part with clearer support.
            </p>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="use-title">
          <h2 id="use-title">How to close the gap, starting with food</h2>
          <div className="guide-copy">
            <ol className="reading-steps">
              <li>
                <h3>Find the row in the table.</h3>
                <p>Use current body weight. If weight has changed a lot without trying, ask a doctor before choosing a target.</p>
              </li>
              <li>
                <h3>Add up one ordinary day.</h3>
                <p>Write down the protein grams on the labels of what you actually eat. The <Link href="/nutrition/reading-food-labels">food label guide</Link> shows where to look, and the <Link href="/nutrition/protein-and-fiber">protein and fiber guide</Link> covers foods that supply it.</p>
              </li>
              <li>
                <h3>Look for the lightest meal.</h3>
                <p>Our suggestion: if one meal has very little protein, add a food you already like there first. The guidelines name eggs, poultry, seafood, meat, dairy, beans, lentils, nuts, seeds, and soy.<Citation source={3} /></p>
              </li>
              <li>
                <h3>Put strength work in the week.</h3>
                <p>At 65 and older, CDC advises muscle-strengthening activity on at least 2 days a week, balance activities, and 150 minutes of moderate aerobic activity. It adds that some activity is better than none when that is out of reach.<Citation source={8} /></p>
              </li>
              <li>
                <h3>Consider a powder last.</h3>
                <p>A drink may help when chewing, appetite, or cooking is the obstacle. Compare grams per serving with the gap you found. When food falls short, the federal guidelines say supplements may be needed under medical supervision.<Citation source={3} /></p>
              </li>
            </ol>
            <div className="worked-example">
              <p className="eyebrow">Worked example: what one serving covers</p>
              <p>
                USANA&apos;s Clear Protein + Creatine Mix, one of the products
                on this site, lists 10 g of protein per serving. For a
                150-pound person aiming for {grams(150, 1.0)} to{" "}
                {grams(150, 1.2)} g a day, that is roughly an eighth to a
                seventh of the total, so meals still do most of the work. USANA
                says each serving also has 5 g of creatine, an amount the label
                does not state.
                <Citation source={9} /> The{" "}
                <Link href="/supplements/clear-protein-creatine">Clear Protein + Creatine page</Link>{" "}
                has the full panel, including sodium and the milk allergen.
                With kidney disease, ask first: a serving also has 200 mg of
                potassium, and creatine can affect a common kidney test.
              </p>
              <p>Read this as a label exercise, not a ranking.</p>
            </div>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="limits-title">
          <h2 id="limits-title">Who should ask before eating more protein?</h2>
          <div className="guide-copy">
            <dl className="label-terms">
              <div>
                <dt>Kidney disease</dt>
                <dd>
                  Some people with chronic kidney disease may need moderate
                  amounts of protein, while too little can lead to
                  malnutrition, and people on dialysis may need more. NIH
                  advises settling the amount with a dietitian or health care
                  professional.
                  <Citation source={10} /> The expert group considers standard
                  protein intake safe for older adults whose kidneys are
                  healthy or only mildly impaired. With moderate disease, it
                  leaves the amount to a physician&apos;s judgment, and with
                  severe disease a lower intake is usual.
                  <Citation source={1} /> The second group also makes an
                  exception for severe kidney disease in people who are not on
                  dialysis.
                  <Citation source={2} />
                </dd>
              </div>
              <div>
                <dt>Illness or poor appetite</dt>
                <dd>
                  The same group advises 1.2 to 1.5 g per kilogram for older
                  people who are malnourished, or at risk of it, because of
                  illness.
                  <Citation source={1} /> That is a reason to involve a
                  doctor or dietitian, not to work it out alone.
                </dd>
              </div>
              <div>
                <dt>Trouble swallowing</dt>
                <dd>
                  Food and drink textures may need to change. Ask the care team
                  before adding a shake or a new food.
                </dd>
              </div>
              <div>
                <dt>Regular medicines</dt>
                <dd>
                  Protein products can carry minerals and other ingredients. The{" "}
                  <Link href="/nutrition/supplements-and-medicines">supplements and medicines guide</Link>{" "}
                  covers what to check.
                </dd>
              </div>
            </dl>
            <ul className="limit-list">
              <li>The trials mostly enrolled people healthy enough to take part, so they say less about frail adults or those with several conditions.</li>
              <li>This guide does not set a target for you or for someone you care for.</li>
              <li>It does not cover protein needs after surgery, during cancer treatment, or with a wound.</li>
            </ul>
          </div>
        </section>

        <section className="guide-section" aria-labelledby="sources-title">
          <h2 id="sources-title">Sources we read</h2>
          <div className="guide-copy">
            <p>
              Each note
              says how much of the source we read and names the conflicts we
              could see.
            </p>
            <SourceList sources={sources} />
          </div>
        </section>

        <RelatedGuides guide={guide} />

        <section className="guide-provenance" aria-labelledby="about-title"><div><p className="eyebrow">About this guide</p><h2 id="about-title">Prepared by Joy Health</h2></div><div><p>Joy Health is an educational publisher, not a medical practice. The table is our arithmetic from published reference values. No external clinical reviewer participated.</p><Link href="/standards">Read our editorial standards</Link></div></section>
        <aside className="medical-note" aria-label="Medical information notice"><strong>Medical information notice:</strong> Joy Health offers general education, not medical advice, diagnosis, or treatment. Seek qualified care for personal medical questions and urgent help for emergencies.</aside>
      </article>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
    </main>
  );
}
