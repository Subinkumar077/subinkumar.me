import type { Metadata } from "next"
import "./globals.css"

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
      <body>{children}</body>
    </html>
  )
}
