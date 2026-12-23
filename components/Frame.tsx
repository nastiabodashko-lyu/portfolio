/**
 * The viewport window: a rounded frame inset from the page edges, with the
 * area outside it painted in the page colour by one very large box-shadow.
 * Content scrolls underneath, so it is clipped by the rounded corners.
 *
 * Purely decorative — fixed, inert, and never in the tab order.
 */
export default function Frame() {
  return <div className="frame" aria-hidden />;
}
