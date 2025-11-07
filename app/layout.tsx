import type React from "react"
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import "./globals.css"
import { Inter } from "next/font/google"

const font = Inter({ subsets: ["latin"] })
export const metadata: Metadata = {
  title: "BYTE - Tech Agency",
  description: "Công ty công nghệ hàng đầu cung cấp các giải pháp phần mềm toàn diện",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi">
      <body className={`${font.className} antialiased`}>
        <Header />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
