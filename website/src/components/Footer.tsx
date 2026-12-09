import { Facebook, Twitter, Linkedin, Github, Instagram } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "روابط سريعة",
      links: ["الرئيسية", "من نحن", "الخدمات", "المشاريع"]
    },
    {
      title: "الخدمات",
      links: ["تطوير الويب", "تطبيقات الموبايل", "تصميم UI/UX", "الدعم الفني"]
    },
    {
      title: "تواصل معنا",
      links: ["contact@rayandev.dz", "+213 770 123 456", "وهران، الجزائر"]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: "#" },
    { icon: Twitter, href: "#" },
    { icon: Linkedin, href: "#" },
    { icon: Github, href: "#" },
    { icon: Instagram, href: "#" }
  ];

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800 relative">
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-orange-500 to-transparent"></div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo and description */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-tr from-orange-500 via-red-500 to-pink-500 rounded-md rotate-6 flex items-center justify-center shadow-lg shadow-orange-500/50">
                  <span className="text-white -rotate-6">RD</span>
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <span className="text-lg block">rayan dev</span>
                <span className="text-xs text-orange-500">Development Studio</span>
              </div>
            </div>
            <p className="text-gray-400 mb-4 text-sm">
              نحول أفكارك إلى واقع رقمي من خلال حلول برمجية مبتكرة ومتطورة
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-slate-900 hover:bg-gradient-to-r hover:from-orange-500 hover:to-red-500 rounded-lg flex items-center justify-center transition-all border border-slate-800 hover:border-transparent"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer links */}
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h4 className="mb-4 text-white">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, idx) => (
                  <li key={idx}>
                    <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} rayan dev. جميع الحقوق محفوظة
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
              سياسة الخصوصية
            </a>
            <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
              الشروط والأحكام
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}