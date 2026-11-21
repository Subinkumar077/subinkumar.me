import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://subinkumar.me"),
  title: "Subin Kumar — Full-stack developer",
  description: "Subin Kumar's personal website, projects, and links.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Subin Kumar — Full-stack developer",
    description: "Personal website, projects, and links.",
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
