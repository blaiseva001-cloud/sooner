import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'BlaiseVA - Coming Soon',
  description: 'Special things building, launch soon. Join the revolution of digital transformation with BlaiseVA.',
  keywords: 'BlaiseVA, coming soon, digital transformation, innovation',
  openGraph: {
    title: 'BlaiseVA - Coming Soon',
    description: 'Special things building, launch soon.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}