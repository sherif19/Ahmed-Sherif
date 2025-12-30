
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Download, Github, Linkedin, Mail, Phone, ExternalLink, 
  Plus, Trash, Save, Edit2, LogIn, ChevronLeft, LayoutDashboard, Home,
  Cpu, Briefcase, Rocket, Send, Sparkles, LogOut, User, Link as LinkIcon, 
  Image as ImageIcon, Youtube, MessageCircle, Eye, EyeOff, Trophy, Settings, Lock
} from 'lucide-react';
import { INITIAL_DATA } from './constants';
import { PortfolioData, Project, Experience, Achievement } from './types';
import { improveDescription } from './services/geminiService';

// --- Components ---

const Navbar = ({ isAdmin }: { isAdmin?: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass-card px-6 py-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          PROFOLIO.
        </Link>
        
        <div className="hidden md:flex gap-8 font-medium">
          <Link to="/" className="hover:text-blue-400 transition-colors">الرئيسية</Link>
          <a href="#experience" className="hover:text-blue-400 transition-colors">الخبرة</a>
          <a href="#projects" className="hover:text-blue-400 transition-colors">المشاريع</a>
          <a href="#skills" className="hover:text-blue-400 transition-colors">المهارات</a>
          <a href="#contact" className="hover:text-blue-400 transition-colors">اتصل بي</a>
        </div>

        <div className="flex items-center gap-4">
          {isAdmin ? (
            <Link to="/dashboard" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl transition-all shadow-lg shadow-blue-900/40">
              <LayoutDashboard size={18} />
              <span className="hidden sm:inline">لوحة التحكم</span>
            </Link>
          ) : (
            <Link to="/login" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
              <LogIn size={18} />
              <span className="hidden sm:inline">دخول</span>
            </Link>
          )}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pt-4 flex flex-col gap-4 border-t border-white/10 mt-4 pb-4"
          >
            <Link to="/" onClick={() => setIsOpen(false)}>الرئيسية</Link>
            <a href="#experience" onClick={() => setIsOpen(false)}>الخبرة</a>
            <a href="#projects" onClick={() => setIsOpen(false)}>المشاريع</a>
            <a href="#skills" onClick={() => setIsOpen(false)}>المهارات</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- Sections ---

const SocialLinks = ({ data, className = "" }: { data: PortfolioData, className?: string }) => (
  <div className={`flex items-center gap-4 ${className}`}>
    {data.socialVisibility.github && (
      <a href={`https://${data.contact.github}`} target="_blank" className="p-4 glass-card rounded-2xl hover:bg-white/10 hover:scale-110 transition-all text-slate-300"><Github /></a>
    )}
    {data.socialVisibility.linkedin && (
      <a href={`https://${data.contact.linkedin}`} target="_blank" className="p-4 glass-card rounded-2xl hover:bg-white/10 hover:scale-110 transition-all text-slate-300"><Linkedin /></a>
    )}
    {data.socialVisibility.whatsapp && (
      <a href={`https://wa.me/${data.contact.whatsapp}`} target="_blank" className="p-4 glass-card rounded-2xl hover:bg-white/10 hover:scale-110 transition-all text-slate-300 text-emerald-400"><MessageCircle /></a>
    )}
    {data.socialVisibility.youtube && (
      <a href={`https://${data.contact.youtube}`} target="_blank" className="p-4 glass-card rounded-2xl hover:bg-white/10 hover:scale-110 transition-all text-slate-300 text-red-500"><Youtube /></a>
    )}
  </div>
);

const Hero = ({ data }: { data: PortfolioData }) => (
  <section className="min-h-screen pt-32 pb-20 container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="flex-1 space-y-8"
    >
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold">
        <Sparkles size={16} /> متاح لمشاريع جديدة
      </div>
      <h1 className="text-5xl md:text-8xl font-black leading-[1.1]">
        أهلاً، أنا <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
          {data.name}
        </span>
      </h1>
      <p className="text-2xl text-slate-300 font-medium border-r-4 border-blue-600 pr-4">{data.title}</p>
      <p className="text-slate-400 max-w-xl leading-relaxed text-lg">
        {data.bio}
      </p>
      <div className="flex flex-wrap gap-6 pt-4">
        <a 
          href={data.cvUrl} 
          target="_blank"
          className="bg-white text-slate-900 hover:bg-blue-50 px-8 py-4 rounded-2xl font-black flex items-center gap-3 transform transition-all hover:scale-105 hover:-rotate-1 shadow-2xl"
        >
          <Download size={20} />
          تحميل CV
        </a>
        <SocialLinks data={data} />
      </div>
    </motion.div>
    
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 100 }}
      className="flex-1 relative"
    >
      <div className="relative z-10 group">
        <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
        <img 
          src={data.profileImage} 
          alt={data.name} 
          className="w-80 h-80 md:w-[500px] md:h-[500px] object-cover rounded-[2.5rem] border-8 border-white/5 shadow-2xl relative z-10"
        />
        <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-2xl z-20 hidden lg:block animate-bounce">
          <p className="text-blue-400 font-bold text-xl">+5 سنوات</p>
          <p className="text-sm text-slate-400">خبرة في التطوير</p>
        </div>
      </div>
    </motion.div>
  </section>
);

// Added React.FC to handle key prop correctly in list rendering and avoid TS error 614
const AchievementCard: React.FC<{ achievement: Achievement, index: number }> = ({ achievement, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    className="glass-card rounded-2xl overflow-hidden hover:translate-y-[-5px] transition-all"
  >
    <div className="aspect-[4/3] overflow-hidden">
      <img src={achievement.imageUrl} alt={achievement.caption} className="w-full h-full object-cover" />
    </div>
    <div className="p-4">
      <p className="text-slate-300 text-center font-bold">{achievement.caption}</p>
    </div>
  </motion.div>
);

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    className="group glass-card rounded-[2rem] overflow-hidden flex flex-col h-full hover:border-blue-500/30 transition-all duration-500"
  >
    <div className="h-64 overflow-hidden relative">
      <img 
        src={project.imageUrl} 
        alt={project.title} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent opacity-80"></div>
      <div className="absolute bottom-4 right-4 left-4 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {project.technologies.slice(0, 3).map(tech => (
          <span key={tech} className="text-[10px] uppercase font-bold px-3 py-1 bg-blue-600/20 backdrop-blur-md rounded-full text-blue-300 border border-blue-500/20 whitespace-nowrap">
            {tech}
          </span>
        ))}
      </div>
    </div>
    <div className="p-8 flex flex-col flex-1">
      <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors">{project.title}</h3>
      <p className="text-slate-400 leading-relaxed mb-8 flex-1 line-clamp-3">{project.shortDescription}</p>
      <Link 
        to={`/project/${project.id}`} 
        className="inline-flex items-center gap-2 font-bold text-white group/btn"
      >
        <span>استكشاف المشروع</span>
        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover/btn:bg-blue-600 group-hover/btn:translate-x-[-5px] transition-all">
          <ChevronLeft size={18} />
        </div>
      </Link>
    </div>
  </motion.div>
);

// --- Dashboard ---

const Dashboard = ({ data, setData, onLogout }: { data: PortfolioData, setData: (d: PortfolioData) => void, onLogout: () => void }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'exp' | 'projects' | 'skills' | 'contact' | 'achievements' | 'settings'>('profile');
  const [isImproving, setIsImproving] = useState(false);

  const handleImproveDescription = async (field: string, currentText: string) => {
    setIsImproving(true);
    const improved = await improveDescription(currentText);
    if (field === 'bio') setData({ ...data, bio: improved });
    setIsImproving(false);
  };

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: 'مشروع جديد',
      shortDescription: 'وصف مختصر للمشروع يظهر في القائمة الرئيسية.',
      fullDescription: 'وصف تفصيلي كامل للمشروع يظهر في الصفحة المنفصلة.',
      imageUrl: 'https://picsum.photos/800/600',
      technologies: ['React', 'CSS'],
      link: '#'
    };
    setData({ ...data, projects: [newProject, ...data.projects] });
  };

  const addAchievement = () => {
    const newAchievement: Achievement = {
      id: Date.now().toString(),
      imageUrl: 'https://picsum.photos/400/300',
      caption: 'إنجاز جديد'
    };
    setData({ ...data, achievements: [newAchievement, ...data.achievements] });
  };

  return (
    <div className="min-h-screen pt-28 pb-12 flex flex-col lg:flex-row gap-8 container mx-auto px-6">
      <div className="lg:w-72 flex flex-col gap-2">
        <div className="glass-card p-4 rounded-3xl flex flex-col gap-2">
          {[
            { id: 'profile', label: 'الملف الشخصي', icon: User },
            { id: 'exp', label: 'الخبرات', icon: Briefcase },
            { id: 'projects', label: 'المشاريع', icon: Rocket },
            { id: 'skills', label: 'المهارات', icon: Cpu },
            { id: 'achievements', label: 'الإنجازات', icon: Trophy },
            { id: 'contact', label: 'وسائل التواصل', icon: Mail },
            { id: 'settings', label: 'الإعدادات', icon: Settings },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`p-4 rounded-2xl text-right transition-all font-bold flex items-center gap-3 ${
                activeTab === tab.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-900/40' : 'hover:bg-white/5 text-slate-400'
              }`}
            >
              <tab.icon size={20} />
              {tab.label}
            </button>
          ))}
          <button 
            onClick={onLogout} 
            className="p-4 rounded-2xl text-red-400 hover:bg-red-500/10 transition-all font-bold flex items-center gap-3 mt-4 border-t border-white/5 pt-6"
          >
            <LogOut size={20} /> خروج
          </button>
        </div>
      </div>

      <div className="flex-1">
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-8 md:p-12 rounded-[2.5rem] min-h-[600px] shadow-2xl"
        >
          {activeTab === 'profile' && (
            <div className="space-y-8 max-w-3xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-600/20 rounded-2xl text-blue-400"><User size={32} /></div>
                <h2 className="text-3xl font-black">إعدادات الهوية</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm font-bold">الاسم الكامل</label>
                  <input type="text" value={data.name} onChange={e => setData({...data, name: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-blue-500 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm font-bold">المسمى الوظيفي</label>
                  <input type="text" value={data.title} onChange={e => setData({...data, title: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:border-blue-500 outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm font-bold flex items-center gap-2"><ImageIcon size={14} /> رابط الصورة الشخصية</label>
                  <input type="text" value={data.profileImage} onChange={e => setData({...data, profileImage: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4" />
                </div>
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm font-bold flex items-center gap-2"><LinkIcon size={14} /> رابط CV</label>
                  <input type="text" value={data.cvUrl} onChange={e => setData({...data, cvUrl: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <label className="text-slate-400 text-sm font-bold">النبذة الشخصية (Bio)</label>
                  <button 
                    onClick={() => handleImproveDescription('bio', data.bio)}
                    disabled={isImproving}
                    className="flex items-center gap-2 text-xs text-blue-400 bg-blue-400/10 px-4 py-2 rounded-full font-bold"
                  >
                    <Sparkles size={14} /> {isImproving ? 'جاري التحسين...' : 'تحسين بالذكاء الاصطناعي'}
                  </button>
                </div>
                <textarea rows={5} value={data.bio} onChange={e => setData({...data, bio: e.target.value})} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 outline-none resize-none"></textarea>
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-8 max-w-4xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-emerald-600/20 rounded-2xl text-emerald-400"><Mail size={32} /></div>
                <h2 className="text-3xl font-black">وسائل التواصل والظهور</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {/* Email & Phone */}
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm font-bold">البريد الإلكتروني</label>
                  <input type="email" value={data.contact.email} onChange={e => setData({...data, contact: {...data.contact, email: e.target.value}})} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4" />
                </div>
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm font-bold">رقم الهاتف</label>
                  <input type="text" value={data.contact.phone} onChange={e => setData({...data, contact: {...data.contact, phone: e.target.value}})} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4" />
                </div>

                {/* Socials with Visibility Toggles */}
                {[
                  { key: 'github', label: 'GitHub', icon: Github, color: 'text-white' },
                  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, color: 'text-blue-400' },
                  { key: 'whatsapp', label: 'WhatsApp (بدون +)', icon: MessageCircle, color: 'text-emerald-400' },
                  { key: 'youtube', label: 'YouTube', icon: Youtube, color: 'text-red-500' },
                ].map((item) => (
                  <div key={item.key} className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-4">
                    <div className="flex justify-between items-center">
                      <div className={`flex items-center gap-2 font-bold ${item.color}`}>
                        <item.icon size={18} /> {item.label}
                      </div>
                      <button 
                        onClick={() => setData({
                          ...data, 
                          socialVisibility: {
                            ...data.socialVisibility, 
                            [item.key]: !data.socialVisibility[item.key as keyof typeof data.socialVisibility]
                          }
                        })}
                        className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black transition-all ${
                          data.socialVisibility[item.key as keyof typeof data.socialVisibility] 
                          ? 'bg-emerald-500/20 text-emerald-400' 
                          : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {data.socialVisibility[item.key as keyof typeof data.socialVisibility] ? <Eye size={14}/> : <EyeOff size={14}/>}
                        {data.socialVisibility[item.key as keyof typeof data.socialVisibility] ? 'مرئي' : 'مخفي'}
                      </button>
                    </div>
                    <input 
                      type="text" 
                      value={data.contact[item.key as keyof typeof data.contact]} 
                      onChange={e => setData({...data, contact: {...data.contact, [item.key]: e.target.value}})} 
                      className="w-full bg-slate-900 border border-white/5 rounded-xl p-3 text-sm" 
                      placeholder={`رابط ${item.label}`}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-amber-500/20 rounded-2xl text-amber-500"><Trophy size={32} /></div>
                  <h2 className="text-3xl font-black">إدارة الإنجازات</h2>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setData({...data, showAchievements: !data.showAchievements})}
                    className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${
                      data.showAchievements ? 'bg-emerald-600/20 text-emerald-400' : 'bg-red-600/20 text-red-400'
                    }`}
                  >
                    {data.showAchievements ? <Eye size={20} /> : <EyeOff size={20} />}
                    {data.showAchievements ? 'القسم مرئي' : 'القسم مخفي'}
                  </button>
                  <button onClick={addAchievement} className="bg-amber-600 hover:bg-amber-700 px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all">
                    <Plus size={20} /> إضافة إنجاز
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.achievements.map((ach) => (
                  <div key={ach.id} className="p-6 bg-white/5 rounded-3xl border border-white/10 space-y-4">
                    <div className="flex gap-4">
                      <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
                        <img src={ach.imageUrl} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 space-y-3">
                        <input 
                          type="text" 
                          value={ach.imageUrl} 
                          onChange={e => setData({...data, achievements: data.achievements.map(a => a.id === ach.id ? {...a, imageUrl: e.target.value} : a)})}
                          className="w-full bg-slate-900/50 border border-white/10 rounded-xl p-2 text-xs"
                          placeholder="رابط الصورة"
                        />
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            value={ach.caption} 
                            onChange={e => setData({...data, achievements: data.achievements.map(a => a.id === ach.id ? {...a, caption: e.target.value} : a)})}
                            className="flex-1 bg-slate-900/50 border border-white/10 rounded-xl p-2 text-sm font-bold"
                            placeholder="تعليق الإنجاز"
                          />
                          <button onClick={() => setData({...data, achievements: data.achievements.filter(a => a.id !== ach.id)})} className="p-2 text-red-400 hover:bg-red-400/10 rounded-xl"><Trash size={18} /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-8 max-w-md">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-slate-700/20 rounded-2xl text-slate-400"><Lock size={32} /></div>
                <h2 className="text-3xl font-black">إعدادات الدخول</h2>
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm font-bold">اسم المستخدم الجديد</label>
                  <input 
                    type="text" 
                    value={data.adminConfig.username} 
                    onChange={e => setData({...data, adminConfig: {...data.adminConfig, username: e.target.value}})} 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-slate-400 text-sm font-bold">كلمة المرور الجديدة</label>
                  <input 
                    type="password" 
                    value={data.adminConfig.password} 
                    onChange={e => setData({...data, adminConfig: {...data.adminConfig, password: e.target.value}})} 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4" 
                  />
                </div>
                <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl text-blue-400 text-sm">
                  سيتم حفظ التغييرات فوراً. تأكد من تذكر البيانات الجديدة لتتمكن من الدخول مرة أخرى.
                </div>
              </div>
            </div>
          )}

          {/* ... projects, exp, skills remain mostly same ... */}
          {activeTab === 'projects' && (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-purple-600/20 rounded-2xl text-purple-400"><Rocket size={32} /></div>
                  <h2 className="text-3xl font-black">إدارة المشاريع</h2>
                </div>
                <button onClick={addProject} className="bg-emerald-600 hover:bg-emerald-700 px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-emerald-900/20 transition-all">
                  <Plus size={20} /> إضافة مشروع
                </button>
              </div>
              <div className="grid grid-cols-1 gap-8">
                {data.projects.map((project) => (
                  <div key={project.id} className="p-8 bg-white/5 rounded-[2rem] border border-white/10 space-y-6">
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="w-full md:w-64 space-y-4">
                        <img src={project.imageUrl} className="w-full aspect-video object-cover rounded-2xl shadow-xl" alt="" />
                        <input type="text" placeholder="رابط الصورة" value={project.imageUrl} onChange={e => setData({...data, projects: data.projects.map(p => p.id === project.id ? {...p, imageUrl: e.target.value} : p)})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs" />
                      </div>
                      <div className="flex-1 space-y-4">
                        <div className="flex justify-between items-start">
                          <input type="text" value={project.title} onChange={e => setData({...data, projects: data.projects.map(p => p.id === project.id ? {...p, title: e.target.value} : p)})} className="text-2xl font-bold bg-transparent border-b border-transparent focus:border-blue-500 outline-none w-full" />
                          <button onClick={() => setData({...data, projects: data.projects.filter(p => p.id !== project.id)})} className="p-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-all"><Trash size={20} /></button>
                        </div>
                        <textarea value={project.shortDescription} onChange={e => setData({...data, projects: data.projects.map(p => p.id === project.id ? {...p, shortDescription: e.target.value} : p)})} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm" rows={2} placeholder="وصف مختصر" />
                        <textarea value={project.fullDescription} onChange={e => setData({...data, projects: data.projects.map(p => p.id === project.id ? {...p, fullDescription: e.target.value} : p)})} className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm" rows={4} placeholder="وصف تفصيلي" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === 'exp' && (
             <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-600/20 rounded-2xl text-blue-400"><Briefcase size={32} /></div>
                    <h2 className="text-3xl font-black">إدارة الخبرات</h2>
                  </div>
                  <button onClick={() => {
                    const newExp: Experience = { id: Date.now().toString(), company: 'شركة جديدة', position: 'منصب جديد', period: '2023 - الحالي', description: 'وصف التجربة...' };
                    setData({...data, experiences: [newExp, ...data.experiences]});
                  }} className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-2xl font-bold flex items-center gap-2">
                    <Plus size={20} /> إضافة خبرة
                  </button>
                </div>
                <div className="space-y-6">
                  {data.experiences.map(exp => (
                    <div key={exp.id} className="p-8 bg-white/5 rounded-3xl border border-white/10 space-y-4">
                      <div className="flex justify-between gap-4">
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input value={exp.company} onChange={e => setData({...data, experiences: data.experiences.map(ex => ex.id === exp.id ? {...ex, company: e.target.value} : ex)})} className="bg-white/5 border border-white/10 rounded-xl p-3 font-bold" placeholder="الشركة" />
                          <input value={exp.position} onChange={e => setData({...data, experiences: data.experiences.map(ex => ex.id === exp.id ? {...ex, position: e.target.value} : ex)})} className="bg-white/5 border border-white/10 rounded-xl p-3 font-bold" placeholder="المنصب" />
                        </div>
                        <button onClick={() => setData({...data, experiences: data.experiences.filter(ex => ex.id !== exp.id)})} className="p-3 text-red-400 hover:bg-red-400/10 rounded-xl"><Trash size={20} /></button>
                      </div>
                      <input value={exp.period} onChange={e => setData({...data, experiences: data.experiences.map(ex => ex.id === exp.id ? {...ex, period: e.target.value} : ex)})} className="w-full bg-white/5 border border-white/10 rounded-xl p-3" placeholder="الفترة الزمنية" />
                      <textarea value={exp.description} onChange={e => setData({...data, experiences: data.experiences.map(ex => ex.id === exp.id ? {...ex, description: e.target.value} : ex)})} className="w-full bg-white/5 border border-white/10 rounded-xl p-4" rows={3} placeholder="وصف المهام"></textarea>
                    </div>
                  ))}
                </div>
             </div>
          )}
          {activeTab === 'skills' && (
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-orange-600/20 rounded-2xl text-orange-400"><Cpu size={32} /></div>
                <h2 className="text-3xl font-black">إدارة المهارات</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {data.skills.map((skill, i) => (
                  <div key={i} className="px-5 py-2 bg-white/5 border border-white/10 rounded-full flex items-center gap-2 group hover:bg-white/10 transition-all">
                    <span>{skill}</span>
                    <button onClick={() => setData({...data, skills: data.skills.filter((_, idx) => idx !== i)})} className="text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"><X size={14} /></button>
                  </div>
                ))}
              </div>
              <div className="flex gap-4 max-w-md">
                <input id="skillInput" type="text" placeholder="أضف مهارة جديدة..." className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4 outline-none" />
                <button 
                  onClick={() => {
                    const input = document.getElementById('skillInput') as HTMLInputElement;
                    if(input.value) {
                      setData({...data, skills: [...data.skills, input.value]});
                      input.value = '';
                    }
                  }}
                  className="bg-blue-600 p-4 rounded-2xl hover:bg-blue-700 transition-all"
                >
                  <Plus />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

// --- HomePage Component ---

const HomePage = ({ data }: { data: PortfolioData }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-x-hidden">
    <Navbar />
    <Hero data={data} />
    
    <section id="experience" className="py-32 bg-slate-900/30">
      <div className="container mx-auto px-6">
        <div className="mb-20 text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter">رحلتي <span className="text-blue-500">المهنية</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">خبرات عملية ساهمت في بناء مهاراتي وتقديم حلول تقنية مبتكرة.</p>
        </div>
        <div className="max-w-4xl mx-auto space-y-12">
          {data.experiences.map((exp, idx) => (
            <motion.div 
              key={exp.id} 
              initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative pr-12 border-r-2 border-blue-600/20 pb-12 last:pb-0"
            >
              <div className="absolute top-0 right-[-11px] w-5 h-5 bg-blue-600 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.6)]"></div>
              <div className="glass-card p-8 rounded-[2rem] hover:translate-y-[-5px] transition-transform border-r-4 border-blue-600 shadow-xl">
                <div className="flex flex-col md:flex-row justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-2xl font-black">{exp.position}</h3>
                    <p className="text-blue-400 font-bold">{exp.company}</p>
                  </div>
                  <span className="px-4 py-1 bg-white/5 rounded-full text-slate-400 text-sm self-start font-mono">{exp.period}</span>
                </div>
                <p className="text-slate-400 leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {data.showAchievements && data.achievements.length > 0 && (
      <section id="achievements" className="py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter">أبرز <span className="text-amber-500">الإنجازات</span></h2>
            <p className="text-slate-400">لحظات وشهادات أفتخر بها في مسيرتي.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {data.achievements.map((ach, idx) => (
              <AchievementCard key={ach.id} achievement={ach} index={idx} />
            ))}
          </div>
        </div>
      </section>
    )}

    <section id="projects" className="py-32 bg-slate-900/30">
      <div className="container mx-auto px-6">
        <div className="mb-20 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter">مشاريع <span className="text-purple-500">مختارة</span></h2>
            <p className="text-slate-400 max-w-xl">مجموعة من أعمالي التي تعكس شغفي بالتصميم والتطوير المتقن.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {data.projects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>

    <section id="skills" className="py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl font-black">أدواتي <span className="text-orange-500">وتقنياتي</span></h2>
          <p className="text-slate-400">التقنيات التي أتقنها وأستخدمها في بناء تجارب الويب الحديثة.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
          {data.skills.map((skill, idx) => (
            <motion.div 
              key={skill}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="px-10 py-6 glass-card rounded-[1.5rem] font-black text-xl border-b-4 border-orange-600 shadow-xl cursor-default"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    <ContactSection contact={data.contact} data={data} />
    
    <footer className="py-12 border-t border-white/5 mt-20">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-500 font-bold">© {new Date().getFullYear()} {data.name}. جميع الحقوق محفوظة.</p>
        <SocialLinks data={data} />
      </div>
    </footer>
  </motion.div>
);

const ContactSection = ({ contact, data }: { contact: PortfolioData['contact'], data: PortfolioData }) => (
  <section id="contact" className="py-32 bg-slate-900/30">
    <div className="container mx-auto px-6 max-w-6xl">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-900 rounded-[3rem] p-8 md:p-20 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 flex flex-col lg:flex-row gap-16">
          <div className="flex-1 space-y-8">
            <h2 className="text-4xl md:text-6xl font-black leading-tight">هل لديك مشروع؟ <br /><span className="text-blue-200">لنبدأ الآن!</span></h2>
            <p className="text-blue-100/70 text-lg leading-relaxed">أنا دائماً منفتح لمناقشة المشاريع الإبداعية والشراكات الجديدة في عالم الويب.</p>
            <div className="space-y-6 pt-4">
              <a href={`mailto:${contact.email}`} className="flex items-center gap-6 group">
                <div className="p-5 bg-white/10 rounded-2xl group-hover:bg-white/20 transition-all"><Mail size={28} /></div>
                <div>
                  <p className="text-blue-200 text-sm font-bold uppercase tracking-widest">راسلني عبر</p>
                  <p className="text-xl font-bold">{contact.email}</p>
                </div>
              </a>
              <a href={`tel:${contact.phone}`} className="flex items-center gap-6 group">
                <div className="p-5 bg-white/10 rounded-2xl group-hover:bg-white/20 transition-all"><Phone size={28} /></div>
                <div>
                  <p className="text-blue-200 text-sm font-bold uppercase tracking-widest">اتصل بي</p>
                  <p className="text-xl font-bold">{contact.phone}</p>
                </div>
              </a>
            </div>
          </div>
          <div className="flex-1">
             <form className="glass-card bg-white/10 border-white/20 p-8 rounded-[2rem] space-y-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <input type="text" placeholder="الاسم" className="bg-white/5 border border-white/10 rounded-2xl p-4 placeholder:text-blue-200/50 outline-none focus:border-white transition-all" />
                 <input type="email" placeholder="البريد" className="bg-white/5 border border-white/10 rounded-2xl p-4 placeholder:text-blue-200/50 outline-none focus:border-white transition-all" />
               </div>
               <textarea placeholder="رسالتك" rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 placeholder:text-blue-200/50 outline-none focus:border-white transition-all resize-none"></textarea>
               <button className="w-full py-5 bg-white text-blue-900 rounded-2xl font-black text-lg hover:bg-blue-50 transition-all flex items-center justify-center gap-3">
                 إرسال <Send size={20} />
               </button>
             </form>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const LoginPage = ({ data, onLogin }: { data: PortfolioData, onLogin: () => void }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === data.adminConfig.username && password === data.adminConfig.password) {
      onLogin();
      navigate('/dashboard');
    } else {
      setError('بيانات الدخول خاطئة');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-950">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-card w-full max-w-md p-10 rounded-[3rem] space-y-10 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500"></div>
        <div className="text-center space-y-3">
          <div className="w-20 h-20 bg-blue-600/20 rounded-3xl flex items-center justify-center mx-auto text-blue-400 mb-4">
            <LayoutDashboard size={40} />
          </div>
          <h1 className="text-3xl font-black">مدخل الإدارة</h1>
          <p className="text-slate-400">تحكم في محتوى البروتوفوليو الخاص بك</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="اسم المستخدم" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none font-bold" 
            />
            <input 
              type="password" 
              placeholder="كلمة المرور" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none font-bold" 
            />
          </div>
          {error && <p className="text-red-400 text-sm text-center font-bold bg-red-400/10 py-3 rounded-xl">{error}</p>}
          <button className="w-full py-5 bg-blue-600 hover:bg-blue-700 rounded-2xl font-black text-lg transition-all shadow-2xl transform active:scale-95">
            تسجيل الدخول
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => {
    const saved = localStorage.getItem('portfolio_data_v3');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('is_admin') === 'true');

  useEffect(() => {
    localStorage.setItem('portfolio_data_v3', JSON.stringify(data));
  }, [data]);

  const handleLogin = () => {
    setIsAdmin(true);
    localStorage.setItem('is_admin', 'true');
  };

  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem('is_admin');
  };

  return (
    <Router>
      <div className="min-h-screen text-slate-100 bg-[#0a0f1c]">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage data={data} />} />
            <Route path="/project/:id" element={
              <>
                <Navbar isAdmin={isAdmin} />
                <ProjectDetailPage projects={data.projects} />
              </>
            } />
            <Route path="/login" element={<LoginPage data={data} onLogin={handleLogin} />} />
            <Route 
              path="/dashboard" 
              element={
                isAdmin ? (
                  <>
                    <Navbar isAdmin />
                    <Dashboard data={data} setData={setData} onLogout={handleLogout} />
                  </>
                ) : (
                  <LoginPage data={data} onLogin={handleLogin} />
                )
              } 
            />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}

const ProjectDetailPage = ({ projects }: { projects: Project[] }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find(p => p.id === id);

  if (!project) return <div className="min-h-screen flex items-center justify-center">مشروع غير موجود</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pt-32 pb-20 container mx-auto px-6 max-w-5xl"
    >
      <button 
        onClick={() => navigate(-1)} 
        className="mb-12 flex items-center gap-2 text-slate-400 hover:text-white transition-all bg-white/5 px-6 py-2 rounded-full border border-white/10 group"
      >
        <ChevronLeft className="rotate-180 group-hover:-translate-x-1 transition-transform" /> العودة للمشاريع
      </button>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-12">
          <img src={project.imageUrl} className="w-full h-[500px] object-cover rounded-[3rem] shadow-2xl border-8 border-white/5" alt={project.title} />
          <div className="space-y-8">
            <h1 className="text-5xl md:text-7xl font-black">{project.title}</h1>
            <div className="prose prose-invert max-w-none text-slate-300 text-xl leading-relaxed whitespace-pre-wrap">
              {project.fullDescription}
            </div>
          </div>
        </div>
        <div className="lg:col-span-1">
          <div className="glass-card p-10 rounded-[2.5rem] sticky top-32 space-y-8 border-t-8 border-t-blue-600">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">التقنيات المستخدمة</h3>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map(tech => (
                  <span key={tech} className="px-4 py-2 bg-blue-600/10 text-blue-400 rounded-xl text-sm font-bold border border-blue-600/20">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-8 border-t border-white/10">
               <a href={project.link} target="_blank" rel="noopener" className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-center flex items-center justify-center gap-3 transition-all">
                زيارة المشروع <ExternalLink size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
