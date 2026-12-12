/**
 * PORTFOLIO — project cards and project detail pages are derived from this list.
 * Every starter item is an illustrative concept, not client work. Never add unverified clients, testimonials or results.
 * Add: copy an object and supply required slug/title/category/summary/services/visual/concept. Remove by deleting the object.
 * Images belong in /public/images/work/; reference with '/images/work/example.svg'. Optional: detail.
 * Example: { slug:'sample', title:'Sample concept', category:'Ecommerce', summary:'An illustrative direction.', services:['Brand','UX'], visual:'/images/work/sample.svg', concept:true }
 */
export type Project = {slug:string;title:string;category:string;summary:string;services:string[];visual:string;concept:boolean;detail:string};
export const projects: Project[] = [
 {slug:'field-notes-provisions',title:'Fieldnotes Provisions',category:'Ecommerce experience',summary:'A considered commerce direction for a modern pantry brand, designed around ingredient provenance and repeat discovery.',services:['Brand direction','Ecommerce UX','Product storytelling'],visual:'/images/work/fieldnotes.svg',concept:true,detail:'This illustrative concept explores how a small-batch provisions brand might make origin, use and product range easier to understand. The experience pairs a restrained visual identity with practical product education and clear pathways for discovery. It is not a commissioned client project.'},
 {slug:'form-and-foundry',title:'Form & Foundry',category:'Identity and digital product',summary:'A visual system and storefront concept for a design-led homewares label.',services:['Identity system','Art direction','Storefront design'],visual:'/images/work/formfoundry.svg',concept:true,detail:'An illustrative concept investigating how product detail and material stories can sit alongside a clean purchasing experience. The project is created for demonstration and makes no claim of client engagement or commercial performance.'},
 {slug:'good-ritual',title:'Good Ritual',category:'Growth campaign',summary:'A sample campaign framework connecting useful content, product education and lifecycle messaging.',services:['Campaign strategy','Content design','Lifecycle planning'],visual:'/images/work/goodritual.svg',concept:true,detail:'An illustrative growth concept for a daily-care product range. It demonstrates a joined-up approach to acquisition and retention without representing actual campaign execution or results.'}
];
