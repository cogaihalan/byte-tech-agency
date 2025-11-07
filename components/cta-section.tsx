"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-2xl bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 border border-primary/30 p-12 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />

          <div className="text-center relative z-10">
            <h2 className="text-4xl font-bold mb-4">Sẵn sàng bắt đầu?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Hãy liên hệ với chúng tôi ngay hôm nay để tìm hiểu về các giải pháp tùy chỉnh cho doanh nghiệp của bạn.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-all duration-300 font-semibold group"
              >
                Liên hệ với chúng tôi
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="#about"
                className="inline-flex items-center gap-2 px-8 py-3 bg-foreground/10 text-foreground rounded-lg hover:bg-foreground/20 transition-all duration-300 font-semibold"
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
