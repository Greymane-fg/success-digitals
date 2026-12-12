/**
 * ARTICLE CATALOG — articles are authored as .mdx files beside this file.
 * Add: create a lowercase-kebab-case .mdx file in src/posts/ with YAML frontmatter fields title, description, category, date, author, readingTime.
 * Files are discovered automatically for /insights and /insights/[slug]. Remove a file to unpublish it.
 * Required fields: title, description, category, date (YYYY-MM-DD). Optional: author, readingTime, thumbnail, featured.
 * Thumbnail files belong in /public/images/insights/ and should use a descriptive name, e.g. '/images/insights/unit-economics.svg'.
 * Example frontmatter is included in each starter .mdx file. Keep the filename as the article URL slug.
 */
import fs from 'node:fs'; import path from 'node:path';
export type Post={slug:string;title:string;description:string;category:string;date:string;author:string;readingTime:string;thumbnail?:string;featured:boolean;content:string};
const dir=path.join(process.cwd(),'src/posts');
export function getPosts():Post[]{return fs.readdirSync(dir).filter(x=>x.endsWith('.mdx')).map(file=>{const raw=fs.readFileSync(path.join(dir,file),'utf8');const fm=raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?/);const meta:Record<string,string>={};(fm?.[1]||'').split('\n').forEach(line=>{const m=line.match(/^([\w]+):\s*(.*)$/);if(m)meta[m[1]]=m[2].replace(/^['"]|['"]$/g,'')});return {slug:file.replace(/\.mdx$/,''),title:meta.title||'Untitled article',description:meta.description||'',category:meta.category||'Ecommerce',date:meta.date||'2026-01-01',author:meta.author||'Success Digitals Editorial',readingTime:meta.readingTime||'6 min read',thumbnail:meta.thumbnail,featured:meta.featured==='true',content:raw.replace(/^---\s*\n[\s\S]*?\n---\s*\n?/,'')};}).sort((a,b)=>b.date.localeCompare(a.date));}
export function getPost(slug:string){return getPosts().find(p=>p.slug===slug)}
