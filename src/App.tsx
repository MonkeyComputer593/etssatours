import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mountain, 
  MapPin, 
  Calendar, 
  Search, 
  Clock, 
  Star, 
  Users, 
  Leaf, 
  Globe, 
  ShieldCheck, 
  PiggyBank, 
  Trees, 
  Eye, 
  MessageSquare, 
  FileText, 
  Compass, 
  Mail, 
  Phone, 
  Instagram, 
  Share2, 
  ArrowRight, 
  ChevronDown,
  Menu,
  X,
  MessageCircle
} from "lucide-react";
import { Tour, Page } from "./types";
import { TOURS, REGIONS } from "./constants";

// --- Components ---

const Navbar = ({ currentPage, setPage }: { currentPage: Page, setPage: (p: Page) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "home", label: "Inicio" },
    { id: "tours", label: "Tours" },
    { id: "about", label: "Nosotros" },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled || currentPage !== "home" 
        ? "bg-background-dark/80 nav-blur py-4 shadow-lg" 
        : "bg-transparent py-6"
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setPage("home")}
        >
          <div className="text-primary transition-transform duration-300 group-hover:scale-110">
            <Mountain size={32} strokeWidth={2.5} />
          </div>
          <h1 className="text-2xl font-black tracking-tighter text-white">
            ETSAA<span className="text-primary">TOURS</span>
          </h1>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setPage(link.id as Page)}
              className={`text-sm font-semibold tracking-wide transition-all hover:text-primary relative py-1 ${
                currentPage === link.id ? "text-primary" : "text-white/90"
              }`}
            >
              {link.label}
              {currentPage === link.id && (
                <motion.div 
                  layoutId="navUnderline"
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary"
                />
              )}
            </button>
          ))}
          <button className="bg-primary hover:bg-orange-600 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
            Contactar
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-background-dark/95 nav-blur border-t border-white/10 py-6 px-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setPage(link.id as Page);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-lg font-bold text-left py-2 ${
                    currentPage === link.id ? "text-primary" : "text-white"
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button className="bg-primary text-white py-4 rounded-xl font-bold mt-2">
                Contactar Ahora
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const TourCard = ({ tour, showDescription = false, onSelect }: { tour: Tour, showDescription?: boolean, key?: string | number, onSelect: (t: Tour) => void }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-xl shadow-black/5 flex flex-col h-full border border-slate-100"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={tour.image} 
          alt={tour.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 bg-white/90 nav-blur px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
          <MapPin size={14} className="text-primary" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-800">{tour.region}</span>
        </div>
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/60 to-transparent">
          <div className="flex items-center gap-1 text-yellow-400">
            {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
            <span className="text-white text-xs font-bold ml-1">5.0</span>
          </div>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-extrabold text-slate-900 mb-2 group-hover:text-primary transition-colors leading-tight">
          {tour.title}
        </h3>
        {showDescription && (
          <p className="text-slate-500 text-sm mb-4 line-clamp-3 leading-relaxed">
            {tour.description}
          </p>
        )}
        <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Desde</span>
            <span className="text-2xl font-black text-primary">${tour.price}</span>
          </div>
          <button 
            onClick={() => onSelect(tour)}
            className="bg-slate-900 hover:bg-primary text-white p-3 rounded-2xl transition-all transform group-hover:rotate-[-5deg]"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const HomePage = ({ setPage, onTourSelect }: { setPage: (p: Page) => void, onTourSelect: (t: Tour) => void }) => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen pt-32 pb-20 flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/seed/ecuador/1920/1080?blur=2" 
            className="w-full h-full object-cover scale-105"
            alt="Ecuador Landscape"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 hero-gradient" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <h2 className="text-4xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-[0.95] tracking-tighter text-shadow">
              Turismo responsable que conecta <span className="text-primary">naturaleza, cultura y comunidad</span>
            </h2>
            <p className="text-base md:text-xl text-white/90 max-w-3xl mx-auto mb-12 font-medium leading-relaxed text-shadow">
              Vive el Ecuador de manera auténtica, responsable y consciente con experiencias diseñadas para impactar positivamente.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 mb-16 md:mb-24">
              <button 
                onClick={() => setPage("tours")}
                className="w-full sm:w-auto bg-primary hover:bg-orange-600 text-white px-8 md:px-12 py-4 md:py-5 rounded-2xl font-black text-base md:text-lg transition-all transform hover:scale-105 shadow-2xl shadow-primary/40"
              >
                Explorar Tours
              </button>
              <button className="w-full sm:w-auto bg-white/10 hover:bg-white/20 nav-blur text-white px-8 md:px-12 py-4 md:py-5 rounded-2xl font-black text-base md:text-lg transition-all border border-white/20">
                Ver Destinos
              </button>
            </div>
          </motion.div>
        </div>

        {/* Search Bar - Better positioning and responsiveness */}
        <div className="relative z-20 w-full px-6 max-w-5xl mx-auto">
          <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl p-2 md:p-3 flex flex-col md:flex-row items-stretch md:items-center gap-2">
            <div className="flex-1 flex items-center gap-3 md:gap-4 px-4 md:px-6 py-3 md:py-4 md:border-r border-slate-100">
              <MapPin className="text-primary shrink-0 w-6 h-6 md:w-7 md:h-7" />
              <div className="flex flex-col flex-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ubicación</span>
                <input 
                  type="text" 
                  placeholder="¿A dónde quieres ir?" 
                  className="bg-transparent border-none outline-none text-slate-800 font-bold placeholder:text-slate-400 w-full text-sm md:text-lg"
                />
              </div>
            </div>
            <div className="flex-1 flex items-center gap-3 md:gap-4 px-4 md:px-6 py-3 md:py-4 md:border-r border-slate-100">
              <Calendar className="text-primary shrink-0 w-6 h-6 md:w-7 md:h-7" />
              <div className="flex flex-col flex-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fecha</span>
                <span className="text-slate-800 font-bold text-sm md:text-lg">Cualquier fecha</span>
              </div>
            </div>
            <button className="bg-brand-deep hover:bg-slate-800 text-white px-6 md:px-10 py-4 md:py-5 rounded-2xl md:rounded-[2rem] font-bold flex items-center justify-center gap-3 transition-all text-base md:text-lg">
              <Search className="w-5 h-5 md:w-6 md:h-6" />
              <span>Buscar</span>
            </button>
          </div>
        </div>
      </section>

      {/* Featured Tours */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-primary font-black uppercase tracking-[0.3em] text-xs mb-4 block">Experiencias Destacadas</span>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-none tracking-tighter">
              Nuestros tours más populares
            </h2>
          </div>
          <button 
            onClick={() => setPage("tours")}
            className="flex items-center gap-2 text-primary font-black hover:gap-4 transition-all"
          >
            VER TODOS LOS TOURS <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {TOURS.slice(0, 3).map((tour) => (
            <TourCard key={tour.id} tour={tour} onSelect={onTourSelect} />
          ))}
        </div>
      </section>

      {/* Values Strip */}
      <section className="bg-brand-deep py-20 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-50%] left-[-10%] w-[40%] h-[200%] bg-primary blur-[120px] rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { icon: <Leaf />, label: "Sostenible", desc: "Impacto positivo" },
              { icon: <Users />, label: "Comunitario", desc: "Apoyo local" },
              { icon: <ShieldCheck />, label: "Seguro", desc: "Guías certificados" },
              { icon: <Globe />, label: "Auténtico", desc: "Cultura viva" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-500 transform group-hover:rotate-12">
                  {React.cloneElement(item.icon as React.ReactElement, { size: 32 })}
                </div>
                <h4 className="text-white font-black text-xl mb-2 tracking-tight">{item.label}</h4>
                <p className="text-white/50 text-sm font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const ToursPage = ({ onTourSelect }: { onTourSelect: (t: Tour) => void }) => {
  const [filter, setFilter] = useState("Todos");
  const filteredTours = filter === "Todos" ? TOURS : TOURS.filter(t => t.region === filter);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-primary font-black uppercase tracking-[0.3em] text-xs mb-4 block">Catálogo Completo</span>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-none mb-8">
            Encuentra tu próxima <span className="text-primary">aventura</span>
          </h2>
          
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-4">
            {["Todos", ...REGIONS].map((region) => (
              <button
                key={region}
                onClick={() => setFilter(region)}
                className={`px-8 py-3.5 rounded-2xl font-bold text-sm transition-all whitespace-nowrap shadow-sm ${
                  filter === region 
                    ? "bg-primary text-white shadow-primary/30" 
                    : "bg-white text-slate-600 hover:bg-slate-100"
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredTours.map((tour) => (
              <motion.div
                key={tour.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <TourCard tour={tour} showDescription onSelect={onTourSelect} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const TourDetailPage = ({ tour, setPage }: { tour: Tour, setPage: (p: Page) => void }) => {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <button 
          onClick={() => setPage("tours")}
          className="flex items-center gap-2 text-primary font-black mb-12 hover:gap-4 transition-all uppercase tracking-widest text-xs"
        >
          <ArrowRight className="rotate-180" size={20} /> Volver a los tours
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="aspect-[16/9] rounded-[3rem] overflow-hidden shadow-2xl mb-8">
              <img 
                src={tour.image} 
                className="w-full h-full object-cover"
                alt={tour.title}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-primary/10 text-primary px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2">
                <MapPin size={16} /> {tour.region}
              </div>
              <div className="bg-slate-100 text-slate-600 px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2">
                <Clock size={16} /> {tour.duration}
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-8">
              {tour.title}
            </h1>
            <p className="text-slate-600 text-xl leading-relaxed mb-12 font-medium">
              {tour.description}
            </p>
            
            <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
              <h3 className="text-2xl font-black text-slate-900 mb-6 tracking-tight">¿Qué incluye?</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tour.included?.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-600 font-medium">
                    <ShieldCheck className="text-primary" size={20} /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:pl-12"
          >
            <div className="sticky top-32">
              <div className="bg-brand-deep p-12 rounded-[3rem] text-white shadow-2xl mb-12">
                <span className="text-primary font-black uppercase tracking-[0.3em] text-xs mb-4 block">Reserva tu lugar</span>
                <div className="flex items-end gap-2 mb-8">
                  <span className="text-5xl font-black text-primary">${tour.price}</span>
                  <span className="text-white/50 font-bold mb-2">/ persona</span>
                </div>
                
                <div className="space-y-6 mb-10">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Fecha de salida</label>
                    <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 flex items-center justify-between">
                      <span className="font-bold">Seleccionar fecha</span>
                      <Calendar size={20} className="text-primary" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-white/40">Pasajeros</label>
                    <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 flex items-center justify-between">
                      <span className="font-bold">2 Personas</span>
                      <Users size={20} className="text-primary" />
                    </div>
                  </div>
                </div>

                <button className="w-full bg-primary hover:bg-orange-600 text-white py-5 rounded-2xl font-black text-xl transition-all shadow-xl shadow-primary/20">
                  Reservar Ahora
                </button>
                <p className="text-center text-white/30 text-xs mt-6 font-bold uppercase tracking-widest">Pago seguro garantizado</p>
              </div>

              <div className="border-l-4 border-primary pl-8 space-y-12">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Itinerario</h3>
                {tour.itinerary?.map((item) => (
                  <div key={item.day} className="relative">
                    <div className="absolute -left-[42px] top-0 w-5 h-5 bg-primary rounded-full border-4 border-white shadow-sm" />
                    <span className="text-primary font-black uppercase tracking-widest text-[10px] mb-2 block">Día {item.day}</span>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h4>
                    <p className="text-slate-500 font-medium leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-black uppercase tracking-[0.3em] text-xs mb-4 block">Nuestra Historia</span>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-8">
              Comprometidos con el <span className="text-primary">Ecuador real</span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8 font-medium">
              ETSAATOURS nació de la pasión por mostrar la belleza inigualable de nuestro país mientras protegemos sus ecosistemas y empoderamos a sus comunidades locales.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-4xl font-black text-primary mb-2">10+</h4>
                <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">Años de Experiencia</p>
              </div>
              <div>
                <h4 className="text-4xl font-black text-primary mb-2">500+</h4>
                <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">Tours Realizados</p>
              </div>
            </div>
          </motion.div>
          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl rotate-3">
              <img 
                src="https://picsum.photos/seed/about/800/800" 
                className="w-full h-full object-cover"
                alt="About Us"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary rounded-[2rem] -z-10 -rotate-6" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { title: "Misión", icon: <Eye />, text: "Fomentar el turismo responsable como motor de desarrollo sostenible en las comunidades ecuatorianas." },
            { title: "Visión", icon: <Compass />, text: "Ser la operadora líder en experiencias auténticas que transforman la vida de viajeros y anfitriones." },
            { title: "Valores", icon: <ShieldCheck />, text: "Integridad, respeto cultural, conservación ambiental y excelencia en el servicio al cliente." }
          ].map((item, i) => (
            <div key={i} className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 hover:border-primary/20 transition-all group">
              <div className="text-primary mb-6 group-hover:scale-110 transition-transform">
                {React.cloneElement(item.icon as React.ReactElement, { size: 48 })}
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-background-dark text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <Mountain className="text-primary" size={32} />
              <h2 className="text-2xl font-black tracking-tighter">ETSAA<span className="text-primary">TOURS</span></h2>
            </div>
            <p className="text-white/50 leading-relaxed mb-8 font-medium">
              Tu puerta de entrada a las experiencias más auténticas y responsables en el corazón de Ecuador.
            </p>
            <div className="flex gap-4">
              {[Instagram, MessageSquare, Share2].map((Icon, i) => (
                <button key={i} className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-primary transition-all">
                  <Icon size={20} />
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-black mb-8 tracking-tight">Enlaces Rápidos</h4>
            <ul className="space-y-4 text-white/60 font-medium">
              <li><button className="hover:text-primary transition-colors">Inicio</button></li>
              <li><button className="hover:text-primary transition-colors">Nuestros Tours</button></li>
              <li><button className="hover:text-primary transition-colors">Sobre Nosotros</button></li>
              <li><button className="hover:text-primary transition-colors">Blog de Viajes</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-black mb-8 tracking-tight">Contacto</h4>
            <ul className="space-y-6 text-white/60 font-medium">
              <li className="flex items-start gap-4">
                <MapPin className="text-primary shrink-0" size={20} />
                <span>Quito, Ecuador<br/>Av. Amazonas y Colón</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-primary shrink-0" size={20} />
                <span>+593 99 999 9999</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-primary shrink-0" size={20} />
                <span>info@etsaatours.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-black mb-8 tracking-tight">Newsletter</h4>
            <p className="text-white/50 mb-6 text-sm font-medium">Suscríbete para recibir ofertas exclusivas y guías de viaje.</p>
            <div className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Tu correo electrónico" 
                className="bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 outline-none focus:border-primary transition-all text-sm"
              />
              <button className="bg-primary hover:bg-orange-600 text-white py-3.5 rounded-xl font-bold transition-all">
                Suscribirse
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/30 text-xs font-bold uppercase tracking-widest">
          <p>© 2024 ETSAATOURS. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <button className="hover:text-white transition-colors">Privacidad</button>
            <button className="hover:text-white transition-colors">Términos</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => (
  <motion.button
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-5 rounded-full shadow-2xl shadow-green-500/40 flex items-center justify-center"
    onClick={() => window.open("https://wa.me/593999999999", "_blank")}
  >
    <MessageCircle size={32} fill="currentColor" />
  </motion.button>
);

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage, selectedTour]);

  const handleTourSelect = (tour: Tour) => {
    setSelectedTour(tour);
    setCurrentPage("tour-detail");
  };

  return (
    <div className="min-h-screen">
      <Navbar currentPage={currentPage} setPage={setCurrentPage} />
      
      <main>
        {currentPage === "home" && <HomePage setPage={setCurrentPage} onTourSelect={handleTourSelect} />}
        {currentPage === "tours" && <ToursPage onTourSelect={handleTourSelect} />}
        {currentPage === "about" && <AboutPage />}
        {currentPage === "tour-detail" && selectedTour && (
          <TourDetailPage tour={selectedTour} setPage={setCurrentPage} />
        )}
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
