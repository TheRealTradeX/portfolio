import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { CoreResearchFigure } from "./CoreResearchFigure";

it("exposes the distinct inputs and outputs before interaction", () => {
  const html = renderToStaticMarkup(<CoreResearchFigure />);
  expect(html).toMatch(/Historical data.*Versioned study.*Study report<\/li><\/ol>/);
  expect(html).toMatch(/Synthetic inputs.*Saved configuration.*Simulated orders<\/li><\/ol>/);
  expect(html.match(/type="radio"/g)).toHaveLength(3);
  expect(html).toMatch(/checked="" value="both"/);
});
