/**
 * SERVICE DIRECTORY — detailed service index, grouped by capability pillar.
 * Add an entry by copying a service object inside the relevant pillar's services array in capabilities.ts.
 * Required fields: name and description. Remove an entry by deleting the object. No duplicate component editing is needed.
 * Images belong in /public/images/services/ and use root paths such as '/images/services/audit.svg'.
 * Example service object: { name: 'Content strategy', description: 'A practical plan for useful editorial coverage.' }
 */
export { capabilities as serviceGroups } from './capabilities';
