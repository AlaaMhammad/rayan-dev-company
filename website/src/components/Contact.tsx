import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("تم إرسال رسالتك بنجاح! سنتواصل معك قريباً");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      value: "contact@rayandev.dz",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: Phone,
      title: "الهاتف",
      value: "+213 770 123 456",
      gradient: "from-red-500 to-pink-500"
    },
    {
      icon: MapPin,
      title: "العنوان",
      value: "وهران، الجزائر",
      gradient: "from-pink-500 to-purple-500"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-slate-900 relative">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(30deg,#80808008_12%,transparent_12.5%,transparent_87%,#80808008_87.5%,#80808008),linear-gradient(150deg,#80808008_12%,transparent_12.5%,transparent_87%,#80808008_87.5%,#80808008)] bg-[length:20px_35px]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 rounded-full mb-6 text-sm uppercase tracking-wider">
            تواصل معنا
          </div>
          <h2 className="mb-6 text-white">
            لنبدأ <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">مشروعك معاً</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-400">
            نحن هنا للإجابة على استفساراتك ومساعدتك في تحقيق أهدافك الرقمية
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="lg:col-span-2">
            <Card className="bg-slate-950/50 border-slate-800 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white">أرسل لنا رسالة</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-2 text-gray-300">الاسم</label>
                      <Input
                        placeholder="اسمك الكامل"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="bg-slate-900 border-slate-700 text-white focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block mb-2 text-gray-300">البريد الإلكتروني</label>
                      <Input
                        type="email"
                        placeholder="email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="bg-slate-900 border-slate-700 text-white focus:border-orange-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block mb-2 text-gray-300">رقم الهاتف</label>
                    <Input
                      type="tel"
                      placeholder="+213 770 123 456"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="bg-slate-900 border-slate-700 text-white focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-gray-300">الرسالة</label>
                    <Textarea
                      placeholder="اكتب رسالتك هنا..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      className="bg-slate-900 border-slate-700 text-white focus:border-orange-500"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 shadow-lg shadow-orange-500/50"
                  >
                    <Send size={18} />
                    إرسال الرسالة
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <Card key={index} className="bg-slate-950/50 border-slate-800 hover:border-orange-500/30 transition-all group backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="relative">
                        <div className={`w-12 h-12 bg-gradient-to-br ${info.gradient} rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg`}>
                          <Icon className="text-white" size={24} />
                        </div>
                        <div className={`absolute inset-0 bg-gradient-to-br ${info.gradient} blur-xl opacity-0 group-hover:opacity-50 transition-opacity rounded-lg`}></div>
                      </div>
                      <div className="flex-1">
                        <h4 className="mb-1 text-white">{info.title}</h4>
                        <p className="text-gray-400">{info.value}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            <Card className="bg-gradient-to-br from-orange-500 to-red-500 border-0 text-white shadow-lg shadow-orange-500/50">
              <CardContent className="p-6">
                <h4 className="mb-2">ساعات العمل</h4>
                <p className="opacity-90">الأحد - الخميس</p>
                <p className="opacity-90">9:00 صباحاً - 6:00 مساءً</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}