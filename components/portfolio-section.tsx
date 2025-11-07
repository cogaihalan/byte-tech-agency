"use client"

import { useState } from "react"
import { ExternalLink, Code } from "lucide-react"
import { useIntersectionObserver } from "@/hooks/use-intersection-observer"

const portfolioItems = [
  {
    id: 1,
    title: "E-commerce Platform",
    category: "Web Development",
    description: "Nền tảng thương mại điện tử đầy đủ tính năng với tích hợp thanh toán và quản lý kho hàng",
    image: "/images/ecommerce-platform.jpg",
    technologies: ["Next.js", "React", "Node.js", "MongoDB"],
    link: "#",
    github: "#",
  },
  {
    id: 2,
    title: "Mobile Fitness App",
    category: "Mobile Apps",
    description: "Ứng dụng di động theo dõi sức khỏe và tập luyện với AI coaching",
    image: "/images/fitness-mobile-app.jpg",
    technologies: ["React Native", "Firebase", "Machine Learning"],
    link: "#",
    github: "#",
  },
  {
    id: 3,
    title: "Analytics Dashboard",
    category: "Analytics & BI",
    description: "Dashboard phân tích dữ liệu thời gian thực với visualizations cao cấp",
    image: "/images/analytics-dashboard.png",
    technologies: ["React", "D3.js", "Python", "PostgreSQL"],
    link: "#",
    github: "#",
  },
  {
    id: 4,
    title: "Cloud Management System",
    category: "Cloud Solutions",
    description: "Hệ thống quản lý hạ tầng đám mây với tự động hóa triển khai",
    image: "/images/cloud-management-system.jpg",
    technologies: ["Kubernetes", "Docker", "AWS", "Terraform"],
    link: "#",
    github: "#",
  },
  {
    id: 5,
    title: "CMS Platform",
    category: "Web Development",
    description: "Hệ thống quản lý nội dung mạnh mẽ cho các trang web quy mô lớn",
    image: "/images/cms-platform.jpg",
    technologies: ["Next.js", "Strapi", "PostgreSQL", "Redis"],
    link: "#",
    github: "#",
  },
  {
    id: 6,
    title: "Security Audit Tools",
    category: "Cybersecurity",
    description: "Công cụ kiểm tra bảo mật tự động với báo cáo chi tiết",
    image: "/images/security-audit-tools.jpg",
    technologies: ["Python", "Cybersecurity", "OWASP", "Docker"],
    link: "#",
    github: "#",
  },
]

const categories = ["Tất cả", "Web Development", "Mobile Apps", "Cloud Solutions", "Analytics & BI", "Cybersecurity"]

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState("Tất cả")
  const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 })

  const filteredItems =
    selectedCategory === "Tất cả" ? portfolioItems : portfolioItems.filter((item) => item.category === selectedCategory)

  return (
    <section
      id="portfolio"
      ref={ref}
      className={`py-8 md:py-16 px-4 sm:px-6 lg:px-8 scroll-animate ${hasIntersected ? "visible" : ""}`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 mb-4 bg-primary/20 text-primary rounded-full text-sm font-medium">
            Portfolio
          </span>

          <h2 className="text-4xl font-bold mb-4">Các dự án tiêu biểu</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Khám phá các dự án thực tế mà BYTE đã phát triển cho các khách hàng trên toàn quốc
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary border border-border text-foreground hover:border-primary/50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group rounded-lg overflow-hidden border border-border bg-secondary/40 hover:border-primary/50 transition-all duration-300 cursor-default animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden bg-linear-to-br from-primary/20 to-accent/20">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 w-full flex gap-2">
                    <a
                      href={item.link}
                      className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2 rounded hover:bg-primary/90 transition-colors text-sm font-medium"
                    >
                      <ExternalLink size={16} />
                      Xem dự án
                    </a>
                    <a
                      href={item.github}
                      className="flex-1 flex items-center justify-center gap-2 bg-secondary text-foreground border border-border py-2 rounded hover:bg-secondary/80 transition-colors text-sm font-medium"
                    >
                      <Code size={16} />
                      Code
                    </a>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-xs rounded-full font-medium mb-3">
                  {item.category}
                </span>

                <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">{item.title}</h3>

                <p className="text-muted-foreground text-sm mb-4">{item.description}</p>

                <div className="flex flex-wrap gap-2">
                  {item.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-secondary border border-border rounded text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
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
