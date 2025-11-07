"use client"

import { Globe, Smartphone, Cloud, BarChart3, Lock, Settings } from "lucide-react"
import { useIntersectionObserver } from "@/hooks/use-intersection-observer"

const solutions = [
  {
    icon: Globe,
    title: "Web Development",
    description: "Phát triển ứng dụng web hiện đại, responsive và hiệu suất cao sử dụng công nghệ mới nhất.",
    features: ["React/Next.js", "Node.js", "MongoDB"],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Tạo ứng dụng di động native và cross-platform cho iOS và Android.",
    features: ["React Native", "Flutter", "Swift"],
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Triển khai và quản lý ứng dụng trên các nền tảng đám mây hàng đầu.",
    features: ["AWS", "Google Cloud", "Azure"],
  },
  {
    icon: BarChart3,
    title: "Analytics & BI",
    description: "Phân tích dữ liệu lớn và tạo dashboard thông minh cho ra quyết định kỹ lưỡng.",
    features: ["Data Visualization", "Business Intelligence", "ML Models"],
  },
  {
    icon: Lock,
    title: "Cybersecurity",
    description: "Bảo vệ hệ thống và dữ liệu của bạn với các giải pháp bảo mật hàng đầu.",
    features: ["Penetration Testing", "Security Audit", "Compliance"],
  },
  {
    icon: Settings,
    title: "DevOps & Infrastructure",
    description: "Tối ưu hóa quy trình phát triển và triển khai ứng dụng của bạn.",
    features: ["CI/CD Pipeline", "Docker", "Kubernetes"],
  },
]

export function SolutionsSection() {
  const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 })

  return (
    <section
      id="solutions"
      ref={ref}
      className={`py-8 md:py-16 px-4 sm:px-6 lg:px-8 scroll-animate ${hasIntersected ? "visible" : ""}`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-4 bg-primary/20 text-primary rounded-full text-sm font-medium">
            Các giải pháp của chúng tôi
          </span>

          <h2 className="text-4xl font-bold mb-4">Những dịch vụ chuyên biệt chúng tôi cung cấp</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            BYTE cung cấp bộ dịch vụ công nghệ toàn diện để đáp ứng mọi nhu cầu kinh doanh của bạn
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => {
            const Icon = solution.icon
            return (
              <div
                key={index}
                className="group p-6 rounded-lg border border-border bg-secondary/40 hover:bg-secondary/70 hover:border-primary/50 transition-all duration-300 cursor-default"
              >
                <div className="mb-4 p-3 bg-primary/20 rounded-lg w-fit group-hover:scale-110 group-hover:rotate-6 transition-all">
                  <Icon size={24} className="text-accent" />
                </div>

                <h3 className="text-xl font-semibold mb-2">{solution.title}</h3>
                <p className="text-muted-foreground mb-4">{solution.description}</p>

                <div className="flex flex-wrap gap-2">
                  {solution.features.map((feature, idx) => (
                    <span key={idx} className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full font-medium">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
