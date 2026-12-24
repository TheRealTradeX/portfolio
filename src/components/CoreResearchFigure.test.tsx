import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { CoreResearchFigure } from "./CoreResearchFigure";
import { SimulationLifecycle } from "./SimulationLifecycle";

it("renders research first with named modes, selectable layers and a static fallback", () => {
  const html = renderToStaticMarkup(<CoreResearchFigure />);
  expect(html.match(/type="radio"/g)).toHaveLength(2);
  expect(html).toContain('data-workflow="Research"');
  expect(html).toMatch(/Saved inputs.*Time split.*Holdout/);
  expect(html).toContain("Simulation uses synthetic inputs for modeled orders only");
  expect(html).toContain('aria-live="polite"');
});

it("changes the replay hand and highlighted ledger entry at every step", () => {
  const views = [0, 1, 2, 3].map((active) => renderToStaticMarkup(<SimulationLifecycle active={active} />));
  expect(new Set(views.map((v) => v.match(/rotate\(\d+deg\)/)?.[0])).size).toBe(4);
  for (const view of views) expect(view.match(/fill="#173d70"/g)).toHaveLength(1);
});
