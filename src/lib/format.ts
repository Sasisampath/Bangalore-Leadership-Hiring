const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function parts(iso: string): [number, number, number] {
  const [y, m, d] = iso.split("-").map(Number);
  return [y, m, d];
}

/** "2026-12-14" -> "14 Dec 2026". No Date object, so no timezone drift. */
export function formatShortDate(iso: string): string {
  const [y, m, d] = parts(iso);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** "2026-12-19" -> "19 December 2026". */
export function formatLongDate(iso: string): string {
  const [y, m, d] = parts(iso);
  return `${d} ${MONTHS_LONG[m - 1]} ${y}`;
}
