"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useIntersectionObserver } from "@/hooks/use-intersection-observer"

export function CTASection() {
  const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 })

  return (
    <section
      ref={ref}
      className={`py-8 md:py-16 px-4 sm:px-6 lg:px-8 scroll-animate ${hasIntersected ? "visible" : ""}`}
    >
      <div className="max-w-4xl mx-auto">
        <div 
          className="relative rounded-2xl border border-primary/30 p-12 overflow-hidden"
          style={{
            backgroundImage: "url(/images/team-working-together-in-modern-office.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Dark overlay for better contrast */}
          <div className="absolute inset-0 bg-black/60" />
          
          {/* Gradient overlay for premium effect */}
          <div className="absolute inset-0 bg-linear-to-r from-primary/40 via-accent/40 to-primary/40" />

          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10" />

          <div className="text-center relative z-10">
            <h2 className="text-4xl font-bold mb-4 text-white drop-shadow-lg">Sẵn sàng bắt đầu?</h2>
            <p className="text-lg text-white/90 mb-8 drop-shadow-md">
              Hãy liên hệ với chúng tôi ngay hôm nay để tìm hiểu về các giải pháp tùy chỉnh cho doanh nghiệp của bạn.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="contact"
                className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-accent-foreground rounded-lg hover:bg-accent/90 transition-all duration-300 font-semibold group"
              >
                Liên hệ ngay
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="about"
                className="inline-flex items-center gap-2 px-8 py-3 bg-foreground/10 text-accent-foreground rounded-lg hover:bg-foreground/20 transition-all duration-300 font-semibold"
              >
                Tìm hiểu thêm
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
