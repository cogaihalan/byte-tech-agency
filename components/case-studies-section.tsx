"use client"

import { useIntersectionObserver } from "@/hooks/use-intersection-observer"

const caseStudies = [
  {
    id: 1,
    title: "Tăng doanh thu 300% cho startup fintech",
    company: "FinTech Startup X",
    challenge: "Công ty fintech mới thành lập cần xây dựng nền tảng mobile banking với hiệu suất cao và bảo mật tối đa",
    solution: "Phát triển ứng dụng React Native với backend microservices, tích hợp blockchain và AI fraud detection",
    result: "Ra mắt trong 4 tháng, đạt 100K users, tăng doanh thu 300% so với dự tính",
    metrics: ["100K+ Users", "+300% Revenue", "4 Months to Launch"],
    image: "/images/fintech-dashboard.jpg",
  },
  {
    id: 2,
    title: "Giảm chi phí hạ tầng 60% bằng tối ưu cloud",
    company: "E-commerce Platform",
    challenge: "Nền tảng thương mại điện tử cạnh tranh cần giảm chi phí vận hành mà vẫn duy trì hiệu suất",
    solution: "Thiết kế lại kiến trúc cloud, tối ưu database, triển khai caching layer và auto-scaling policies",
    result: "Giảm chi phí 60%, tăng uptime lên 99.99%, cải thiện response time 80%",
    metrics: ["60% Cost Reduction", "99.99% Uptime", "80% Faster"],
    image: "/images/cloud-infrastructure.jpg",
  },
  {
    id: 3,
    title: "Xây dựng hệ thống quản lý nhân sự toàn công ty",
    company: "Tập đoàn 500+ nhân viên",
    challenge: "Công ty lớn cần hệ thống HR tích hợp từ recruitment đến payroll, thay thế các công cụ rời rạc",
    solution: "Phát triển nền tảng HR custom với workflow automation, integration với accounting, real-time analytics",
    result: "Giảm thời gian xử lý nhân sự 70%, tăng employee satisfaction, tiết kiệm hơn 500 triệu đồng/năm",
    metrics: ["70% Time Saved", "+45% Satisfaction", "500M+ Savings/Year"],
    image: "/images/hr-management-system.jpg",
  },
]

export function CaseStudiesSection() {
  const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 })

  return (
    <section
      ref={ref}
      className={`py-8 md:py-16 px-4 sm:px-6 lg:px-8 bg-secondary/30 scroll-animate ${hasIntersected ? "visible" : ""}`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-4 bg-primary/20 text-primary rounded-full text-sm font-medium">
            Case Studies
          </span>

          <h2 className="text-4xl font-bold mb-4">Những thành công thực tế</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Những dự án mà chúng tôi đã giúp các công ty đạt được mục tiêu kinh doanh
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="space-y-8">
          {caseStudies.map((study, index) => (
            <div
              key={study.id}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center rounded-lg border border-border bg-card overflow-hidden hover:border-primary/50 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className={`aspect-video overflow-hidden ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className={`p-8 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-xs rounded-full font-medium mb-3">
                  {study.company}
                </span>

                <h3 className="text-2xl font-bold mb-4">{study.title}</h3>

                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Thách thức
                    </p>
                    <p className="text-muted-foreground">{study.challenge}</p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Giải pháp
                    </p>
                    <p className="text-muted-foreground">{study.solution}</p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Kết quả</p>
                    <p className="text-muted-foreground">{study.result}</p>
                  </div>
                </div>

                {/* Metrics */}
                <div className="flex flex-wrap gap-4 pt-4 border-t border-border">
                  {study.metrics.map((metric, idx) => (
                    <div key={idx}>
                      <p className="text-sm text-muted-foreground">Thành tích</p>
                      <p className="font-semibold text-accent">{metric}</p>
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
