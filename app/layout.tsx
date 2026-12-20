import type { Metadata } from "next"
import { JetBrains_Mono, Outfit } from "next/font/google"

import { SiteChrome } from "@/components/layout/site-chrome"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { getCmsSnapshot } from "@/lib/cms/db"
import { cn } from "@/lib/utils"

import "./globals.css"

export const revalidate = 3600

const fontOutfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
})

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
})

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getCmsSnapshot()
  return {
    title: {
      default: `${settings.name} | IT Consultancy, Software & Hardware Supply`,
      template: `%s | ${settings.name}`,
    },
    description: settings.description,
    keywords: [
      "London IT Consultancy",
      "Software Services UK",
      "Computer Hardware Wholesale UK",
      "Enterprise IT Support London",
      "Peripherals and Software Supply",
      settings.name,
    ],
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const { settings, pages } = await getCmsSnapshot()

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("font-sans antialiased", fontOutfit.variable, fontMono.variable)}
    >
      <body className="flex min-h-svh flex-col bg-background text-foreground selection:bg-cyber/25 selection:text-foreground">
        <ThemeProvider defaultTheme="light">
          <SiteChrome
            header={<SiteHeader settings={settings} pages={pages} />}
            footer={<SiteFooter settings={settings} pages={pages} />}
          >
            {children}
          </SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  )
}
