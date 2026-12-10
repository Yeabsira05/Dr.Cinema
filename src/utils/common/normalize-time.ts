// The API mixes "17:30" and "16.00". Always return "HH:MM",
// so times can be sorted and compared as plain strings.
export function normalizeTime(time: string): string {
  const [hours, minutes = '00'] = time.trim().split(/[:.]/);
  return `${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}`;
}
