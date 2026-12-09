import { Target, Users, Award, Zap } from "lucide-react";
import { Card, CardContent } from "./ui/card";

export function About() {
  const values = [
    {
      icon: Target,
      title: "الدقة والاحترافية",
      description: "نلتزم بأعلى معايير الجودة في كل مشروع نعمل عليه",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: Users,
      title: "فريق متخصص",
      description: "فريق من المطورين والمصممين ذوي الخبرة والكفاءة العالية",
      gradient: "from-red-500 to-pink-500"
    },
    {
      icon: Award,
      title: "حلول مبتكرة",
      description: "نستخدم أحدث التقنيات لتقديم حلول مبتكرة وفعالة",
      gradient: "from-pink-500 to-purple-500"
    },
    {
      icon: Zap,
      title: "تنفيذ سريع",
      description: "نلتزم بالمواعيد ونسلم المشاريع في الوقت المحدد",
      gradient: "from-purple-500 to-orange-500"
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-950 relative">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#80808012_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 rounded-full mb-6 text-sm uppercase tracking-wider">
            من نحن
          </div>
          <h2 className="mb-6 text-white max-w-3xl mx-auto">
            نبني <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">المستقبل الرقمي</span> بخبرة وابتكار
          </h2>
          <p className="max-w-2xl mx-auto text-gray-400">
            rayan dev هي شركة رائدة في مجال تطوير البرمجيات، نساعد الشركات والأفراد على تحقيق 
            أهدافهم الرقمية من خلال حلول تقنية متطورة ومبتكرة
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card key={index} className="bg-slate-900/50 border-slate-800 hover:border-orange-500/30 transition-all group backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="relative mb-4 inline-block">
                    <div className={`w-16 h-16 bg-gradient-to-br ${value.gradient} rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="text-white" size={32} />
                    </div>
                    <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} blur-xl opacity-0 group-hover:opacity-50 transition-opacity rounded-lg`}></div>
                  </div>
                  <h3 className="mb-2 text-white">{value.title}</h3>
                  <p className="text-gray-400">{value.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}