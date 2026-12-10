// Rotten Tomatoes: the API sends 0 (or null) when there is no score
export function parseRtRating(rating: number | null): number | null {
  return rating !== null && rating > 0 ? rating : null;
}
