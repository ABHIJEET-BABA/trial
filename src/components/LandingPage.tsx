import { useEffect } from "react";
import { motion } from "motion/react";
import { 
  Clock, 
  MapPin, 
  Star, 
  MessageCircle, 
  ShieldCheck,
  Sparkles,
  Home,
  Droplets,
  Receipt,
  Smartphone,
  Package,
  Utensils,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Plus,
  Minus,
  Quote
} from "lucide-react";
import { Button } from "@/components/ui/button";
import BookingForm from "@/components/BookingForm";
import { doc, getDocFromServer } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useState } from "react";

const vibes = [
  {
    name: "Ce-leste",
    target: "For Her",
    notes: "Bright, playful, soft",
    occasion: "Brunches, dates, everyday glam",
    image: "/assets/celeste.webp"
  },
  {
    name: "El3ment",
    target: "Unisex",
    notes: "Fresh, clean, confident",
    occasion: "Everyday office, travel companion",
    image: "/assets/5.webp"
  },
  {
    name: "cRush",
    target: "Unisex",
    notes: "Sweet, addictive, crowd-pleaser",
    occasion: "Parties, college/uni days",
    image: "/assets/4.webp"
  },
  {
    name: "shadOw",
    target: "Unisex",
    notes: "Smoked plum, dark rose, oud",
    occasion: "Bold statement, late nights",
    image: "/assets/shadow.png"
  },
  {
    name: "mirAge",
    target: "For Him",
    notes: "Rhubarb, berries, blonde woods",
    occasion: "Modern masculine day and night",
    image: "/assets/4.webp"
  }
];

const testimonials = [
  {
    name: "Ritu, Mahagun Moderne",
    text: "Loved that we could try everything at home. shadOw is now my husband's go-to night scent.",
    icon: "wa"
  },
  {
    name: "Aditya, Nimbus Hyde Park",
    text: "The runner was polite and the whole process took just 20 minutes. I picked El3ment for office.",
    icon: "wa"
  }
];

const faqs = [
  { q: "Which societies are covered?", a: "Currently exclusively in Sector 78: Mahagun Moderne/Mezzaria, Nimbus Hyde Park, Antariksh Golf View, and Sikka Karmic." },
  { q: "How long does the visit take?", a: "Around 20-30 minutes. We quicky set up the ritual at your dining table, you try the vibes, we leave. No pressure." },
  { q: "Do I have to buy something?", a: "No. The ₹49 is for the experience. If you buy, it's adjusted. If not, it's just ₹49." },
  { q: "Is ₹49 per person or flat?", a: "Per flat. Up to 3 residents can try the vibes during one visit." },
  { q: "What if I buy later online?", a: "The ₹49 adjustment is valid for 24h from the visit time." },
  { q: "Is it safe? Are testers reused?", a: "We use fresh disposable blotters (strips) for every session. Testers never touch your skin." }
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showFloat, setShowFloat] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloat(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    async function testConnection() {
      try {
        if (db && typeof getDocFromServer === 'function') {
          await getDocFromServer(doc(db as any, 'test', 'connection'));
        }
      } catch (error) {
        if(error instanceof Error && error.message.includes('the client is offline')) {
          console.error("Please check your Firebase configuration.");
        }
      }
    }
    testConnection();
  }, []);

  const societies = [
    "Mahagun Moderne",
    "Nimbus Hyde Park",
    "Antariksh Golf View",
    "Mahagun Mezzaria",
    "Sikka Karmic Greens"
  ];

  const scrollToBooking = () => {
    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent("Hi, I'm interested in the ₹49 Impact@Home perfume trial in Sector 78.");
    window.open(`https://wa.me/919810988966?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-paper selection:bg-vibrant-pink selection:text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-paper/90 backdrop-blur-md border-b border-parchment">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-ink rounded-xl flex items-center justify-center text-accent font-black text-xl shadow-xl">N</div>
            <span className="text-2xl font-display font-black tracking-tighter text-ink">NUMYst</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#booking-form" className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-accent transition-colors">Book Trial</a>
            <Button 
              onClick={openWhatsApp}
              className="bg-vibrant-green hover:bg-vibrant-green/90 text-white rounded-full px-8 h-11 text-[10px] font-black uppercase tracking-widest shadow-lg shadow-vibrant-green/20"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
          </div>
        </div>
      </nav>      {/* Hero Section - Luxurious & Elegant */}
      <section className="relative pt-40 pb-32 px-6 overflow-hidden bg-paper">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,160,89,0.08),transparent)]" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 px-5 py-2 bg-vibrant-blue/10 text-vibrant-blue rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-10 border border-vibrant-blue/20">
              <MapPin className="w-3 h-3" />
              <span>Hyperlocal: Sector 78, Noida</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-black text-ink leading-[1] mb-10 tracking-tighter uppercase">
              Impact@Home: <br />
              <span className="font-black text-accent uppercase">Premium Perfume</span> <br />
              Discovery.
            </h1>
            
            <p className="text-xl text-gray-700 mb-12 leading-relaxed max-w-lg font-medium">
              Try all 5 NUMYst vibes at your dining table for just <span className="font-black text-ink underline decoration-accent decoration-4 underline-offset-4">₹49</span>. If you buy, the fee is <span className="font-black text-vibrant-green">fully adjusted</span> in your final bill.
            </p>

            <div className="space-y-6 mb-12">
              {[
                { icon: Home, text: "Currently serving premium societies", color: "bg-vibrant-blue" },
                { icon: Sparkles, text: "5 premium vibes (office, date night, festive, daily)", color: "bg-vibrant-pink" },
                { icon: ShieldCheck, text: "No mall, no pressure.", color: "bg-vibrant-green" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-5 group"
                >
                  <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center text-white shadow-xl transition-transform group-hover:scale-110`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <span className="text-lg font-bold text-gray-700">{item.text}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                onClick={openWhatsApp}
                className="bg-vibrant-green hover:bg-vibrant-green/90 text-white rounded-2xl px-10 h-16 text-lg font-bold shadow-2xl shadow-vibrant-green/30"
              >
                <MessageCircle className="w-6 h-6 mr-2" />
                Book on WhatsApp
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={scrollToBooking}
                className="border-4 border-ink text-ink rounded-2xl px-10 h-16 text-lg font-bold hover:bg-ink hover:text-white transition-all"
              >
                Book My Trial
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Click Circle / Badge - High-Contrast Black */}
            <motion.div 
              animate={{ rotate: [12, 15, 12], scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              onClick={scrollToBooking}
              className="absolute -top-12 -right-6 w-38 h-38 bg-ink rounded-full flex items-center justify-center text-white font-black text-center text-[10px] leading-tight p-8 shadow-2xl z-20 cursor-pointer border-4 border-white rotate-12 hover:scale-110 transition-transform tracking-[0.2em] uppercase"
            >
              Reserve ₹49 <br /> Home Discovery
            </motion.div>

            <div className="absolute -inset-6 bg-accent/30 rounded-[3rem] blur-3xl -z-10 animate-pulse" />
            <div id="booking-form" className="bg-white p-10 rounded-[3rem] shadow-[0_48px_80px_-16px_rgba(0,0,0,0.15)] border border-parchment ring-1 ring-black/5">
              <div className="text-center mb-10">
                <div className="flex flex-col items-center gap-3 mb-6">
                  <div className="inline-block px-4 py-1.5 bg-accent/10 text-accent rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-accent/20">Private Booking</div>
                  <div className="flex items-center gap-2 text-[9px] font-black text-gray-400 uppercase tracking-widest">
                    <div className="w-2 h-2 bg-vibrant-green rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    Secure Sector 78 Sync
                  </div>
                </div>
                <h3 className="text-4xl font-display font-black text-ink mb-4 uppercase tracking-tighter">Reserve Your Slot</h3>
                <p className="text-gray-600 font-medium max-w-xs mx-auto text-sm">Select your society and preferred time for the home vibe ritual.</p>
              </div>
              <BookingForm />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vibe Catalog Section - Discover Your Vibe */}
      <section className="py-32 bg-paper relative border-y border-parchment">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 0.1 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-[12vw] font-display font-black uppercase text-ink pointer-events-none whitespace-nowrap"
            >
              Impact@Home
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1 bg-accent/10 text-accent rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-accent/20 relative z-10"
            >
              The Catalog
            </motion.div>
            <h2 className="text-5xl md:text-8xl font-display font-black text-ink mb-6 tracking-tighter uppercase relative z-10 leading-none">
              Impact@Home: <br />
              Discover <span className="text-accent">your</span> vibe
            </h2>
            <p className="text-xl text-gray-600 font-medium relative z-10">The 5-Vibe Collection: Available for at-home trial this week.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            {vibes.map((vibe, i) => (
              <motion.div
                key={vibe.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-8 shadow-2xl border-4 border-white transition-all duration-500 group-hover:border-accent group-hover:shadow-[0_0_30px_rgba(197,160,89,0.3)]">
                   <img 
                    src={vibe.image} 
                    alt={vibe.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-8 left-8 right-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-2 text-accent">{vibe.target}</p>
                    <p className="text-sm font-medium leading-relaxed opacity-80">{vibe.occasion}</p>
                  </div>
                </div>
                <div className="text-center px-4">
                  <h4 className="text-2xl font-display font-black text-ink mb-2 uppercase tracking-tighter">{vibe.name}</h4>
                  <p className="text-[10px] text-accent font-black uppercase tracking-widest mb-3 opacity-60">— {vibe.notes} —</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Button 
              size="lg"
              onClick={scrollToBooking}
              className="bg-ink hover:bg-black text-white rounded-[2rem] px-16 h-20 text-xl font-display font-black uppercase tracking-tighter shadow-2xl shadow-ink/20 transition-all active:scale-[0.98] group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              I want to try all 5 at home
              <ArrowRight className="ml-4 w-6 h-6 text-accent group-hover:translate-x-2 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Comparison Section - Mall vs Impact@Home */}
      <section className="py-32 bg-paper overflow-hidden border-b border-parchment">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-12">
              <h2 className="text-5xl font-display font-black text-ink tracking-tighter uppercase">
                Shifting from <br />
                <span className="text-gray-300">High-Pressure Retail</span> to <br />
                <span className="text-accent uppercase">Calm Discovery.</span>
              </h2>
              
              <div className="grid gap-8">
                <div className="p-12 bg-silk/50 rounded-[3rem] border border-parchment opacity-90">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-red-500 mb-8 flex items-center gap-3">
                    <XCircle className="w-5 h-5" />
                    The Retail Counter Grind
                  </h4>
                  <ul className="space-y-6 text-red-500/70 font-bold">
                    <li className="flex items-center gap-3">Travel required through traffic</li>
                    <li className="flex items-center gap-3">Sensory overload within minutes</li>
                    <li className="flex items-center gap-3">High-pressure sales staff</li>
                    <li className="flex items-center gap-3">Generic, rushed interactions</li>
                  </ul>
                </div>
                
                <div className="p-12 bg-white rounded-[3rem] border-[4px] border-accent shadow-[0_48px_80px_-16px_rgba(197,160,89,0.25)] relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:scale-150 transition-transform duration-700" />
                  <div className="absolute -top-6 -right-6 bg-accent p-6 shadow-2xl rotate-6 w-36 h-36 hidden md:flex items-center justify-center text-center rounded-2xl border-4 border-white">
                    <p className="text-[10px] font-black text-ink uppercase tracking-widest leading-tight">Private <br /> Ritual Set.</p>
                  </div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-8 flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5" />
                    The NUMYst Ritual
                  </h4>
                  <ul className="space-y-6 text-ink font-bold">
                    <li className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-xl bg-vibrant-blue/10 flex items-center justify-center text-vibrant-blue">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      Zero travel – we come to you
                    </li>
                    <li className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-xl bg-vibrant-pink/10 flex items-center justify-center text-vibrant-pink">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      Calm dining table discovery
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-vibrant-green/10 flex items-center justify-center text-vibrant-green">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      5 curated vibes at your own pace
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-vibrant-orange/10 flex items-center justify-center text-vibrant-orange">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      Deeply personal, high-end ritual
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-accent/20 rounded-[4rem] flex items-center justify-center p-12">
                <img 
                  src="/assets/bottel1.webp" 
                  alt="Dining Table Ritual" 
                  className="w-full h-full object-cover rounded-[3rem] shadow-2xl border-4 border-white"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2.5rem] shadow-2xl border border-parchment flex flex-col gap-4">
                 <div className="flex items-center gap-4">
                   <div className="w-16 h-16 bg-vibrant-pink/10 rounded-2xl flex items-center justify-center text-vibrant-pink text-3xl font-black">₹49</div>
                   <div>
                     <p className="text-ink font-black">Total Trial Cost</p>
                     <p className="text-xs text-gray-400 font-medium">Transparent, one-time fee per flat.</p>
                   </div>
                 </div>
                 <div className="pt-4 border-t border-parchment">
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-vibrant-green">
                      <CheckCircle2 className="w-3 h-3" />
                      ₹0 Fee if you buy within 24h
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Discovery Loop Section */}
      <section className="py-32 bg-white relative overflow-hidden border-b border-parchment">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-32 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 0.1 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-[12vw] font-display font-black uppercase text-ink pointer-events-none whitespace-nowrap"
            >
              Discovery Loop
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1 bg-accent/10 text-accent rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-accent/20 relative z-10"
            >
              The Experience
            </motion.div>
            <h2 className="text-5xl md:text-8xl font-display font-black text-ink tracking-tighter uppercase relative z-10 leading-none">
              The Impact@Home <br />
              <span className="font-black text-accent uppercase">Process.</span>
            </h2>
          </div>

          <div className="relative min-h-[900px] md:min-h-[700px]">
            {/* SVG Arrows Layer */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" viewBox="0 0 1000 600">
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#E2E8F0" />
                </marker>
              </defs>
              {/* Arrow 1: Love It -> Book */}
              <motion.path
                d="M 350 150 Q 500 50 650 150"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="3"
                strokeDasharray="8 8"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              {/* Arrow 2: Book -> Kit */}
              <motion.path
                d="M 750 350 Q 750 500 550 500"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="3"
                strokeDasharray="8 8"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
              />
              {/* Arrow 3: Kit -> Love It */}
              <motion.path
                d="M 450 500 Q 250 500 250 350"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="3"
                strokeDasharray="8 8"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut", delay: 1 }}
              />
            </svg>

            {/* Central Rule Circle - Premium Gold & Black */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                animate={{ y: [0, -10, 0] }}
                transition={{ 
                  scale: { type: "spring", damping: 15 },
                  y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
                }}
                className="w-52 h-52 bg-ink rounded-full flex flex-col items-center justify-center text-center p-8 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] border-[6px] border-accent relative"
              >
                <div className="absolute -inset-4 border border-vibrant-pink/30 rounded-full animate-[spin_10s_linear_infinite]" />
                <span className="text-vibrant-pink font-black text-xs leading-tight uppercase tracking-widest mb-2 opacity-80">Trial Policy</span>
                <span className="text-white font-display font-black text-3xl leading-tight tracking-tighter">₹49</span>
                <span className="text-accent font-black text-[10px] mt-2 leading-tight uppercase tracking-widest">Per Flat Ritual</span>
                <div className="w-8 h-px bg-accent/30 my-3" />
                <span className="text-gray-400 font-bold text-[9px] leading-tight uppercase tracking-tighter">Adjusted in Purchase</span>
              </motion.div>
            </div>

            {/* Step 1: Love It, Own It (Top Left) */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="absolute top-0 left-0 md:left-[10%] w-full md:w-[350px] bg-white p-10 rounded-[2.5rem] border border-parchment shadow-2xl z-10"
            >
              <div className="flex gap-4 mb-6">
                <div className="w-16 h-16 bg-vibrant-pink/10 rounded-2xl flex items-center justify-center text-vibrant-pink">
                  <Droplets className="w-8 h-8" />
                </div>
                <div className="w-16 h-16 bg-vibrant-blue/10 rounded-2xl flex items-center justify-center text-vibrant-blue">
                  <Receipt className="w-8 h-8" />
                </div>
              </div>
              <h3 className="text-3xl font-display font-black text-ink mb-4 uppercase tracking-tighter">Love It, Own It</h3>
              <p className="text-gray-600 font-medium leading-relaxed">
                Pick your vibe. <span className="text-accent font-bold">₹49 trial fee</span> is fully adjusted in your bill. If no purchase, it's just ₹49 for the experience.
              </p>
            </motion.div>

            {/* Step 2: Book Your Slot (Top Right) */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="absolute top-0 right-0 md:right-[10%] w-full md:w-[350px] bg-white p-10 rounded-[2.5rem] border border-parchment shadow-2xl z-10 mt-[450px] md:mt-0"
            >
              <div className="flex gap-4 mb-6">
                <div className="w-16 h-16 bg-vibrant-orange/10 rounded-2xl flex items-center justify-center text-vibrant-orange">
                  <Smartphone className="w-8 h-8" />
                </div>
                <div className="w-16 h-16 bg-vibrant-green/10 rounded-2xl flex items-center justify-center text-vibrant-green">
                  <MessageCircle className="w-8 h-8" />
                </div>
              </div>
              <h3 className="text-3xl font-display font-black text-ink mb-4 uppercase tracking-tighter">Book Your Slot</h3>
              <p className="text-gray-600 font-medium leading-relaxed">
                Send a <span className="text-vibrant-green font-bold">WhatsApp</span> or submit the form with tower, flat, and preferred time.
              </p>
            </motion.div>

            {/* Step 3: The Kit Arrives (Bottom Center) */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full md:w-[450px] bg-white p-10 rounded-[2.5rem] border border-parchment shadow-2xl z-10 mt-[900px] md:mt-0"
            >
              <div className="flex gap-4 mb-6 justify-center">
                <div className="w-16 h-16 bg-vibrant-pink/10 rounded-2xl flex items-center justify-center text-vibrant-pink">
                  <Package className="w-8 h-8" />
                </div>
                <div className="w-16 h-16 bg-vibrant-blue/10 rounded-2xl flex items-center justify-center text-vibrant-blue">
                  <Utensils className="w-8 h-8" />
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-display font-black text-ink mb-4 uppercase tracking-tighter">The Kit Arrives</h3>
                <p className="text-gray-600 font-medium leading-relaxed">
                  Trained runner sets up a <span className="text-accent font-black uppercase">quick vibe ritual</span> at your dining table. Try all 5 on blotters.
                </p>
              </div>
            </motion.div>

            {/* Sticky Note Decoration */}
            <motion.div
              initial={{ rotate: -5, opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="absolute top-20 right-0 hidden lg:block w-40 h-40 bg-accent p-4 shadow-xl rotate-3"
            >
              <p className="text-[10px] font-black text-ink/60 uppercase tracking-widest leading-tight">
                Starbuig-new and <br />
                nvst wp sobalk te rinar <br />
                vibe so role-nowetion
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-24 bg-ink text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-vibrant-pink via-accent to-vibrant-blue" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <div className="inline-flex items-center gap-4 text-vibrant-pink font-black mb-6">
              <Star className="w-8 h-8 fill-current" />
              <span className="text-5xl md:text-6xl tracking-tighter">4.8/5 Rating</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white/50 uppercase tracking-widest">Localized Social Proof</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {testimonials.map((review, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-12 bg-white/5 rounded-[3rem] border border-white/10 backdrop-blur-xl relative"
              >
                <div className="absolute -top-6 -left-6 w-16 h-16 bg-accent rounded-full flex items-center justify-center text-ink shadow-2xl">
                  <Quote className="w-8 h-8 fill-current" />
                </div>
                <p className="text-2xl font-black mb-10 text-gray-100 leading-tight uppercase tracking-widest">"{review.text}"</p>
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-vibrant-green rounded-full flex items-center justify-center text-white">
                    <MessageCircle className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="font-black text-accent text-lg">— {review.name}</p>
                    <p className="text-[10px] uppercase font-black tracking-widest text-gray-500">Sector 78 Resident</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section - Deflecting Objections */}
      <section className="py-32 bg-paper border-b border-parchment">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-20 relative">
            <div className="absolute -top-10 -right-20 hidden lg:block w-40 h-40 bg-accent p-6 shadow-xl -rotate-6 z-10">
              <p className="text-xs font-black text-white uppercase tracking-widest leading-tight">Warm, conversational tone.</p>
            </div>
            <h2 className="text-5xl font-display font-black text-ink tracking-tighter uppercase">The FAQ Accordion</h2>
            <p className="text-accent font-bold uppercase tracking-widest text-[10px] mt-4">Deflecting Objections</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div 
                key={i} 
                className="bg-white rounded-[2rem] border border-parchment overflow-hidden shadow-sm transition-all hover:shadow-md"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left group"
                >
                  <span className="text-lg font-black text-ink group-hover:text-accent transition-colors">{faq.q}</span>
                  <div className="w-10 h-10 rounded-full bg-paper flex items-center justify-center text-ink group-hover:bg-accent group-hover:text-white transition-all">
                    {openFaq === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === i ? "auto" : 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-8 pb-8 pt-0 text-gray-600 font-medium leading-relaxed">
                    {faq.a}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Societies Section - Colorful Badges */}
      <section className="py-24 bg-paper">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-display font-black mb-12 text-ink uppercase tracking-tighter">Serving Premium Societies</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {societies.map((society, i) => (
              <motion.span 
                key={society}
                whileHover={{ scale: 1.05 }}
                className={`px-8 py-4 rounded-2xl text-ink font-black shadow-xl border-2 border-parchment bg-white`}
              >
                {society}
              </motion.span>
            ))}
          </div>
          <p className="mt-12 text-vibrant-pink font-black uppercase tracking-widest text-sm">Exclusively for Sector 78 Residents</p>
        </div>
      </section>

      {/* Final CTA Footer */}
      <footer className="py-32 px-6 bg-paper text-center border-t border-parchment">
        <div className="max-w-3xl mx-auto">
          <div className="w-20 h-20 bg-ink rounded-[2rem] flex items-center justify-center text-accent font-black text-4xl mx-auto mb-10 shadow-2xl shadow-ink/10">N</div>
          <h3 className="text-5xl md:text-7xl font-display font-black mb-8 text-ink leading-tight tracking-tighter uppercase">
            Find your <br /> <span className="text-accent uppercase">perfect vibe.</span>
          </h3>
          <p className="text-xl text-gray-600 mb-12 font-medium">
            Book your ₹49 trial today. Limited slots available this week in Sector 78.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
            <Button 
              size="lg"
              onClick={openWhatsApp}
              className="bg-vibrant-green hover:bg-vibrant-green/90 text-white rounded-[1.5rem] px-12 h-16 text-lg font-bold shadow-2xl shadow-vibrant-green/30"
            >
              <MessageCircle className="w-6 h-6 mr-2" />
              Chat on WhatsApp
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={scrollToBooking}
              className="border-4 border-ink text-ink rounded-[1.5rem] px-12 h-16 text-lg font-bold hover:bg-ink hover:text-white transition-all"
            >
              Book My Trial
            </Button>
          </div>
          
          <div className="pt-12 border-t border-parchment flex flex-col items-center gap-4">
            <p className="text-ink font-black text-xl">
              Call/WhatsApp: <a href="tel:+919810988966" className="text-accent hover:underline">+91 9810988966</a>
            </p>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">
              Sector 78, Noida | NUMYst Perfumes
            </p>
            <div className="mt-6">
              <a 
                href="https://docs.google.com/spreadsheets/d/1rWUVIPfWrRQGzb1FxoV92n0pM3yu_I4ACrp6c1lyK-Y/edit?usp=sharing" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent font-bold hover:underline text-sm"
              >
                <ShieldCheck className="w-4 h-4" />
                View Database Sync (Google Sheets)
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Dock - Ritual Dock */}
      <motion.div 
        initial={{ y: 100, x: "-50%", opacity: 0 }}
        animate={{ 
          y: showFloat ? 0 : 100, 
          opacity: showFloat ? 1 : 0 
        }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-lg"
      >
        <div className="bg-ink/90 backdrop-blur-xl rounded-[2rem] p-3 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] border-2 border-white/10 flex items-center gap-2">
          <Button 
            onClick={openWhatsApp}
            className="flex-1 bg-vibrant-green hover:bg-vibrant-green/90 text-white rounded-[1.5rem] h-14 text-[10px] font-black uppercase tracking-widest shadow-lg"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            WhatsApp
          </Button>
          <Button 
            onClick={scrollToBooking}
            className="flex-[1.5] bg-vibrant-pink hover:bg-vibrant-pink/90 text-white rounded-[1.5rem] h-14 text-[10px] font-black uppercase tracking-widest shadow-lg relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <Sparkles className="w-5 h-5 mr-2" />
            Reserve Ritual ₹49
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
