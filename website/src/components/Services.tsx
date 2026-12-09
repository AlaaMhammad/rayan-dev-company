import { Globe, Smartphone, Code, Palette, Database, Settings } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function Services() {
  const services = [
    {
      icon: Globe,
      title: "تطوير مواقع الويب",
      description: "تصميم وتطوير مواقع ويب احترافية وسريعة الاستجابة باستخدام أحدث التقنيات مثل React و Next.js",
      features: ["تصميم متجاوب", "أداء عالي", "SEO محسّن"],
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: Smartphone,
      title: "تطبيقات الموبايل",
      description: "تطوير تطبيقات موبايل متقدمة لأنظمة iOS و Android بواجهات مستخدم سلسة وأداء ممتاز",
      features: ["تطبيقات أصلية", "تطبيقات هجينة", "واجهات سلسة"],
      gradient: "from-red-500 to-pink-500"
    },
    {
      icon: Code,
      title: "تطوير البرمجيات",
      description: "حلول برمجية مخصصة تلبي احتياجات عملك الفريدة مع كود نظيف وموثق جيداً",
      features: ["حلول مخصصة", "كود نظيف", "صيانة مستمرة"],
      gradient: "from-pink-500 to-purple-500"
    },
    {
      icon: Palette,
      title: "تصميم UI/UX",
      description: "تصميم واجهات مستخدم جذابة وتجارب مستخدم مميزة تحقق أهدافك التجارية",
      features: ["تصميم حديث", "تجربة مستخدم", "نماذج تفاعلية"],
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      icon: Database,
      title: "قواعد البيانات",
      description: "تصميم وإدارة قواعد بيانات قوية وآمنة تدعم نمو مشروعك",
      features: ["أمان عالي", "أداء محسّن", "نسخ احتياطي"],
      gradient: "from-indigo-500 to-blue-500"
    },
    {
      icon: Settings,
      title: "الدعم الفني",
      description: "دعم فني مستمر وصيانة دورية لضمان عمل أنظمتك بكفاءة عالية",
      features: ["دعم 24/7", "تحديثات دورية", "حل سريع"],
      gradient: "from-blue-500 to-orange-500"
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-900 relative">
      {/* Diagonal stripes pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, #fff 35px, #fff 37px)'
      }}></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 rounded-full mb-6 text-sm uppercase tracking-wider">
            خدماتنا
          </div>
          <h2 className="mb-6 text-white">
            حلول تقنية <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">شاملة ومتكاملة</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-400">
            مجموعة واسعة من الخدمات التقنية المصممة لتلبية جميع احتياجاتك الرقمية
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="bg-slate-950/50 border-slate-800 hover:border-orange-500/30 transition-all hover:translate-y-[-4px] group backdrop-blur-sm">
                <CardHeader>
                  <div className="relative mb-4 inline-block">
                    <div className={`w-14 h-14 bg-gradient-to-br ${service.gradient} rounded-lg flex items-center justify-center shadow-lg`}>
                      <Icon className="text-white" size={28} />
                    </div>
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} blur-xl opacity-50 rounded-lg`}></div>
                  </div>
                  <CardTitle className="text-white">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                        <div className={`w-1.5 h-1.5 bg-gradient-to-r ${service.gradient} rounded-full`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}