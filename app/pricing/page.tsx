import { PricingSection } from "@/components/pricing-section"
import { WhyChooseUsSection } from "@/components/why-choose-us-section"
import { CTASection } from "@/components/cta-section"

export default function Pricing() {
  return (
    <>
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-4">Bảng Giá & Dịch Vụ</h1>
          <p className="text-xl text-muted-foreground">
            Các gói dịch vụ linh hoạt được thiết kế để phù hợp với ngân sách của bạn
          </p>
        </div>
      </section>

      <PricingSection />
      <WhyChooseUsSection />
      <CTASection />
    </>
  )
}
