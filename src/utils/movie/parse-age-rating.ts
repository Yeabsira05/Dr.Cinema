// "12 ára" -> 12, "Öllum leyfð" (all ages) -> 0, "" or unknown -> null
export function parseAgeRating(certificate: string | null): number | null {
  if (!certificate) return null;
  if (certificate.toLowerCase().includes('leyfð')) return 0;

  const match = certificate.match(/\d+/);
  return match ? Number(match[0]) : null;
}
