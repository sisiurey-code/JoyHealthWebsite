"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { productStoreLinkPath, STORE_LINK_REL } from "../lib/reps";
import { SUPPLEMENT_PRODUCTS } from "../lib/supplements";
import {
  responsiveProductSources,
  USANA_PRODUCT_IMAGES,
  type ProductImage,
} from "../lib/usana";

type ProductCardProps = Readonly<{
  name: string;
  /** The product's own page, with its label as text. */
  href: string;
  title?: ReactNode;
  label: string;
  product: ProductImage;
  facts: ProductImage;
  children: ReactNode;
  fit?: ReactNode;
  featured?: boolean;
  editorPick?: boolean;
  compactTitle?: boolean;
}>;

const cardImageSizes =
  "(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 400px";
const featuredImageSizes = "(max-width: 760px) 100vw, 480px";

function ProductPhoto({
  image,
  sizes = cardImageSizes,
}: Readonly<{ image: ProductImage; sizes?: string }>) {
  return (
    <figure className="usana-product-figure">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        srcSet={responsiveProductSources(image)}
        sizes={sizes}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}

function LabelPhoto({
  image,
  name,
  sizes = cardImageSizes,
}: Readonly<{ image: ProductImage; name: string; sizes?: string }>) {
  return (
    <figure className="usana-label-figure">
      {/* Never wider than the native file, so label text stays crisp. */}
      <a
        href={image.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open the full-size Supplement Facts label for ${name}`}
        style={{ maxWidth: image.width }}
      >
        {/* The native-resolution file also opens directly for close inspection. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          srcSet={responsiveProductSources(image)}
          sizes={sizes}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
        />
      </a>
      <figcaption>Select the label to open it at full size</figcaption>
    </figure>
  );
}

function ProductCard({
  name,
  href,
  title,
  label,
  product,
  facts,
  children,
  fit,
  featured = false,
  editorPick = false,
  compactTitle = false,
}: ProductCardProps) {
  const [showLabel, setShowLabel] = useState(false);
  const sizes = featured ? featuredImageSizes : cardImageSizes;

  function toggle() {
    setShowLabel((current) => !current);
  }

  const className = [
    "usana-product-card",
    featured ? "is-featured" : "",
    editorPick ? "is-editor-pick" : "",
    compactTitle ? "has-compact-title" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    // The labeled toggle button is the keyboard equivalent; the article click
    // handler makes the remaining card surface a convenient pointer target.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <article
      className={className}
      data-state={showLabel ? "label" : "overview"}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("a, button")) return;
        toggle();
      }}
    >
      <div
        className={`usana-product-face usana-product-overview${showLabel ? "" : " is-active"}`}
        aria-hidden={showLabel}
      >
        <ProductPhoto image={product} sizes={sizes} />
        <div className="usana-product-details">
          <p className="usana-product-label">{label}</p>
          <h3>{title ?? name}</h3>
          <div className="usana-product-copy">{children}</div>
          {fit ? <p className="usana-product-fit">{fit}</p> : null}
          <Link className="usana-product-page-link" href={href}>
            {name}: full label as text <span aria-hidden="true">→</span>
          </Link>
          <a
            className="usana-product-page-link usana-product-store-link"
            href={productStoreLinkPath(href)}
            rel={STORE_LINK_REL}
          >
            {name}: price on the store <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div
        className={`usana-product-face usana-product-media${showLabel ? " is-active" : ""}`}
        aria-hidden={!showLabel}
      >
        <LabelPhoto image={facts} name={name} sizes={sizes} />
      </div>

      <button
        className="usana-product-state-control"
        type="button"
        onClick={toggle}
        aria-pressed={showLabel}
        aria-label={
          showLabel
            ? `Showing the Supplement Facts label for ${name}. Show the overview.`
            : `Showing the overview for ${name}. Show the Supplement Facts label.`
        }
      >
        <span>{showLabel ? "Overview" : "Supplement Facts"}</span>
        <span className="usana-product-state-icon" aria-hidden="true">
          {showLabel ? "←" : "→"}
        </span>
      </button>
    </article>
  );
}

const products = USANA_PRODUCT_IMAGES;

const pageFor = (key: (typeof SUPPLEMENT_PRODUCTS)[number]["key"]) =>
  SUPPLEMENT_PRODUCTS.find((product) => product.key === key)!.path;

export function UsanaProductCards() {
  return (
    <div className="usana-product-grid">
      <ProductCard
        name="CellSentials"
        label="Flagship foundation"
        featured
        href={pageFor("cellsentials")}
        {...products.cellsentials}
        fit={
          <>
            Check what the two bottles already cover before you add a narrower
            formula.
          </>
        }
      >
        <p>
          Core Minerals and Vita-Antioxidant are the two bottles in USANA&apos;s
          flagship daily system. The company&apos;s 2026 filing names
          Essentials/CellSentials as a key product, and USANA reports a 2026
          ConsumerLab seal for label accuracy, purity, and potency.
          <a className="citation" href="#usana-source-4" aria-label="Source 4">[4]</a>
          <a className="citation" href="#usana-source-5" aria-label="Source 5">[5]</a>
        </p>
      </ProductCard>

      <ProductCard
        name="HealthPak"
        label="Flagship convenience"
        featured
        href={pageFor("healthpak")}
        {...products.healthpak}
        fit={
          <>
            HealthPak saves you the daily sorting. CellSentials alone leaves
            more room to add only what you want.
          </>
        }
      >
        <p>
          HealthPak puts CellSentials, MagneCal D, and the CellSentials Booster
          together in daily packets. You give up some flexibility for the
          convenience of a wider preset stack.
          <a className="citation" href="#usana-source-6" aria-label="Source 6">[6]</a>
        </p>
      </ProductCard>

      <ProductCard name="Procosa" label="Focused formula" href={pageFor("procosa")}
        {...products.procosa}>
        <p>
          Procosa is built around vegetarian glucosamine, vitamin C, and
          curcumin. Read the serving size and the other ingredients before you
          compare it with single-ingredient options.
          <a className="citation" href="#usana-source-6" aria-label="Source 6">[6]</a>
        </p>
      </ProductCard>

      <ProductCard name="BiOmega" label="Omega-3 format" href={pageFor("biomega")}
        {...products.biomega}>
        <p>
          BiOmega is a fish-oil product with concentrated omega-3 fatty acids
          and vitamin D. It is also one of the finished products named in the
          current NSF listing, which covers only the products and scope it
          names.
          <a className="citation" href="#usana-source-2" aria-label="Source 2">[2]</a>
          <a className="citation" href="#usana-source-6" aria-label="Source 6">[6]</a>
        </p>
      </ProductCard>

      <ProductCard name="MagneCal D" label="Mineral combination" href={pageFor("magnecal")}
        {...products.magnecal}>
        <p>
          MagneCal D combines calcium, magnesium, vitamin D, and boron in one
          formula. USANA reports that ConsumerLab testing found the claimed amounts and
          checked purity, label accuracy, and disintegration.
          <a className="citation" href="#usana-source-7" aria-label="Source 7">[7]</a>
        </p>
      </ProductCard>

      <ProductCard
        name="CoQuinone"
        label="Joy Health pick"
        editorPick
        href={pageFor("coquinone")}
        {...products.coquinone}
        fit={
          <>
            Its short label makes it easier to spot overlap, or an ingredient
            you avoid.
          </>
        }
      >
        <p>
          The U.S. CoQuinone 30 label is short: coenzyme Q10 and alpha-lipoic
          acid. It also lists soy and gelatin, and neither active ingredient has
          an established Daily Value.
          <a className="citation" href="#usana-source-8" aria-label="Source 8">[8]</a>
        </p>
      </ProductCard>

      <ProductCard
        name="Clear Protein + Creatine"
        title={
          <>
            <span className="usana-title-lock">Clear Protein</span> + Creatine
          </>
        }
        label="Joy Health pick"
        editorPick
        compactTitle
        href={pageFor("clearProtein")}
        {...products.clearProtein}
        fit={
          <>
            It saves real shelf space if protein, creatine, and electrolytes are
            already part of your routine.
          </>
        }
      >
        <p>
          One 50-calorie serving combines 10 g of clear whey protein isolate,
          5 g of creatine monohydrate, and more than 600 mg of electrolytes. It
          comes in Twisted Citrus and Green Apple, in bags or single-serve
          packets.
          <a className="citation" href="#usana-source-9" aria-label="Source 9">[9]</a>
        </p>
      </ProductCard>

      <ProductCard
        name="Core Aminos"
        title={<span className="usana-title-lock">Core Aminos</span>}
        label="Joy Health pick"
        editorPick
        compactTitle
        href={pageFor("coreAminos")}
        {...products.coreAminos}
        fit={
          <>
            Check that you want both parts of the formula, then compare the
            serving with simpler amino-acid products.
          </>
        }
      >
        <p>
          Core Aminos is a lemonade-flavored drink mix that combines essential
          amino acids with HMB. USANA introduced it in 2025 as part of its
          active-nutrition expansion.
          <a className="citation" href="#usana-source-10" aria-label="Source 10">[10]</a>
        </p>
      </ProductCard>
    </div>
  );
}
