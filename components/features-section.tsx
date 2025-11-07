"use client"

import { Code, Shield, Zap, Users, Rocket, TrendingUp } from "lucide-react"
import { useIntersectionObserver } from "@/hooks/use-intersection-observer"

const features = [
  {
    icon: Code,
    title: "Phát triển cao cấp",
    description: "Công nghệ mới nhất với các nhà phát triển giàu kinh nghiệm",
  },
  {
    icon: Shield,
    title: "Bảo mật tối ưu",
    description: "Bảo vệ dữ liệu của bạn với các tiêu chuẩn bảo mật quốc tế",
  },
  {
    icon: Zap,
    title: "Hiệu suất cao",
    description: "Ứng dụng nhanh, mạnh mẽ và tối ưu hóa cho tất cả thiết bị",
  },
  {
    icon: Users,
    title: "Hỗ trợ 24/7",
    description: "Đội ngũ chuyên gia sẵn sàng giúp đỡ bất cứ lúc nào",
  },
  {
    icon: Rocket,
    title: "Triển khai nhanh",
    description: "Đưa giải pháp của bạn ra thị trường trong thời gian ngắn nhất",
  },
  {
    icon: TrendingUp,
    title: "Tăng trưởng bền vững",
    description: "Mở rộng quy mô ứng dụng của bạn mà không gặp bất kỳ vấn đề nào",
  },
]

export function FeaturesSection() {
  const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 })

  return (
    <section
      ref={ref}
      className={`py-8 md:py-16 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-transparent via-primary/5 to-transparent scroll-animate ${hasIntersected ? "visible" : ""}`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Tại sao chọn BYTE?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Chúng tôi cung cấp các giải pháp toàn diện được thiết kế để giúp doanh nghiệp của bạn thành công
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group p-6 rounded-lg border border-border hover:border-primary/50 bg-secondary/30 hover:bg-secondary/60 transition-all duration-300 cursor-default"
              >
                <div className="mb-4 p-3 bg-primary/20 rounded-lg w-fit group-hover:scale-110 transition-transform">
                  <Icon size={24} className="text-accent" />
                </div>

                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
