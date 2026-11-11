import type { Metadata } from 'next';
import './globals.css';
import { clinic } from '@/lib/config';
export const metadata:Metadata={title:'Sorria Jundiaí | Em breve',description:'Uma nova experiência de cuidado e acolhimento está chegando à Sorria Jundiaí.',openGraph:{title:'Sorria Jundiaí | Em breve',description:'Um novo jeito de cuidar do seu sorriso está chegando.',type:'website',locale:'pt_BR'}};
export default function RootLayout({children}:{children:React.ReactNode}){const schema={'@context':'https://schema.org','@type':'Dentist',name:clinic.name,address:{'@type':'PostalAddress',streetAddress:'Rua Barão de Jundiaí, 486',addressLocality:'Jundiaí',addressRegion:'SP',addressCountry:'BR'}};return <html lang="pt-BR"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} /></body></html>}
