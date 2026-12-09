import { Button } from "./ui/button";
import { ArrowLeft, Code2, Sparkles, Zap } from "lucide-react";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 bg-slate-950">
      {/* Grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      
      {/* Gradient orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-orange-500/30 rounded-full blur-[128px] animate-pulse"></div>
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-red-500/20 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 rounded-full mb-8 backdrop-blur-sm">
          <Zap size={16} className="animate-pulse" />
          <span className="text-sm uppercase tracking-wider">Innovation & Excellence</span>
        </div>

        <h1 className="max-w-5xl mx-auto mb-8 text-white">
          نبتكر{" "}
          <span className="relative inline-block">
            <span className="relative z-10 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">
              تجارب رقمية
            </span>
            <span className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-orange-500/30 to-red-500/30 blur-lg"></span>
          </span>
          {" "}استثنائية
        </h1>

        <p className="max-w-3xl mx-auto text-gray-400 mb-12 text-lg">
          شركة rayan dev متخصصة في تطوير الحلول البرمجية المتطورة والمبتكرة.
          نحول رؤيتك إلى منتجات رقمية عالية الجودة باستخدام أحدث التقنيات
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap mb-20">
          <Button 
            size="lg" 
            onClick={scrollToContact} 
            className="gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 shadow-lg shadow-orange-500/50 px-8"
          >
            ابدأ مشروعك
            <ArrowLeft size={18} />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="gap-2 border-orange-500/30 text-orange-500 hover:bg-orange-500/10"
          >
            <Code2 size={18} />
            شاهد أعمالنا
          </Button>
        </div>

        {/* Stats with modern design */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {[
            { number: "50+", label: "مشروع مكتمل", color: "from-orange-500 to-red-500" },
            { number: "30+", label: "عميل سعيد", color: "from-red-500 to-pink-500" },
            { number: "5+", label: "سنوات خبرة", color: "from-pink-500 to-purple-500" },
            { number: "100%", label: "رضا العملاء", color: "from-purple-500 to-orange-500" }
          ].map((stat, index) => (
            <div key={index} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" 
                   style={{ background: `linear-gradient(135deg, ${stat.color})` }}></div>
              <div className="relative p-6 bg-slate-900/50 border border-slate-800 rounded-lg backdrop-blur-sm hover:border-orange-500/30 transition-all">
                <div className={`bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}