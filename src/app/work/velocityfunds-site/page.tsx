import {
  CaseStudy,
  Intro,
  Note,
  Section,
  Shot,
  ShotWithPhone,
} from "@/components/product";
import { VelocityWebsite } from "@/components/ProjectEntry";
import type { VisualAsset } from "@/types/content";
import { pageMetadata } from "@/lib/metadata";

const description =
  "I built the 2026 Velocity Funds launch site, connected inquiries to the CRM and kept analytics off until visitors opted in. These screens show the original site.";

export const metadata = pageMetadata({
  title: "Velocity Funds launch site",
  description,
  path: "/work/velocityfunds-site",
});

const images = {
  home: {
    src: "/work/velocityfunds-site/homepage-overview.webp",
    alt: "Archived 2026 Velocity Funds homepage with the evaluation offer and cookie consent prompt",
    width: 1600,
    height: 1000,
  },
  mobile: {
    src: "/work/velocityfunds-site/mobile-experience.webp",
    alt: "The original Velocity Funds evaluation offer on a phone",
    width: 780,
    height: 1650,
  },
  story: {
    src: "/work/velocityfunds-site/product-story.webp",
    alt: "The 2026 launch site showing a product view beside prices and evaluation rules",
    width: 1600,
    height: 1000,
  },
} satisfies Record<string, VisualAsset>;

export default function VelocitySiteCaseStudy() {
  return (
    <CaseStudy next={{ href: "/work/velocity", name: "Velocity Funds" }}>
      <Intro
        title="Velocity Funds launch site"
        lede="I designed and built the original Velocity Funds site to explain our futures evaluations to retail traders. I also connected the inquiry form to the CRM we used to run the business."
        facts={[
          { label: "Role", value: "Product design and full-stack implementation" },
          { label: "Built", value: "March to July 2026" },
          {
            label: "Built with",
            value: "Next.js, TypeScript, Tailwind CSS, GSAP, three.js",
          },
          {
            label: "State",
            value: <>Archived design. <VelocityWebsite /></>,
          },
        ]}
      />

      <ShotWithPhone image={images.home} phone={images.mobile} title="The original homepage">
        I organized the 2026 launch around five sections and included a consent prompt
        on the page.
      </ShotWithPhone>

      <Section id="problem" title="What a trader needed to know">
        <p>
          Before paying for an evaluation, a trader needed to understand the price, the
          risk limits and what it took to qualify for a payout. My job was to
          answer those questions without making someone read the rules for every
          tier first.
        </p>
      </Section>

      <Section id="decisions" title="How I built the site">
        <Note title="When to show the rules">
          <p>
            I explained how an evaluation worked before asking visitors to compare tiers. I
            kept the details one click away in pricing tables built from typed
            data and a searchable FAQ.
          </p>
        </Note>
        <Note title="Keeping the product in view">
          <p>
            I used a shared GSAP ScrollTrigger component to hold the product on screen while
            the explanation changed. I loaded the three.js background on demand
            in the browser, deferred third-party scripts and cut the demo video
            from 76 MB to 4 MB.
          </p>
        </Note>
        <Note title="Getting inquiries to the right place">
          <p>
            I validated and rate-limited submissions on the server. A token-authenticated
            request then created a record in the platform’s CRM so an operator
            could follow up.
          </p>
        </Note>
        <Note title="Waiting for consent">
          <p>
            I built a first-party consent prompt and kept the Meta, Google and X pixels off
            until visitors opted in. I also wrote the site’s Content Security
            Policy.
          </p>
        </Note>
      </Section>

      <Shot image={images.story} title="Pricing and rules">
        The product stayed in view as visitors compared the terms.
      </Shot>

      <Section id="state" title="What’s at the address today">
        <p>
          I retired the evaluation business in July 2026. The screenshots here preserve
          the original launch site. After the firm shifted to private
          quantitative research and trading technology, velocityfunds.io became
          the official website of VELOCITY.
        </p>
      </Section>
    </CaseStudy>
  );
}
