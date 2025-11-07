"use client"

import { Check } from "lucide-react"
import Link from "next/link"
import { useIntersectionObserver } from "@/hooks/use-intersection-observer"

const pricingPlans = [
  {
    name: "Gói Startup",
    price: "15,000,000",
    period: "dự án",
    description: "Hoàn hảo cho các startup và doanh nghiệp nhỏ",
    features: [
      "Website tĩnh hoặc động đơn giản",
      "Lên đến 5 trang",
      "Responsive design",
      "SEO cơ bản",
      "Hỗ trợ 1 tháng",
      "Không bao gồm hosting",
    ],
    highlighted: false,
  },
  {
    name: "Gói Pro",
    price: "35,000,000",
    period: "dự án",
    description: "Cho các doanh nghiệp vừa cần giải pháp đầy đủ",
    features: [
      "Ứng dụng web đầy đủ tính năng",
      "Cơ sở dữ liệu tích hợp",
      "Tích hợp thanh toán",
      "SEO nâng cao",
      "Hỗ trợ 3 tháng",
      "Tối ưu hóa hiệu suất",
      "Bảo mật nâng cao",
    ],
    highlighted: true,
  },
  {
    name: "Gói Enterprise",
    price: "Tùy chỉnh",
    period: "dự án",
    description: "Giải pháp toàn diện cho các tập đoàn lớn",
    features: [
      "Hệ thống phức tạp theo yêu cầu",
      "Kiến trúc microservices",
      "AI/ML integration",
      "Hỗ trợ 6-12 tháng",
      "Đội ngũ chuyên gia riêng",
      "Nâng cấp liên tục",
      "Đảm bảo uptime 99.9%",
    ],
    highlighted: false,
  },
]

export function PricingSection() {
  const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 })

  return (
    <section
      id="pricing"
      ref={ref}
      className={`py-8 md:py-16 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-primary/5 via-transparent to-secondary/30 scroll-animate ${hasIntersected ? "visible" : ""}`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-4 bg-primary/20 text-primary rounded-full text-sm font-medium">
            Bảng giá
          </span>

          <h2 className="text-4xl font-bold mb-4">Các gói dịch vụ linh hoạt</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Chọn gói phù hợp với nhu cầu và ngân sách của doanh nghiệp bạn
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-lg overflow-hidden transition-all duration-300 ${
                plan.highlighted
                  ? "md:scale-105 bg-linear-to-b from-primary/20 to-accent/10 border-2 border-primary"
                  : "bg-secondary/40 border border-border hover:border-primary/50"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-accent to-primary" />
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-accent">{plan.price}</span>
                    <span className="text-muted-foreground">/ {plan.period}</span>
                  </div>
                </div>

                <Link
                  href="contact"
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 text-center block mb-8 ${
                    plan.highlighted
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-secondary text-foreground border border-border hover:bg-secondary/80"
                  }`}
                >
                  Liên hệ ngay
                </Link>

                <div className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check size={20} className="text-accent mt-0.5 shrink-0" />
                      <span className="text-foreground text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
