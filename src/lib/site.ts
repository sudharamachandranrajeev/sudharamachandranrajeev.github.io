import profile from '../data/profile.json';

/** The LinkedIn link, or null while profile.json still holds the placeholder. */
export const linkedinUrl: string | null = /^https:\/\/(www\.)?linkedin\.com\/in\/[A-Za-z0-9_-]+\/?$/.test(
  profile.linkedinUrl,
)
  ? profile.linkedinUrl
  : null;

/** True once a real Formspree form endpoint has been put in profile.json. */
export const formReady: boolean = /^https:\/\/formspree\.io\/f\/[a-z0-9]{6,20}$/i.test(profile.formEndpoint);

/** A stable colour class (hue-0 to hue-5) for a project's monogram tile. */
export function hueClass(slug: string): string {
  let sum = 0;
  for (const ch of slug) sum = (sum * 31 + ch.charCodeAt(0)) % 9973;
  return `hue-${sum % 6}`;
}

/** First letter of a name, for the monogram tile. */
export function monogram(name: string): string {
  return name.normalize('NFD').replace(/[̀-ͯ]/g, '').charAt(0).toUpperCase();
}
