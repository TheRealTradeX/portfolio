import Image from "next/image";
import Link from "next/link";
import { Children, isValidElement, type ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { SkipLink } from "@/components/SkipLink";
import type { VisualAsset } from "@/types/content";

const WIDE = "(min-width: 1600px) 1440px, 90vw";

/** A screenshot in a hairline browser frame. */
export function BrowserFrame({
  image,
  sizes = WIDE,
  priority,
}: {
  image: VisualAsset;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className="frame">
      <div className="frame-bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}

/** A phone screenshot in a plain bezel. */
export function PhoneFrame({
  image,
  sizes = "(min-width: 1024px) 300px, 50vw",
  priority,
}: {
  image: VisualAsset;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className="phone">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}

/**
 * Wraps a frame in a link to the full-size file. ImageZoom opens it in a
 * dialog; without JavaScript the link still shows the image.
 */
function Zoomable({ src, children }: { src: string; children: ReactNode }) {
  return (
    <a href={src} data-zoom className="frame-link block cursor-zoom-in">
      {children}
    </a>
  );
}

function Caption({ title, children }: { title?: string; children?: ReactNode }) {
  if (!title && !children) return null;
  return (
    <figcaption className="mt-3 max-w-[72ch] text-[15px] leading-relaxed text-ink-muted">
      {title && <span className="text-ink-secondary">{title}.</span>}{" "}
      {children}
    </figcaption>
  );
}

const figureGap = "mt-[clamp(40px,6vw,72px)]";

/** One full-width screenshot with a caption. */
export function Shot({
  image,
  title,
  children,
  priority,
}: {
  image: VisualAsset;
  title?: string;
  children?: ReactNode;
  priority?: boolean;
}) {
  return (
    <figure className={figureGap}>
      <Zoomable src={image.src}>
        <BrowserFrame image={image} priority={priority} />
      </Zoomable>
      <Caption title={title}>{children}</Caption>
    </figure>
  );
}

/** Two screenshots side by side. Stacks on small screens. */
export function ShotPair({
  items,
}: {
  items: { image: VisualAsset; title: string; caption: ReactNode }[];
}) {
  return (
    <div className={`${figureGap} grid gap-x-6 gap-y-10 lg:grid-cols-2`}>
      {items.map((item) => (
        <figure key={item.image.src}>
          <Zoomable src={item.image.src}>
            <BrowserFrame
              image={item.image}
              sizes="(min-width: 1024px) 640px, 100vw"
            />
          </Zoomable>
          <Caption title={item.title}>{item.caption}</Caption>
        </figure>
      ))}
    </div>
  );
}

/** A desktop screen beside its phone view, aligned to the same height. */
export function ShotWithPhone({
  image,
  phone,
  title,
  children,
}: {
  image: VisualAsset;
  phone: VisualAsset;
  title?: string;
  children?: ReactNode;
}) {
  return (
    <figure className={figureGap}>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,16.5rem)]">
        <Zoomable src={image.src}>
          <BrowserFrame
            image={image}
            sizes="(min-width: 1024px) 990px, 100vw"
          />
        </Zoomable>
        <div className="mx-auto w-full max-w-[16.5rem]">
          <Zoomable src={phone.src}>
            <PhoneFrame image={phone} sizes="264px" />
          </Zoomable>
        </div>
      </div>
      <Caption title={title}>{children}</Caption>
    </figure>
  );
}

/** A row of phones. Two per row on phones. */
export function PhoneRow({
  images,
  columns = 4,
  linked,
  priority,
}: {
  images: VisualAsset[];
  columns?: 3 | 4;
  linked?: boolean;
  priority?: boolean;
}) {
  return (
    <div
      className={`grid grid-cols-2 gap-4 sm:gap-6 ${columns === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}
    >
      {images.map((image, i) => {
        const frame = <PhoneFrame image={image} priority={priority && i === 0} />;
        return (
          <div key={image.src} className="min-w-0">
            {linked ? <Zoomable src={image.src}>{frame}</Zoomable> : frame}
          </div>
        );
      })}
    </div>
  );
}

/** A captioned row of phones that open at full size. */
export function Phones({
  images,
  title,
  children,
  priority,
}: {
  images: VisualAsset[];
  title?: string;
  children?: ReactNode;
  priority?: boolean;
}) {
  return (
    <figure className={figureGap}>
      <PhoneRow images={images} linked priority={priority} />
      <Caption title={title}>{children}</Caption>
    </figure>
  );
}

/* Case-study page ─────────────────────────────────────────────── */

export function CaseStudy({
  next,
  children,
}: {
  next?: { href: string; name: string };
  children: ReactNode;
}) {
  const sections = Children.toArray(children).filter(
    (child): child is React.ReactElement<{ id: string; title: string }> => isValidElement(child) && child.type === Section,
  );

  return (
    <>
      <SkipLink />
      <SiteNav current="/work" />
      <main id="main" className="wrap pb-16">
        <Link className="link mt-10 inline-block text-[15px]" href="/work">← All work</Link>
        {Children.toArray(children).slice(0, 1)}
        <nav className="flex flex-wrap gap-x-6 gap-y-1 border-y border-edge py-3 text-[15px]" aria-label="On this page">
          {sections.map((section) => (
            <a className="py-2 text-ink-secondary hover:text-accent" key={section.props.id} href={`#${section.props.id}`}>
              {section.props.title}
            </a>
          ))}
        </nav>
        {Children.toArray(children).slice(1)}
        {next && (
          <p className="mt-[clamp(64px,9vw,112px)] border-t border-edge pt-8 text-[clamp(1.25rem,2.4vw,1.5rem)] font-medium tracking-tight">
            <Link href={next.href} className="hover:text-accent-bright">
              Next: {next.name} →
            </Link>
          </p>
        )}
      </main>
      <SiteFooter />
    </>
  );
}

export function Intro({
  title,
  lede,
  facts,
}: {
  title: string;
  lede: string;
  facts: { label: string; value: ReactNode }[];
}) {
  return (
    <header className="py-[clamp(28px,4vw,56px)]">
      <h1 className="text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] font-medium tracking-[-0.055em]">
        {title}
      </h1>
      <p className="mt-5 max-w-[42rem] text-[clamp(1.2rem,2.2vw,1.5rem)] leading-[1.4] tracking-[-0.01em] text-ink-secondary">
        {lede}
      </p>
      <dl className="mt-10 grid gap-x-10 gap-y-5 text-[15px] leading-snug sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="mb-2 font-mono text-sm text-accent">{fact.label}</dt>
            <dd className="mt-1 text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

/** Section title in the left column, text in the right. */
export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="mt-[var(--space)] grid gap-x-12 gap-y-5 border-t border-edge pt-8 lg:grid-cols-[5fr_7fr]"
    >
      <h2
        id={`${id}-h`}
        className="text-[clamp(26px,2.5vw,38px)] leading-tight font-medium tracking-[-0.04em]"
      >
        {title}
      </h2>
      <div className="max-w-[68ch] space-y-5 text-ink-secondary [&_strong]:font-medium [&_strong]:text-ink">
        {children}
      </div>
    </section>
  );
}

/** One engineering decision or challenge: a heading and a short paragraph. */
export function Note({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="[&+&]:mt-8">
      <h3 className="text-[17px] font-medium text-ink">{title}</h3>
      <div className="mt-1.5 space-y-3">{children}</div>
    </div>
  );
}

/** An ordered path through a system, read left to right. */
export function Flow({
  steps,
  title,
  children,
}: {
  steps: { name: string; detail: string }[];
  title?: string;
  children?: ReactNode;
}) {
  const columns =
    steps.length >= 5 ? "lg:grid-cols-5" : steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  return (
    <figure className={figureGap}>
      <ol
        className={`grid gap-px overflow-hidden rounded-[var(--radius-frame)] border border-edge bg-edge sm:grid-cols-2 ${columns}`}
      >
        {steps.map((step, i) => (
          <li key={step.name} className="bg-background p-5">
            <p className="text-[15px] text-ink-muted">Step {i + 1}</p>
            <p className="mt-2 text-[17px] leading-snug font-medium text-ink">
              {step.name}
            </p>
            <p className="mt-1.5 text-[15px] leading-snug text-ink-secondary">
              {step.detail}
            </p>
          </li>
        ))}
      </ol>
      <Caption title={title}>{children}</Caption>
    </figure>
  );
}

/** The honest state of a product, one row per level of readiness. */
export function StateTable({
  rows,
}: {
  rows: { label: string; detail: ReactNode }[];
}) {
  return (
    <table className="w-full border-collapse text-left">
      <tbody>
        {rows.map((row) => (
          <tr key={row.label} className="border-t border-edge last:border-b">
            <th
              scope="row"
              className="w-[38%] py-3.5 pr-5 align-top text-[15px] leading-snug font-medium text-ink"
            >
              {row.label}
            </th>
            <td className="py-3.5 align-top text-[15px] leading-snug text-ink-secondary">
              {row.detail}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
