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
  "I’m building an iOS meal planner that accounts for pantry stock, recipe portions and the cost of whole packages. PLATE is still in private development.";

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
        lede="A recipe might call for half an onion, but you usually buy a whole one. I’m building PLATE, an iOS meal planner that calculates what goes into a week of dinners and what you’ll actually need to buy."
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
        title="From welcome to grocery list"
        priority
      >
        These are iPhone-sized views of the web build with a fictional household, a
        fictional store and development prices. Native effects like the
        liquid-glass navigation appear only on a device.
      </Phones>

      <Section id="problem" title="What makes a week work?">
        <p>
          A dinner can fit the budget and still be useless if it needs an appliance you
          don’t own or takes too long on a weeknight. The rest of the week has
          to work for the same people, with the same pantry and the same grocery
          budget.
        </p>
      </Section>

      <Section id="built" title="From household to shopping list">
        <p>
          I use eight onboarding steps to collect the household’s needs. PLATE plans
          dinners, scales each recipe and subtracts what’s already in the
          kitchen from the grocery list. Everything stays on the phone. There’s
          no account to create.
        </p>
      </Section>

      <Phones
        images={[images.household, images.week, images.ready, images.meals]}
        title="Setting up the week"
      >
        Choose who’s eating, which nights to cook and how much to spend, then review the
        plan.
      </Phones>

      <Section id="architecture" title="How the planner decides">
        <Note title="Which rules can bend?">
          <p>
            I rule out recipes that conflict with allergies, diets, available appliances or
            cooking time. Then I score the remaining options by preference. The
            planner is pure TypeScript with no framework or database imports.
            Given the same inputs, catalog and prices, it returns the same week
            or tells you it can’t find a fit.
          </p>
        </Note>
        <Note title="Checking the ingredients">
          <p>
            The catalog build derives dietary and allergen labels from each recipe’s
            ingredients. The importer rejects recipes that supply their own
            labels, reducing the risk of a recipe edit leaving an old claim
            behind.
          </p>
        </Note>
        <Note title="Pricing the grocery trip">
          <p>
            I compare menus using the value of the food each recipe consumes. For the
            shopping estimate, I subtract pantry stock and round what’s left up
            to whole packages. That’s where the other half of the onion shows
            up.
          </p>
        </Note>
        <Note title="Keeping one inventory count">
          <p>
            I store the quantity on hand and calculate what the plan needs each time.
            Storing reservations separately would leave two numbers to keep in
            sync if you replaced a plan or the app closed halfway through a
            write.
          </p>
        </Note>
      </Section>

      <Section id="challenges" title="Where a plan can fall short">
        <Note title="A missing price isn’t zero">
          <p>
            I ship reviewed price snapshots with the app and check each field when it loads.
            If a price is missing, I mark the basket estimate incomplete so it
            doesn’t look cheaper than it is.
          </p>
        </Note>
        <Note title="Finding holes in the catalog">
          <p>
            I review the recipes as JSON and build a validated catalog. A coverage report
            shows which combinations of household needs still leave the planner
            short of dinners.
          </p>
        </Note>
      </Section>

      <Section id="state" title="What works today">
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
                "Discover is still a placeholder. Every meal uses the same illustration.",
            },
            {
              label: "Not built",
              detail: "A backend, accounts, payments, and App Store distribution.",
            },
          ]}
        />
        <p>
          PLATE has not been released. I run it through Expo Go and still need to test the
          native app on a device.
        </p>
        <p>
          The app has 22 screens, 30 recipes, 80 ingredients and 10 database migrations.
        </p>
      </Section>
    </CaseStudy>
  );
}
