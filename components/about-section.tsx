"use client"

import { CheckCircle } from "lucide-react"
import { useIntersectionObserver } from "@/hooks/use-intersection-observer"

const stats = [
  { number: "500+", label: "Dự án hoàn thành" },
  { number: "50+", label: "Nhân viên chuyên gia" },
  { number: "8+", label: "Năm kinh nghiệm" },
  { number: "98%", label: "Khách hàng hài lòng" },
]

const highlights = [
  "Đội ngũ lập trình viên hàng đầu với kinh nghiệm quốc tế",
  "Quy trình phát triển theo chuẩn quốc tế",
  "Hỗ trợ kỹ thuật 24/7 cho tất cả khách hàng",
  "Công nghệ mới nhất và tốt nhất",
]

export function AboutSection() {
  const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 })

  return (
    <section
      id="about"
      ref={ref}
      className={`py-8 md:py-16 px-4 sm:px-6 lg:px-8 bg-secondary/30 scroll-animate ${hasIntersected ? "visible" : ""}`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div>
            <span className="inline-block px-4 py-2 mb-4 bg-primary/20 text-primary rounded-full text-sm font-medium">
              Về chúng tôi
            </span>

            <h2 className="text-4xl font-bold mb-6">Công ty công nghệ tiên phong tại Việt Nam</h2>

            <p className="text-lg text-muted-foreground mb-6">
              Với hơn 8 năm kinh nghiệm trong lĩnh vực công nghệ thông tin, BYTE đã trở thành đối tác tin cậy của hàng
              trăm doanh nghiệp trên toàn quốc.
            </p>

            <div className="space-y-3 mb-8">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-accent mt-1 shrink-0" />
                  <span className="text-foreground">{highlight}</span>
                </div>
              ))}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="p-4 rounded-lg bg-secondary border border-border">
                  <div className="text-2xl font-bold text-accent">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Image */}
          <div className="relative">
            <div className="aspect-square rounded-xl bg-linear-to-br from-primary/20 via-secondary to-accent/20 overflow-hidden border border-border/50">
              <img src="/images/team-working-together-in-modern-office.jpg" alt="BYTE Team" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
