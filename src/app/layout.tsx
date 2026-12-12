import type { Metadata } from 'next';
import './globals.css';
import { siteSettings } from '@/content/site-settings';
export const metadata: Metadata = { metadataBase:new URL(siteSettings.url), title:{default:'Success Digitals — Digital business, built as a system',template:'%s — Success Digitals'}, description:siteSettings.description, openGraph:{type:'website',siteName:siteSettings.name,title:'Success Digitals — Digital business, built as a system',description:siteSettings.description}, icons:{icon:'/favicon.svg'}, alternates:{canonical:'/'} };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html> }
