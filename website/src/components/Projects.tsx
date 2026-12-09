import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ExternalLink } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Projects() {
  const projects = [
    {
      title: "منصة التجارة الإلكترونية",
      description: "منصة متكاملة للتسوق الإلكتروني مع نظام دفع آمن وإدارة متقدمة للمنتجات",
      tags: ["React", "Node.js", "MongoDB"],
      image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&h=600&fit=crop",
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "تطبيق إدارة المشاريع",
      description: "تطبيق لإدارة المشاريع والمهام مع ميزات التعاون الجماعي والتتبع",
      tags: ["React Native", "Firebase", "TypeScript"],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
      gradient: "from-red-500 to-pink-500"
    },
    {
      title: "نظام إدارة المحتوى",
      description: "نظام CMS مخصص لإدارة المحتوى بسهولة مع لوحة تحكم متقدمة",
      tags: ["Next.js", "PostgreSQL", "Tailwind"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      gradient: "from-pink-500 to-purple-500"
    },
    {
      title: "منصة التعليم الإلكتروني",
      description: "منصة تعليمية تفاعلية مع دورات مباشرة واختبارات وشهادات",
      tags: ["React", "WebRTC", "AWS"],
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop",
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      title: "تطبيق الحجوزات",
      description: "تطبيق موبايل لحجز الخدمات مع نظام إشعارات وتقييمات",
      tags: ["Flutter", "REST API", "Redis"],
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
      gradient: "from-indigo-500 to-blue-500"
    },
    {
      title: "لوحة تحليلات البيانات",
      description: "لوحة تحكم تحليلية متقدمة مع رسوم بيانية تفاعلية وتقارير مفصلة",
      tags: ["Vue.js", "D3.js", "GraphQL"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      gradient: "from-blue-500 to-orange-500"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-950 relative">
      {/* Dots pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#80808020_1px,transparent_0)] bg-[size:40px_40px]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 rounded-full mb-6 text-sm uppercase tracking-wider">
            أعمالنا
          </div>
          <h2 className="mb-6 text-white">
            مشاريع <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">نفخر بإنجازها</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-400">
            استكشف مجموعة من المشاريع المميزة التي قمنا بتطويرها وتسليمها بنجاح
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="bg-slate-900/50 border-slate-800 hover:border-orange-500/30 transition-all overflow-hidden group cursor-pointer backdrop-blur-sm">
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-90 transition-opacity flex items-center justify-center`}>
                  <div className="text-white flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <span>عرض التفاصيل</span>
                    <ExternalLink size={16} />
                  </div>
                </div>
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.gradient}`}></div>
              </div>
              <CardContent className="p-6">
                <h3 className="mb-2 text-white">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <Badge key={idx} variant="secondary" className="bg-slate-800 text-gray-300 border-slate-700">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}