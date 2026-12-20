import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = { title: 'Toks.Live — Watch. Connect. Enjoy.', description: 'Toks.Live brings people together through videos, music, live entertainment and community.' }
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html> }
