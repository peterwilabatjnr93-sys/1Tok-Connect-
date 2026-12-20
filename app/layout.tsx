import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = { title: '1Tok Connect — One World. One Connection.', description: 'Meet people, discover cultures and connect around the world.' }
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html> }
