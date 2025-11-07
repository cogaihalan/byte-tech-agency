import { ContactSection } from "@/components/contact-section"

export default function Contact() {
  return (
    <>
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-4">Liên Hệ Với BYTE</h1>
          <p className="text-xl text-muted-foreground">Hãy gửi cho chúng tôi thông tin về dự án của bạn</p>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
