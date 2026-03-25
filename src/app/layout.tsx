import React from 'react'
import type { Metadata } from 'next'
import './css/globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { AuthProvider } from '@/contexts/AuthContext'
import { BrandingProvider } from '@/contexts/BrandingContext'

export const metadata: Metadata = {
  title: 'MailTemp - Admin Dashboard',
  description: 'Temporary Email Service Admin Panel',
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <link rel='icon' href='/favicon.svg' type='image/svg+xml' />
        {/* {typeof window !== 'undefined' && <ThemeModeScript />} */}
      </head>
      <body className="font-sans">
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange>
          <AuthProvider>
            <BrandingProvider>
              {children}
            </BrandingProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
