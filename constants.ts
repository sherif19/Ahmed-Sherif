
import { PortfolioData } from './types';

export const INITIAL_DATA: PortfolioData = {
  name: "محمد أحمد",
  title: "مطور واجهات أمامية أول (Senior Frontend Developer)",
  bio: "شغوف ببناء تجارب مستخدم مذهلة وتطبيقات ويب عالية الأداء. أمتلك خبرة تزيد عن 5 سنوات في العمل مع أحدث التقنيات.",
  profileImage: "https://picsum.photos/400/400",
  cvUrl: "#",
  adminConfig: {
    username: "admin",
    password: "admin"
  },
  experiences: [
    {
      id: "1",
      company: "شركة الحلول الذكية",
      position: "مطور واجهات أمامية",
      period: "2021 - الحالي",
      description: "قيادة فريق تطوير الواجهات لبناء لوحات تحكم متقدمة باستخدام React و Tailwind CSS."
    },
    {
      id: "2",
      company: "وكالة الإبداع الرقمي",
      position: "مطور جافا سكريبت",
      period: "2019 - 2021",
      description: "تطوير مواقع تجارة إلكترونية سريعة ومتجاوبة مع كافة الشاشات."
    }
  ],
  projects: [
    {
      id: "1",
      title: "منصة التعليم الذكي",
      shortDescription: "نظام إدارة تعلم متكامل للمعلمين والطلاب.",
      fullDescription: "مشروع ضخم يهدف لتسهيل العملية التعليمية عن بعد، يوفر ميزات مثل الفصول الافتراضية، رفع الملفات، ونظام الاختبارات الآلي. تم استخدام React و Node.js في التطوير.",
      imageUrl: "https://picsum.photos/600/400?random=1",
      technologies: ["React", "TypeScript", "Tailwind"],
      link: "https://example.com"
    },
    {
      id: "2",
      title: "تطبيق التوصيل السريع",
      shortDescription: "تطبيق لتتبع وإدارة شحنات التوصيل في الوقت الفعلي.",
      fullDescription: "تطبيق مخصص لشركات اللوجستيات يتيح تتبع السائقين عبر الخريطة وإدارة الطلبات بكفاءة عالية مع نظام إشعارات فوري.",
      imageUrl: "https://picsum.photos/600/400?random=2",
      technologies: ["React Native", "Firebase", "Google Maps API"],
      link: "https://example.com"
    }
  ],
  skills: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Node.js", "Next.js", "GraphQL", "Git"],
  achievements: [
    {
      id: "1",
      imageUrl: "https://picsum.photos/400/300?random=10",
      caption: "شهادة إتمام هندسة البرمجيات المتقدمة"
    },
    {
      id: "2",
      imageUrl: "https://picsum.photos/400/300?random=11",
      caption: "جائزة أفضل مطور للعام 2023"
    }
  ],
  showAchievements: true,
  contact: {
    email: "mohamed@example.com",
    phone: "+20123456789",
    linkedin: "linkedin.com/in/mohamed",
    github: "github.com/mohamed",
    whatsapp: "20123456789",
    youtube: "youtube.com/@mohamed"
  },
  socialVisibility: {
    linkedin: true,
    github: true,
    whatsapp: true,
    youtube: true
  }
};
