// 0 -> "All ages", 12 -> "12+", null -> "Not rated"
export function formatAgeRating(ageRating: number | null): string {
  if (ageRating === null) return 'Not rated';
  return ageRating === 0 ? 'All ages' : `${ageRating}+`;
}
