import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-slate-900/95 backdrop-blur-sm shadow-lg shadow-orange-500/10" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-tr from-orange-500 via-red-500 to-pink-500 rounded-md rotate-6 flex items-center justify-center shadow-lg shadow-orange-500/50">
                <span className="text-white -rotate-6">RD</span>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
            </div>
            <div>
              <span className="text-xl block">rayan dev</span>
              <span className="text-xs text-orange-500">Development Studio</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection("home")} className="text-sm uppercase tracking-wider hover:text-orange-500 transition-colors relative group">
              الرئيسية
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300"></span>
            </button>
            <button onClick={() => scrollToSection("about")} className="text-sm uppercase tracking-wider hover:text-orange-500 transition-colors relative group">
              من نحن
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300"></span>
            </button>
            <button onClick={() => scrollToSection("services")} className="text-sm uppercase tracking-wider hover:text-orange-500 transition-colors relative group">
              الخدمات
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300"></span>
            </button>
            <button onClick={() => scrollToSection("projects")} className="text-sm uppercase tracking-wider hover:text-orange-500 transition-colors relative group">
              المشاريع
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300"></span>
            </button>
            <Button 
              onClick={() => scrollToSection("contact")} 
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 shadow-lg shadow-orange-500/50"
            >
              تواصل معنا
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-orange-500"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4 bg-slate-800/50 rounded-lg p-4 backdrop-blur-md">
            <button onClick={() => scrollToSection("home")} className="hover:text-orange-500 transition-colors text-right uppercase tracking-wider text-sm">
              الرئيسية
            </button>
            <button onClick={() => scrollToSection("about")} className="hover:text-orange-500 transition-colors text-right uppercase tracking-wider text-sm">
              من نحن
            </button>
            <button onClick={() => scrollToSection("services")} className="hover:text-orange-500 transition-colors text-right uppercase tracking-wider text-sm">
              الخدمات
            </button>
            <button onClick={() => scrollToSection("projects")} className="hover:text-orange-500 transition-colors text-right uppercase tracking-wider text-sm">
              المشاريع
            </button>
            <button onClick={() => scrollToSection("contact")} className="hover:text-orange-500 transition-colors text-right uppercase tracking-wider text-sm">
              تواصل معنا
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}