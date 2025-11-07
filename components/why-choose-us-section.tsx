"use client"

import { Award, Lightbulb, Users, Zap, Target, Heart } from "lucide-react"
import { useIntersectionObserver } from "@/hooks/use-intersection-observer"

const reasons = [
  {
    icon: Award,
    title: "Chứng chỉ quốc tế",
    description: "Đội ngũ chúng tôi sở hữu các chứng chỉ ISO, AWS, và Google Cloud",
  },
  {
    icon: Lightbulb,
    title: "Giải pháp sáng tạo",
    description: "Chúng tôi luôn tìm kiếm những cách mới và sáng tạo để giải quyết vấn đề",
  },
  {
    icon: Users,
    title: "Đội ngũ tuyệt vời",
    description: "Các chuyên gia có kinh nghiệm từ 5-15 năm tại các công ty công nghệ hàng đầu",
  },
  {
    icon: Zap,
    title: "Triển khai nhanh",
    description: "Quy trình phát triển tối ưu để đưa sản phẩm của bạn ra thị trường nhanh chóng",
  },
  {
    icon: Target,
    title: "Tập trung vào kết quả",
    description: "Mục tiêu của chúng tôi là mang lại giá trị thực cho doanh nghiệp của bạn",
  },
  {
    icon: Heart,
    title: "Cam kết dài hạn",
    description: "Chúng tôi luôn hỗ trợ khách hàng không chỉ trong quá trình phát triển mà cả sau đó",
  },
]

export function WhyChooseUsSection() {
  const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 })

  return (
    <section
      id="why-us"
      ref={ref}
      className={`py-8 md:py-16 px-4 sm:px-6 lg:px-8 scroll-animate ${hasIntersected ? "visible" : ""}`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-4 bg-primary/20 text-primary rounded-full text-sm font-medium">
            Tại sao chọn BYTE
          </span>

          <h2 className="text-4xl font-bold mb-4">Lý do hàng trăm doanh nghiệp tin tưởng BYTE</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            BYTE cung cấp các giải pháp công nghệ tối ưu với dịch vụ khách hàng hàng đầu
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <div
                key={index}
                className="group p-6 rounded-lg border border-border bg-secondary/40 hover:bg-secondary/70 hover:border-accent transition-all duration-300 cursor-default"
              >
                <div className="mb-4 p-3 bg-accent/20 rounded-lg w-fit group-hover:scale-110 transition-transform">
                  <Icon size={24} className="text-accent" />
                </div>

                <h3 className="text-lg font-semibold mb-2">{reason.title}</h3>
                <p className="text-muted-foreground">{reason.description}</p>
              </div>
            )
          })}
        </div>

        {/* Testimonials */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              quote: "BYTE đã giúp chúng tôi phát triển ứng dụng trong 3 tháng thay vì 9 tháng dự tính.",
              author: "Nguyễn Minh Tuấn",
              company: "Startup Tech",
            },
            {
              quote: "Đội ngũ BYTE rất chuyên nghiệp và luôn sẵn sàng giúp đỡ.",
              author: "Trần Thị Hoa",
              company: "E-commerce Solutions",
            },
            {
              quote: "Giải pháp của BYTE đã tăng doanh thu của chúng tôi lên 200%.",
              author: "Lê Văn Hải",
              company: "Digital Marketing Co",
            },
          ].map((testimonial, index) => (
            <div
              key={index}
              className="p-6 rounded-lg bg-secondary/50 border border-border hover:border-primary/50 transition-colors"
            >
              <p className="text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
              <div>
                <p className="font-semibold">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
