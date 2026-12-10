// Some titles contain invisible soft hyphens (e.g. "Ic­eg­uys"),
// which break searching. Remove them.
export function cleanTitle(title: string): string {
  return title.replace(/­/g, '').trim();
}
