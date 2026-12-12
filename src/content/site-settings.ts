/**
 * SITE SETTINGS — brand-wide details and links.
 * Edit existing values directly. Do not add unverified address, phone or social profiles.
 * Required: name, url, description. Optional: contactEmail/socials.
 * Add images inside /public/images and reference them with a leading slash.
 * Example: contactEmail: 'hello@example.com' (replace only with the official address).
 */
export const siteSettings = {
  name: 'Success Digitals',
  url: 'https://successdigitals.com', // Update when the production domain is confirmed.
  description: 'A digital business agency bringing strategy, brand, commerce and growth into one connected system.',
  contactEmail: '', // Add the verified public email when available.
  socials: [] as { label: string; url: string }[], // Example: { label: 'LinkedIn', url: 'https://linkedin.com/company/...' }
};
