/** Copy of the canvas SVG without UI-only marks (selection highlight), ready for export or print. */
export function cleanSvgClone(svg: SVGSVGElement): SVGSVGElement {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.querySelectorAll("[data-ui]").forEach((element) => element.remove());
  clone.querySelectorAll("[role='button']").forEach((element) => {
    element.removeAttribute("role");
    element.removeAttribute("tabindex");
    element.removeAttribute("aria-pressed");
    element.removeAttribute("style");
  });
  return clone;
}
