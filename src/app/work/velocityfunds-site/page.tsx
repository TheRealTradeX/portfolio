import {
  CaseStudy,
  Intro,
  Note,
  Section,
  Shot,
  ShotWithPhone,
} from "@/components/product";
import type { VisualAsset } from "@/types/content";
import { pageMetadata } from "@/lib/metadata";

const description =
  "The public launch site for Velocity Funds, with a scroll-driven product story, CRM-connected lead capture, and consent-gated analytics.";

export const metadata = pageMetadata({
  title: "velocityfunds.io",
  description,
  path: "/work/velocityfunds-site",
});

const images = {
  home: {
    src: "/work/velocityfunds-site/homepage-overview.webp",
    alt: "velocityfunds.io homepage with the Velocity Funds wordmark, launch headline, evaluation call to action, and the first-party cookie consent prompt",
    width: 1600,
    height: 1000,
  },
  mobile: {
    src: "/work/velocityfunds-site/mobile-experience.webp",
    alt: "velocityfunds.io homepage on a phone with the launch headline and evaluation call to action",
    width: 780,
    height: 1650,
  },
  story: {
    src: "/work/velocityfunds-site/product-story.webp",
    alt: "A mid-scroll act of velocityfunds.io showing a product panel pinned beside a pricing and rules summary",
    width: 1600,
    height: 1000,
  },
} satisfies Record<string, VisualAsset>;

export default function VelocitySiteCaseStudy() {
  return (
    <CaseStudy next={{ href: "/work/velocity", name: "Velocity Platform" }}>
      <Intro
        title="Velocity Funds launch site"
        lede="The public launch site for Velocity Funds. It explained a complicated financial product, captured leads, and connected acquisition to the operating platform."
        facts={[
          { label: "Role", value: "Product design and full-stack implementation" },
          { label: "Built", value: "March to July 2026" },
          {
            label: "Built with",
            value: "Next.js, TypeScript, Tailwind CSS, GSAP, three.js",
          },
          {
            label: "State",
            value: (
              <>
                Archived design. Current firm site at{" "}
                <a
                  href="https://velocityfunds.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  velocityfunds.io
                </a>
              </>
            ),
          },
        ]}
      />

      <ShotWithPhone image={images.home} phone={images.mobile} title="The homepage">
        A five-act scroll narrative built for the 2026 launch. The consent
        prompt is part of the design.
      </ShotWithPhone>

      <Section id="problem" title="The problem">
        <p>
          A funded-trader evaluation has rules, tiers, payouts, and risk
          parameters that can bury a visitor in detail. The site had to make
          the offer understandable in one pass, earn enough trust for a
          financial commitment, and feed acquisition activity into the platform
          the business ran on, with analytics held behind consent.
        </p>
      </Section>

      <Section id="decisions" title="Decisions">
        <Note title="Story before specification">
          <p>
            The narrative explains the offer before pricing tables and rules
            appear. The dense material stays one click away, as typed pricing
            data and a searchable FAQ.
          </p>
        </Note>
        <Note title="Motion tied to comprehension">
          <p>
            GSAP ScrollTrigger drives the act transitions through a shared
            section-pinning component. The three.js background loads lazily
            with SSR disabled, third-party scripts are deferred, and the
            product demo video went from 76 MB to 4 MB.
          </p>
        </Note>
        <Note title="Acquisition connected to operations">
          <p>
            A server-side route validates and rate-limits submissions, then
            forwards them to the platform CRM over a token-authenticated
            integration, so a lead on the marketing site becomes a record an
            operator can work.
          </p>
        </Note>
        <Note title="Tracking waits for permission">
          <p>
            A first-party consent framework gates the Meta, Google, and X
            pixels behind explicit opt-in, and the original responses carried a
            hand-written Content-Security-Policy.
          </p>
        </Note>
      </Section>

      <Shot image={images.story} title="Mid-story">
        A product act pinned beside the pricing and rules summary.
      </Shot>

      <Section id="state" title="Current state">
        <p>
          The site carried the public launch and fed leads directly into the
          operating platform. The evaluation business it marketed was wound
          down in July 2026, and the domain now hosts the firm’s research site.
          The source and connected systems are private.
        </p>
      </Section>
    </CaseStudy>
  );
}
