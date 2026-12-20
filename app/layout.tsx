import type { Metadata } from 'next'
import './globals.css'
import PwaRegister from './pwa-register'
export const metadata: Metadata = { title: 'Toks.Live — Watch. Connect. Enjoy.', description: 'Toks.Live brings people together through videos, music, live entertainment and community.', applicationName: 'Toks.Live', appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'Toks.Live' }, icons: { icon: '/icons/tokslive-icon.svg', apple: '/icons/tokslive-icon.svg' } }
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><PwaRegister />{children}</body></html> }
