import type { Metadata } from "next"
import { DM_Sans, Instrument_Serif } from "next/font/google"
import "./globals.css"

const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-display" })
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  metadataBase: new URL("https://subinkumar.me"),
  title: "Subin Kumar — Developer & Builder",
  description: "Selected software projects, video demos, internships, and hackathon work by Subin Kumar.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Subin Kumar — Developer & Builder",
    description: "Selected software projects, video demos, internships, and hackathon work.",
    url: "https://subinkumar.me",
    siteName: "subinkumar.me",
    type: "website",
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${instrumentSerif.variable} ${dmSans.variable}`}>{children}</body>
    </html>
  )
}
