import type { Metadata } from 'next'
import { Poppins, Inter } from 'next/font/google'
import '../globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppFloat } from '@/components/layout/WhatsAppFloat'
import { ThemeScript } from '@/components/dev/ThemeScript'
import { ThemeSwitcher } from '@/components/dev/ThemeSwitcher'

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Natarajan Abroad Studies | Study in New Zealand',
  description:
    'Expert New Zealand study abroad consultancy. NASL helps students navigate university admissions, visas, and settlement in New Zealand.',
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="min-h-screen font-inter antialiased">
        <ThemeScript />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <ThemeSwitcher />
      </body>
    </html>
  )
}
