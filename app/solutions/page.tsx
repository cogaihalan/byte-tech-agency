import { SolutionsSection } from "@/components/solutions-section"
import { CTASection } from "@/components/cta-section"

export default function Solutions() {
  return (
    <>
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-4">Các Giải Pháp Của Chúng Tôi</h1>
          <p className="text-xl text-muted-foreground">
            Các dịch vụ công nghệ toàn diện được thiết kế để giúp doanh nghiệp của bạn phát triển
          </p>
        </div>
      </section>

      <SolutionsSection />
      <CTASection />
    </>
  )
}
