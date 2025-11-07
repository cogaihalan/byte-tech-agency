"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20"
      style={{
        backgroundImage: "url(/modern-tech-office-with-blue-teal-lighting.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Gradient overlay for premium effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-background/80 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <div className="animate-fade-in-up">
          <span className="inline-block px-4 py-2 mb-6 bg-primary/30 text-white rounded-full text-sm font-medium backdrop-blur-sm border border-white/20">
            Giải pháp công nghệ hàng đầu
          </span>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-white drop-shadow-lg">
            Biến ý tưởng thành
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-blue-100">
              hiện thực kỹ thuật
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-8 drop-shadow-md">
            BYTE là công ty công nghệ toàn diện, chuyên cung cấp các giải pháp phần mềm độc đáo và hiệu quả cho các
            doanh nghiệp trên toàn Việt Nam.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all duration-300 font-semibold group shadow-lg hover:shadow-xl"
            >
              Bắt đầu ngay
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="#portfolio"
              className="inline-flex items-center gap-2 px-8 py-3 bg-white/20 text-white backdrop-blur-sm border border-white/30 rounded-lg hover:bg-white/30 transition-all duration-300 font-semibold shadow-lg"
            >
              Xem portfolio
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
