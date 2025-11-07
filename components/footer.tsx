import Image from "next/image"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    "Công ty": [
      { label: "Giới thiệu", href: "about" },
      { label: "Tuyển dụng", href: "careers" },
      { label: "Tin tức", href: "news" },
    ],
    "Giải pháp": [
      { label: "Web Development", href: "solutions" },
      { label: "Mobile Apps", href: "solutions" },
      { label: "Cloud Solutions", href: "solutions" },
    ],
    "Hỗ trợ": [
      { label: "Trợ giúp", href: "help" },
      { label: "Liên hệ", href: "contact" },
    ],
  }

  return (
    <footer className="bg-secondary text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold bg-linear-to-r from-accent to-primary bg-clip-text text-transparent mb-4">
              <Image src="/images/logo.png" alt="BYTE" width={100} height={100} />
            </h3>
            <p className="text-muted-foreground text-sm">
              Công ty công nghệ hàng đầu tại Việt Nam, cung cấp các giải pháp phần mềm toàn diện.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8">
            <p className="text-xs text-muted-foreground text-center">&copy; {currentYear} BYTE. Copyright reserved.</p>
        </div>
      </div>
    </footer>
  )
}
