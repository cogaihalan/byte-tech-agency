import { PortfolioSection } from "@/components/portfolio-section"
import { CaseStudiesSection } from "@/components/case-studies-section"
import { ClientTestimonialsSection } from "@/components/client-testimonials-section"
import { CTASection } from "@/components/cta-section"

export default function Portfolio() {
  return (
    <>
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-4">Portfolio Của BYTE</h1>
          <p className="text-xl text-muted-foreground">
            Khám phá các dự án thực tế mà chúng tôi đã hoàn thành cho hàng trăm khách hàng
          </p>
        </div>
      </section>

      <PortfolioSection />
      <CaseStudiesSection />
      <ClientTestimonialsSection />
      <CTASection />
    </>
  )
}
