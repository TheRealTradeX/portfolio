import {
  CaseStudy,
  Intro,
  Note,
  Phones,
  Section,
  StateTable,
} from "@/components/product";
import type { VisualAsset } from "@/types/content";
import { pageMetadata } from "@/lib/metadata";

const description =
  "An iOS meal planner that builds a week of dinners around a household, a budget, and what is already in the kitchen.";

export const metadata = pageMetadata({
  title: "PLATE",
  description,
  path: "/work/plate",
});

const screen = (name: string, alt: string): VisualAsset => ({
  src: `/work/plate/${name}.webp`,
  alt,
  width: 1179,
  height: 2556,
});

const images = {
  welcome: screen(
    "welcome",
    "PLATE welcome screen reading Your week, planned around your table, with a Set the table button",
  ),
  plan: screen(
    "plan",
    "PLATE weekly plan showing $32.65 of a $60 budget for a fictional household, above the first dinner",
  ),
  recipe: screen(
    "recipe",
    "PLATE recipe screen for Ginger Garlic Chicken Stir-Fry with cook time, portions, and the cost of ingredients used",
  ),
  grocery: screen(
    "grocery",
    "PLATE grocery list titled What to bring home, grouped by aisle with scaled quantities",
  ),
  household: screen(
    "household",
    "PLATE onboarding step asking who is at the table, with a household name and two people",
  ),
  week: screen(
    "your-week",
    "PLATE onboarding step for choosing cooking nights and a weekly dinner budget",
  ),
  ready: screen(
    "ready",
    "PLATE onboarding summary of the household, nights, budget, and preferences before building the week",
  ),
  meals: screen(
    "plan-meals",
    "PLATE weekly plan scrolled to dinner cards, each with its description, cook time, and ingredient cost",
  ),
};

export default function PlateCaseStudy() {
  return (
    <CaseStudy next={{ href: "/work/core", name: "CORE" }}>
      <Intro
        title="PLATE"
        lede="An iOS meal planner that builds a week of dinners around a household, a budget, and what is already in the kitchen."
        facts={[
          { label: "Role", value: "Founder and engineer" },
          { label: "Company", value: "Velocity Labs" },
          {
            label: "Built with",
            value: "Expo, React Native, TypeScript, SQLite, Zustand",
          },
          { label: "State", value: "In private development" },
        ]}
      />

      <Phones
        images={[images.welcome, images.plan, images.recipe, images.grocery]}
        title="From welcome to the shop"
        priority
      >
        These screens come from the app&apos;s web build at iPhone size, with a
        fictional household, store, and development prices. Native materials
        such as the liquid-glass navigation appear only on a device.
      </Phones>

      <Section id="problem" title="The problem">
        <p>
          Planning a week of dinners means balancing who is eating, what they
          can&apos;t eat, what the week can cost, and what is already in the
          kitchen. Each of those changes the answer, and the work starts over
          every week.
        </p>
      </Section>

      <Section id="built" title="What I built">
        <p>
          An eight-step onboarding turns a household into planning constraints.
          The planner builds a week that fits them, each night opens into a
          recipe scaled to the household, and the grocery list comes from what
          the week needs minus what the kitchen already holds. There is no
          account, and everything stays on the phone.
        </p>
      </Section>

      <Phones
        images={[images.household, images.week, images.ready, images.meals]}
        title="Onboarding and the week"
      >
        The household, its nights and budget, a final review, and the dinners
        that come out of it.
      </Phones>

      <Section id="architecture" title="Architecture decisions">
        <Note title="A deterministic planner">
          <p>
            Allergens, diets, appliances, and cook time are hard filters.
            Preferences are explainable weighted scores. The planner is pure
            TypeScript with no framework or database imports, so the same
            input, catalog, and prices produce the same week. When no week can
            fit, it says so.
          </p>
        </Note>
        <Note title="Allergens come from ingredients">
          <p>
            Allergen and dietary claims are not authored fields. The content
            build derives them from each recipe&apos;s ingredients, and the
            decoder rejects a recipe that tries to declare its own.
          </p>
        </Note>
        <Note title="Two prices for two questions">
          <p>
            The planner compares weeks on food value, which is what the cooking
            consumes. The household plans a shop from the estimated basket,
            which counts whole packages, since half an onion still means buying
            one.
          </p>
        </Note>
        <Note title="Inventory is one number">
          <p>
            The app stores how much of each thing is in the kitchen, and
            derives everything else on request. A stored reservation would be
            a second copy of the same fact, and the copies would drift when a
            week is regenerated or the app quits mid-write.
          </p>
        </Note>
      </Section>

      <Section id="challenges" title="Challenges">
        <Note title="Honest prices without a backend">
          <p>
            Prices ship inside the app as reviewed snapshots and are decoded
            field by field at load. A basket with a missing price is reported
            as incomplete instead of being shown as a lower total.
          </p>
        </Note>
        <Note title="A catalog that covers real households">
          <p>
            Recipes are reviewed JSON built into a validated snapshot, and a
            coverage report shows which household shapes the catalog cannot yet
            fill.
          </p>
        </Note>
      </Section>

      <Section id="state" title="Current state">
        <StateTable
          rows={[
            {
              label: "Working",
              detail:
                "Onboarding, weekly planning, recipes, the grocery list, preferences, and local storage.",
            },
            {
              label: "Placeholder",
              detail:
                "The Discover tab is a placeholder, and every meal uses the same plate artwork.",
            },
            {
              label: "Not built",
              detail: "A backend, accounts, payments, and App Store distribution.",
            },
          ]}
        />
        <p>
          PLATE has not been released. It runs through Expo Go, and native
          testing on a device is still ahead.
        </p>
        <p>
          The app has 22 screens, 30 recipes, 80 ingredients, and 10 database
          migrations.
        </p>
      </Section>
    </CaseStudy>
  );
}
