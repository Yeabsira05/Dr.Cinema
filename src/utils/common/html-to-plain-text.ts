const HTML_ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&nbsp;': ' ',
  '&quot;': '"',
  '&#39;': "'",
  '&lt;': '<',
  '&gt;': '>',
  '&mdash;': '—',
  '&ndash;': '–',
  '&bdquo;': '„',
  '&ldquo;': '“',
  '&rdquo;': '”',
};

// Turns API text that contains HTML (e.g. cinema descriptions) into plain
// text for <Text>. Returns null when there is nothing left to show.
export function htmlToPlainText(html: string | null): string | null {
  if (html === null) return null;

  const text = html
    .replace(/\r\n/g, '\n') // Windows line endings -> \n
    .replace(/<br\s*\/?>/gi, '\n') // <br>, <br/>, <br /> -> line break
    .replace(/<\/p>/gi, '\n\n') // end of paragraph -> blank line
    .replace(/<[^>]+>/g, '') // remove all other tags
    .replace(/&(amp|nbsp|quot|#39|lt|gt|mdash|ndash|bdquo|ldquo|rdquo);/g, (entity) => HTML_ENTITIES[entity])
    .replace(/[ \t]+\n/g, '\n') // trailing spaces at line ends
    .replace(/\n{3,}/g, '\n\n') // at most one blank line in a row
    .trim();

  return text === '' ? null : text;
}
