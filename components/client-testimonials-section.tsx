"use client"

import { Star } from "lucide-react"
import { useIntersectionObserver } from "@/hooks/use-intersection-observer"

const testimonials = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    role: "CEO, FinTech Startup X",
    content:
      "BYTE đã biến ý tưởng của chúng tôi thành hiện thực. Đội ngũ chuyên nghiệp, hiểu rõ thị trường và luôn sẵn sàng hỗ trợ. Chúng tôi rất hài lòng với kết quả.",
    rating: 5,
    company: "FinTech Startup X",
    image: "/images/professional-headshot.jpg",
  },
  {
    id: 2,
    name: "Trần Thị B",
    role: "Director of IT, E-commerce Platform",
    content:
      "Giải pháp cloud của BYTE đã giúp chúng tôi tiết kiệm hàng tỷ đồng hàng năm. Hiệu suất cải thiện đáng kể, uptime gần 100%. Đối tác đáng tin cậy của chúng tôi.",
    rating: 5,
    company: "E-commerce Platform",
    image: "/images/business-woman.jpg",
  },
  {
    id: 3,
    name: "Lê Văn C",
    role: "CTO, Tập đoàn 500+ nhân viên",
    content:
      "Hệ thống HR mà BYTE xây dựng hoàn toàn đáp ứng yêu cầu phức tạp của chúng tôi. Dễ sử dụng, tích hợp tốt, hỗ trợ tuyệt vời. Sẽ tiếp tục hợp tác lâu dài.",
    rating: 5,
    company: "Tập đoàn 500+ nhân viên",
    image: "/images/corporate-executive.jpg",
  },
  {
    id: 4,
    name: "Phạm Thị D",
    role: "Founder, Tech Startup",
    content:
      "BYTE không chỉ là nhà phát triển, họ là đối tác chiến lược. Luôn lắng nghe, đưa ra những gợi ý tuyệt vời và thực hiện đúng tiến độ. Rất giới.",
    rating: 5,
    company: "Tech Startup",
    image: "/images/startup-founder.jpg",
  },
]

export function ClientTestimonialsSection() {
  const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 })

  return (
    <section
      ref={ref}
      className={`py-8 md:py-16 px-4 sm:px-6 lg:px-8 scroll-animate ${hasIntersected ? "visible" : ""}`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-4 bg-primary/20 text-primary rounded-full text-sm font-medium">
            Testimonials
          </span>

          <h2 className="text-4xl font-bold mb-4">Khách hàng nói về BYTE</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Những lời nhận xét từ các công ty đã làm việc cùng chúng tôi
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="rounded-lg border border-border bg-secondary/40 p-6 hover:border-primary/50 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 75}ms` }}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground mb-6 leading-relaxed">{testimonial.content}</p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-border">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />

                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
