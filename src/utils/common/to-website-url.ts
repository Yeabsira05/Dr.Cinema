export function toWebsiteUrl(url: string | null): string | null {
  if (url === null) return null;

  url = url.trim();
  if (url === '') return null;

  if (!(url.startsWith('http://') || url.startsWith('https://'))) {
    url = 'https://'.concat(url);
  }
  return url;
}
