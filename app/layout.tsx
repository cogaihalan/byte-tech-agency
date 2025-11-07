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
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
