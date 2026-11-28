import type { Metadata, Viewport } from 'next'
import { DM_Sans, Geist_Mono, Plus_Jakarta_Sans, Unbounded } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/navbar'
import { AuthProvider } from '@/components/providers/auth-provider'
import { Toaster } from '@/components/ui/sonner'
import { AIChat } from '@/components/ai/ai-chat'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm',
  display: 'swap',
})

const unbounded = Unbounded({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Collabsta — Creator & Brand Marketplace',
  description: 'Connect with verified creators, book transparent services, and scale brand collaborations.',
  icons: {
    icon: '/collabsta24.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#06050b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark ${plusJakarta.variable} ${dmSans.variable} ${unbounded.variable} ${geistMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#06050b] text-zinc-100">
        <div className="relative min-h-screen flex flex-col bg-[#06050b]">
          <AuthProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <AIChat />
            <Toaster />
          </AuthProvider>
        </div>
      </body>
    </html>
  )
}
