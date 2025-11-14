// Как исправить ошибку "Missing weight for Bebas Neue. Available weights: 400":
// Нужно явно указать вес '400' для шрифта Bebas Neue в импорте.

import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Bebas_Neue } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

// Пример: используйте только вес 400 для Bebas Neue, т.к. других весов нет
const geist = Geist({ subsets: ["latin"], weight: "400" })
const geistMono = Geist_Mono({ subsets: ["latin"], weight: "400" })
const bebasNeue = Bebas_Neue({ subsets: ["latin"], weight: ["400"] }) // исправлено, указываем '400'

export const metadata: Metadata = {
  title: "OLB Online Banking - Secure Access",
  description: "Login to your OLB online banking account safely and securely",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
