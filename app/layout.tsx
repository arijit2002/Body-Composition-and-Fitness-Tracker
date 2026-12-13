import './globals.css';
import type { Metadata } from 'next';
export const metadata:Metadata={title:'Forma | Your fitness, in focus',description:'A more thoughtful way to understand your body and build healthy habits.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
