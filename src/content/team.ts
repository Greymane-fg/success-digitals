/**
 * TEAM DIRECTORY — profile entries power /people and the homepage people introduction.
 * No fictional employee profiles are included. Add verified names only when supplied and approved.
 * To add: duplicate the example below, provide required name/title/bio/specialties, then place a real portrait in /public/images/team/.
 * To edit: change values. To remove: delete the profile object. Required: name, title, bio, specialties. Optional: image, featured, links.
 * Image example: '/images/team/person-name.webp'; use descriptive, consented real photography only.
 * EXAMPLE (not published): { name: 'Full name', title: 'Strategy Director', bio: 'A verified professional biography.', specialties: ['Ecommerce strategy'], image: '/images/team/full-name.webp', featured: false }
 */
export type TeamMember = { name:string; title:string; bio:string; specialties:string[]; image?:string; featured?:boolean; links?:{label:string;url:string}[] };
export const team: TeamMember[] = [];
