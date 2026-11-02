import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Boulder Best Friend | Dog Sitting & Walks with Leo', description: 'A familiar face, a good walk, and a place to feel at home. Personal dog sitting, overnight care and walks with Leo in Boulder, Colorado.', icons:{icon:'/favicon.svg'} };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
