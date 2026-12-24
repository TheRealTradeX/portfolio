import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import {
  BrowserFrame,
  Flow,
  Intro,
  Note,
  PhoneFrame,
  PhoneRow,
  Phones,
  Section,
  Shot,
  ShotPair,
  ShotWithPhone,
  StateTable,
} from "./product";
import type { VisualAsset } from "@/types/content";

const desktop: VisualAsset = {
  src: "/work/resolveos/command-center.webp",
  alt: "Command Center with approvals and settlement queues",
  width: 2880,
  height: 1920,
};

const phone: VisualAsset = {
  src: "/work/plate/plan.webp",
  alt: "PLATE weekly plan with the budget and first dinner",
  width: 1179,
  height: 2556,
};

describe("frames", () => {
  it("renders the image with its alt text and dimensions", () => {
    const html = renderToStaticMarkup(<BrowserFrame image={desktop} />);
    expect(html).toContain(`alt="${desktop.alt}"`);
    expect(html).toContain('width="2880"');
    expect(html).toContain('aria-hidden="true"');
  });

  it("phone frames keep the native screen dimensions", () => {
    const html = renderToStaticMarkup(<PhoneFrame image={phone} />);
    expect(html).toContain('class="phone"');
    expect(html).toContain('height="2556"');
  });
});

describe("figures", () => {
  it("a shot links to the full-size file and captions the product state", () => {
    const html = renderToStaticMarkup(
      <Shot image={desktop} title="Command Center">
        Staging demo with fictional data.
      </Shot>,
    );
    expect(html).toContain("<figure");
    expect(html).toContain("<figcaption");
    expect(html).toContain("data-zoom");
    expect(html).toContain(`href="${desktop.src}"`);
    expect(html).toContain("Staging demo with fictional data.");
  });

  it("a pair renders two captioned figures", () => {
    const html = renderToStaticMarkup(
      <ShotPair
        items={[
          { image: desktop, title: "One", caption: "First." },
          { image: { ...desktop, src: "/two.webp" }, title: "Two", caption: "Second." },
        ]}
      />,
    );
    expect(html.match(/<figure/g)).toHaveLength(2);
  });

  it("a desktop and phone pair shares one caption", () => {
    const html = renderToStaticMarkup(
      <ShotWithPhone image={desktop} phone={phone} title="Home" />,
    );
    expect(html.match(/<figure/g)).toHaveLength(1);
    expect(html.match(/<img/g)).toHaveLength(2);
  });

  it("a captioned phone row zooms, and a bare row can sit inside a link", () => {
    expect(renderToStaticMarkup(<Phones images={[phone]} />)).toContain("data-zoom");
    expect(renderToStaticMarkup(<PhoneRow images={[phone]} />)).not.toContain("data-zoom");
  });

  it("the flow is an ordered list", () => {
    const html = renderToStaticMarkup(
      <Flow
        steps={[
          { name: "Browser", detail: "Calls a command." },
          { name: "Database", detail: "Runs it." },
        ]}
      />,
    );
    expect(html).toContain("<ol");
    expect(html.match(/<li/g)).toHaveLength(2);
  });
});

describe("case-study structure", () => {
  it("the intro has one h1 and a definition list of facts", () => {
    const html = renderToStaticMarkup(
      <Intro
        title="ResolveOS"
        lede="A recovery CRM."
        facts={[{ label: "Role", value: "Founder and engineer" }]}
      />,
    );
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toContain("<dl");
    expect(html).toContain("<dt");
  });

  it("sections label themselves with an h2 and notes use h3", () => {
    const html = renderToStaticMarkup(
      <Section id="decisions" title="Decisions">
        <Note title="One stack per firm">
          <p>Body.</p>
        </Note>
      </Section>,
    );
    expect(html).toContain('aria-labelledby="decisions-h"');
    expect(html).toContain("<h2");
    expect(html).toContain("<h3");
  });

  it("the state table uses row headers", () => {
    const html = renderToStaticMarkup(
      <StateTable rows={[{ label: "In production", detail: "Accounts." }]} />,
    );
    expect(html).toContain('scope="row"');
  });
});
