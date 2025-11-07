import { AboutSection } from "@/components/about-section"
import { SolutionsSection } from "@/components/solutions-section"
import { CTASection } from "@/components/cta-section"

export default function About() {
  return (
    <>
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-4">Giới thiệu về BYTE</h1>
          <p className="text-xl text-muted-foreground">
            Công ty công nghệ hàng đầu tại Việt Nam, chuyên cung cấp các giải pháp phần mềm toàn diện
          </p>
        </div>
      </section>

      <AboutSection />
      <SolutionsSection />
      <CTASection />
    </>
  )
}
