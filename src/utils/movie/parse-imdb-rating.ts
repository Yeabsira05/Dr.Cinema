// The API sends "7.4" as a string, and "0" or null when there is no rating
export function parseImdbRating(rating: string | null): number | null {
  if (rating === null) return null;

  const value = Number(rating);
  return Number.isFinite(value) && value > 0 ? value : null;
}
