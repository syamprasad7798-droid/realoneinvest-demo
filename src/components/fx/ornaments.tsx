/** Crosshair markers at a section's top corners, TGBF-style. Parent must be `relative`. */
export function Crosshairs() {
  return (
    <>
      <span aria-hidden className="crosshair top-0 left-5 sm:left-8" />
      <span aria-hidden className="crosshair top-0 right-5 translate-x-1/2 sm:right-8" />
    </>
  );
}
