/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  MapPin, 
  Calendar, 
  Clock, 
  Music, 
  Music2, 
  ChevronDown,
  Flower,
  Flower2,
  Sprout,
  Wind,
  Users,
  CheckCircle2,
  Info,
  Drum,
  Share2,
  Download
} from 'lucide-react';

// --- Components ---

const ImageWithFallback = ({ src, alt, className, fallback }: { src: string, alt: string, className?: string, fallback: string }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  return (
    <img 
      src={hasError ? fallback : imgSrc} 
      alt={alt} 
      className={className}
      onError={() => {
        if (!hasError) {
          setHasError(true);
        }
      }}
      referrerPolicy="no-referrer"
    />
  );
};

const Sparkles = () => {
  const [sparkles, setSparkles] = useState<any[]>([]);

  useEffect(() => {
    const p = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 2 + 2,
      delay: Math.random() * 5,
    }));
    setSparkles(p);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {sparkles.map((s) => (
        <motion.div
          key={s.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 1, 0.5, 1, 0],
            scale: [0, 1, 0.8, 1, 0],
          }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            delay: s.delay,
            ease: "easeInOut"
          }}
          className="absolute bg-wedding-gold rounded-full shadow-[0_0_10px_#D4AF37]"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
          }}
        />
      ))}
    </div>
  );
};

const FallingFlowers = () => {
  const [flowers, setFlowers] = useState<any[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const types = ['flower', 'flower2', 'sprout', 'heart', 'lotus'];
      const colors = [
        'text-wedding-pink/30', 
        'text-wedding-gold/20', 
        'text-rose-400/20', 
        'text-amber-200/20',
        'text-orange-200/20'
      ];
      
      setFlowers((prev) => [
        ...prev.slice(-30), // Even more density
        {
          id: Math.random(),
          left: Math.random() * 100,
          size: Math.random() * 25 + 10,
          duration: Math.random() * 10 + 8,
          rotation: Math.random() * 360,
          type: types[Math.floor(Math.random() * types.length)],
          color: colors[Math.floor(Math.random() * colors.length)],
          sway: Math.random() * 120 - 60,
          drift: Math.random() * 200 - 100, // Horizontal drift
          delay: Math.random() * 2,
          spinDir: Math.random() > 0.5 ? 1 : -1,
        },
      ]);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <AnimatePresence>
        {flowers.map((f) => (
          <motion.div
            key={f.id}
            initial={{ opacity: 0, y: -50, x: 0, rotate: f.rotation }}
            animate={{ 
              opacity: [0, 0.8, 0.8, 0], 
              y: '110vh', 
              x: [0, f.sway, f.drift, f.sway, f.drift], 
              rotate: f.rotation + (720 * f.spinDir) 
            }}
            transition={{ 
              duration: f.duration, 
              ease: "linear",
              delay: f.delay,
              x: { duration: f.duration, ease: "easeInOut" } 
            }}
            className={`absolute ${f.color}`}
            style={{ left: `${f.left}%` }}
          >
            {f.type === 'flower' && <Flower size={f.size} />}
            {f.type === 'flower2' && <Flower2 size={f.size} />}
            {f.type === 'sprout' && <Sprout size={f.size} />}
            {f.type === 'heart' && <Heart size={f.size} />}
            {f.type === 'lotus' && <Flower size={f.size} className="rotate-180" />}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

const CountdownTimer = ({ targetDate }: { targetDate: string }) => {
  const [timeLeft, setTimeLeft] = useState<{ days: number, hours: number, minutes: number, seconds: number }>({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(targetDate).getTime() - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="flex justify-center gap-4 sm:gap-6 my-8">
      {[
        { label: 'दिवस', value: timeLeft.days },
        { label: 'तास', value: timeLeft.hours },
        { label: 'मिनिटे', value: timeLeft.minutes },
        { label: 'सेकंद', value: timeLeft.seconds },
      ].map((item, idx) => (
        <div key={idx} className="flex flex-col items-center">
          <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full border-2 border-wedding-gold flex items-center justify-center bg-white/50 backdrop-blur-sm shadow-lg mb-2">
            <span className="text-xl sm:text-3xl font-bold text-wedding-gold">{item.value}</span>
          </div>
          <span className="text-[10px] sm:text-xs font-medium uppercase tracking-widest text-wedding-maroon">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

const SectionDivider = () => (
  <div className="flex items-center justify-center my-6 opacity-60">
    <div className="h-[1px] w-12 bg-wedding-gold" />
    <Flower2 className="mx-4 text-wedding-gold w-5 h-5" />
    <div className="h-[1px] w-12 bg-wedding-gold" />
  </div>
);

const LocalizedFlowerShower = () => {
  const [petals, setPetals] = useState<any[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPetals((prev) => [
        ...prev.slice(-8),
        {
          id: Math.random(),
          left: Math.random() * 100,
          size: Math.random() * 10 + 8,
          duration: Math.random() * 3 + 2,
          rotation: Math.random() * 360,
        },
      ]);
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none z-20">
      <AnimatePresence>
        {petals.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: -20, x: 0, rotate: p.rotation }}
            animate={{ 
              opacity: [0, 1, 1, 0], 
              y: '120%', 
              x: (Math.random() - 0.5) * 30,
              rotate: p.rotation + 180 
            }}
            transition={{ duration: p.duration, ease: "linear" }}
            className="absolute text-wedding-pink/60"
            style={{ left: `${p.left}%` }}
          >
            <Flower2 size={p.size} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

const PhotoFrame = ({ src, name, fallback }: { src: string, name: string, fallback: string }) => (
  <div className="relative group">
    {/* Blooming background effect */}
    <motion.div 
      animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -inset-4 bg-wedding-gold/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"
    />
    
    <div className="w-32 h-32 sm:w-[140px] sm:h-[140px] mx-auto overflow-hidden rounded-full border-4 border-wedding-gold shadow-2xl transition-transform duration-500 group-hover:scale-105 flex items-center justify-center bg-[#F5F5F5] relative">
      <LocalizedFlowerShower />
      <ImageWithFallback 
        src={src} 
        alt={name} 
        className="w-full h-full object-cover relative z-10"
        fallback={fallback}
      />
      {/* Overlay gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 z-10" />
    </div>
    <div className="mt-4">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-wedding-maroon text-2xl font-bold font-marathi whitespace-nowrap"
      >
        {name}
      </motion.div>
    </div>
    
    {/* Floating decorative flowers around frame */}
    <div className="absolute -top-2 -right-2 text-wedding-gold opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 group-hover:rotate-12">
      <Flower2 size={24} />
    </div>
    <div className="absolute -bottom-2 -left-2 text-wedding-gold opacity-0 group-hover:opacity-100 transition-all duration-700 delay-200 group-hover:-rotate-12">
      <Flower2 size={20} />
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    // Auto-play music on open if possible
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play().catch(() => {
          // Browser might block autoplay
        });
        setIsMuted(false);
      }
    }, 500);
  };

  return (
    <div className="min-h-screen relative bg-wedding-cream overflow-x-hidden flex justify-center items-center py-8">
      <Sparkles />
      <FallingFlowers />
      
      {/* Hidden Audio Element */}
      <audio 
        ref={audioRef} 
        loop
        src="/music/wedding_tune.mp4" // Assuming the uploaded video is accessible here, or placeholder
      />

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: 'नितीन & नेहा Wedding Invitation',
                text: 'You are cordially invited to the wedding of नितीन & नेहा.',
                url: window.location.href,
              });
            }
          }}
          className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl border border-wedding-gold/30 hover:bg-wedding-gold hover:text-white transition-colors cursor-pointer"
        >
          <Share2 className="w-6 h-6" />
        </motion.button>
        
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={toggleAudio}
          className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl border border-wedding-gold/30 hover:bg-wedding-gold hover:text-white transition-colors cursor-pointer"
        >
          {isMuted ? <Music2 className="w-6 h-6" /> : <Music className="w-6 h-6 animate-pulse" />}
        </motion.button>
      </div>

      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="envelope"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -100, scale: 0.9, rotate: 5 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-wedding-cream p-4"
          >
            <motion.div 
              className="relative w-full max-w-md aspect-[3/4] bg-white shadow-2xl rounded-lg p-8 border-t-[10px] border-wedding-maroon flex flex-col items-center justify-center overflow-hidden"
              whileHover={{ scale: 1.02 }}
            >
              <div className="mandala-bg absolute inset-0 opacity-10" />
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
                className="mb-6"
              >
                <ImageWithFallback 
                  src="/images/wedding/ganpati.jpg" 
                  alt="Lord Ganesha" 
                  className="w-32 h-32 object-contain filter drop-shadow-lg rounded-full"
                  fallback="https://picsum.photos/seed/ganesha-gold/200/200"
                />
              </motion.div>

              <h2 className="text-3xl font-marathi gold-gradient-text mb-4 text-center">शुभविवाह सोहळा</h2>
              <p className="text-wedding-maroon font-serif text-lg tracking-widest uppercase mb-8">नितीन & नेहा</p>
              
              <button 
                onClick={handleOpen}
                className="group relative px-8 py-3 bg-wedding-gold text-white rounded-full font-serif tracking-[.25em] text-sm uppercase transition-all hover:bg-wedding-maroon hover:scale-105 active:scale-95 shadow-lg overflow-hidden"
              >
                <span className="relative z-10">Click to Open</span>
                <motion.div 
                  className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700" 
                />
              </button>

              <div className="absolute top-4 right-4 flex gap-1 opacity-20">
                <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 3 }}>
                  <Flower2 className="w-8 h-8 text-wedding-maroon rotate-45" />
                </motion.div>
              </div>
              <div className="absolute bottom-4 left-4 flex gap-1 opacity-20">
                <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 3, delay: 1.5 }}>
                  <Flower2 className="w-8 h-8 text-wedding-maroon -rotate-45" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className={`relative z-10 transition-all duration-1000 w-full max-w-4xl mx-auto ${isOpen ? 'opacity-100' : 'opacity-0 blur-xl pointer-events-none'}`}>
        {/* Full Screen Invitation Card Content */}
        <div className="bg-card-bg luxury-border-frame relative overflow-hidden px-8 py-12 flex flex-col items-center min-h-[700px] wedding-card-gradient shadow-2xl">
          
          <div className="mandala-bg" />
          
          {/* Animated Floral Border */}
          <div className="absolute inset-0 pointer-events-none z-10 opacity-20">
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
               className="absolute -top-20 -left-20 text-wedding-gold"
            >
              <Flower2 size={150} />
            </motion.div>
            <motion.div 
               animate={{ rotate: -360 }}
               transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
               className="absolute -bottom-20 -right-20 text-wedding-gold"
            >
              <Flower2 size={150} />
            </motion.div>
          </div>
          
          {/* Floral Corners */}
          <div className="floral-corner floral-top-left" />
          <div className="floral-corner floral-top-right" />
          <div className="floral-corner floral-bottom-left" />
          <div className="floral-corner floral-bottom-right" />

          {/* Deities Section */}
          <div className="w-full flex justify-between items-center mb-8 z-10 px-4">
            <div className="text-center w-32 sm:w-48">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-3 border-wedding-gold mx-auto mb-2 overflow-hidden bg-white shadow-md flex items-center justify-center">
                <ImageWithFallback 
                  src="/images/wedding/Mahadev.jpg" 
                  alt="Mahadev" 
                  className="w-full h-full object-cover"
                  fallback="https://picsum.photos/seed/shiv/100/100"
                />
              </div>
              <div className="text-[10px] sm:text-[14px] font-bold text-text-detail font-marathi">श्री महादेव प्रसन्न</div>
            </div>

            <div className="text-center">
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1.1 }}
                transition={{ repeat: Infinity, duration: 3, repeatType: 'reverse' }}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-wedding-gold mx-auto overflow-hidden bg-white shadow-lg flex items-center justify-center p-1"
              >
                <ImageWithFallback 
                  src="/images/wedding/ganpati.jpg" 
                  alt="Ganpati" 
                  className="w-full h-full object-contain"
                  fallback="https://picsum.photos/seed/ganesha/200/200"
                />
              </motion.div>
              <div className="mt-2 text-[10px] sm:text-[14px] font-bold text-text-detail font-marathi">श्री गणेश प्रसन्न</div>
            </div>

            <div className="text-center w-32 sm:w-48">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-3 border-wedding-gold mx-auto mb-2 overflow-hidden bg-white shadow-md flex items-center justify-center">
                <ImageWithFallback 
                  src="/images/wedding/tulajabhavani.jpg" 
                  alt="Tuljabhavani" 
                  className="w-full h-full object-cover"
                  fallback="https://picsum.photos/seed/devi/100/100"
                />
              </div>
              <div className="text-[10px] sm:text-[14px] font-bold text-text-detail font-marathi">श्री तुळजाभवानी प्रसन्न</div>
            </div>
          </div>

          {/* Heading */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-4xl sm:text-5xl lg:text-[48px] font-serif gold-gradient-text text-center font-black tracking-widest leading-tight z-10 mb-8"
          >
            शुभविवाह सोहळा
          </motion.h1>

          {/* Couple Section */}
          <div className="w-full flex flex-col md:flex-row justify-center gap-12 lg:gap-[60px] mb-12 z-10">
            {/* Groom side */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex-1 flex flex-col items-center text-center"
            >
              <PhotoFrame 
                src="/images/wedding/groom.jpg" 
                name="चि. नितीन" 
                fallback="https://picsum.photos/seed/groom/400/500"
              />
              <div className="mt-4 text-[14px] leading-relaxed text-wedding-brown space-y-1">
                <p className="font-bold text-lg">श्री रमेश सोपानराव आवचार पा.</p>
                <p>यांचे ज्येष्ठ चिरंजीव</p>
                <p>रा. ताडबोरगाव ता. मानवत जि. परभणी</p>
              </div>
            </motion.div>

            {/* Bride side */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex-1 flex flex-col items-center text-center"
            >
              <PhotoFrame 
                src="/images/wedding/bride.jpg" 
                name="चि. सौ. का. नेहा" 
                fallback="https://picsum.photos/seed/bride/400/500"
              />
              <div className="mt-4 text-[14px] leading-relaxed text-wedding-brown space-y-1">
                <p className="font-bold text-lg">श्री. केरबा यादवराव पाते यांची नात व</p>
                <p>श्री. रघुनाथ केरबा पाते यांची द्वितीय कन्या</p>
                <p>रा. ताडबोरगाव ता. मानवत जि. परभणी</p>
              </div>
            </motion.div>
          </div>

          {/* Announcement */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center mb-12 z-10 px-4"
          >
            <div className="text-[24px] font-bold text-wedding-maroon mb-3">|| शुभविवाह ||</div>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="text-[15px] leading-relaxed text-[#3E2723] max-w-[700px] mx-auto font-serif"
            >
              वैशाख शुद्ध २५ शके १९४८ स.ति. दि ३०/०४/२०२६ गुरुवार दुपारी १२.३१ मि.<br />
              या शुभमुहूर्तावर करण्यात येत आहे. तरी या शुभ मंगल प्रसंगी<br />
              सहकुटुंब उपस्थित राहून वधू वरांस आशीर्वाद द्यावे ही नम्र विनंती
            </motion.p>
          </motion.div>

          {/* Events Section */}
          <div className="w-full flex flex-col md:flex-row justify-center gap-8 mb-8 z-10 px-4">
            <div className="bg-white/70 border border-wedding-gold p-6 rounded-xl w-full max-w-[300px] text-center shadow-lg backdrop-blur-sm self-center">
              <div className="font-bold text-wedding-maroon mb-3 text-[18px] underline underline-offset-4">विवाहस्थळ</div>
              <div className="text-[13px] leading-relaxed text-wedding-brown">
                दि. ३०/०४/२०२६<br />
                महादेव मंदिर, ताड बोरगाव
              </div>
            </div>

            <div className="bg-white/70 border border-wedding-gold p-6 rounded-xl w-full max-w-[300px] text-center shadow-lg backdrop-blur-sm self-center">
              <div className="font-bold text-wedding-maroon mb-3 text-[18px] underline underline-offset-4">हळदी समारंभ</div>
              <div className="text-[13px] leading-relaxed text-wedding-brown">
                दि. २९/०४/२०२६<br />
                सायंकाळी ७.३५ वा विवाहस्थळी
              </div>
            </div>
          </div>

          <CountdownTimer targetDate="2026-04-30T12:31:00" />

          {/* Invitation Card Image Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full max-w-2xl mx-auto my-12 z-10 px-4"
          >
            <div className="bg-white p-3 rounded-xl shadow-2xl border-2 border-wedding-gold relative group">
              <div className="absolute inset-0 border-[1px] border-wedding-gold/20 m-1 rounded-lg pointer-events-none" />
              <ImageWithFallback
                src="/images/wedding/invitation_card.jpg"
                alt="Invitation Card"
                className="w-full h-auto rounded shadow-sm"
                fallback="https://picsum.photos/seed/wedding-card/800/1200"
              />
            </div>
            <p className="text-center mt-6 text-wedding-maroon font-serif tracking-[.3em] uppercase text-[10px] opacity-60">|| निमंत्रण पत्रिका ||</p>
          </motion.div>

          {/* RSVP and Maps restyled */}
          <div className="w-full mt-12 bg-transparent z-10 px-4">
            <div className="line-divider mb-12" />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 px-4">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-wedding-maroon text-center">लोकेशन</h3>
                <div className="aspect-video w-full rounded-2xl overflow-hidden border-2 border-wedding-gold shadow-xl relative group">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3752.128796853753!2d76.5958722!3d19.3323347!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd00e608c4e1d2d%3A0x3637d5cf403dd19!2z4KSu4KS54KS-4KSm4KWH4KS1IOCkruCkguCkpuCkv+CksA!5e0!3m2!1sen!2sin!4v1713390000000!5m2!1sen!2sin" 
                    className="w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                    allowFullScreen={true}
                    loading="lazy"
                  ></iframe>
                  <a 
                    href="https://www.google.com/maps/place/%E0%A4%AE%E0%A4%B9%E0%A4%BE%E0%A4%A6%E0%A5%87%E0%A4%B5+%E0%A4%AE%E0%A4%82%E0%A4%A6%E0%A4%BF%E0%A4%B0/@19.3323297,76.5984471,17z" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="absolute inset-0 bg-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <div className="bg-wedding-maroon text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      Open in Maps
                    </div>
                  </a>
                </div>
                <div className="text-center">
                  <a 
                    href="https://www.google.com/maps/place/%E0%A4%AE%E0%A4%B9%E0%A4%BE%E0%A4%A6%E0%A5%87%E0%A4%B5+%E0%A4%AE%E0%A4%82%E0%A4%A6%E0%A4%BF%E0%A4%B0/@19.3323297,76.5984471,17z" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-wedding-maroon font-bold hover:underline"
                  >
                    <MapPin className="w-5 h-5" />
                    नकाशावर पहा (View on Map)
                  </a>
                </div>
              </div>

              <div className="bg-white/50 border border-wedding-gold/30 p-8 rounded-2xl shadow-inner">
                <h3 className="text-xl font-bold text-wedding-maroon text-center mb-6">RSVP</h3>
                <form className="space-y-4">
                  <input type="text" placeholder="तुमचे नाव" className="w-full bg-white border border-wedding-gold/20 rounded-lg px-4 py-2 focus:ring-1 focus:ring-wedding-gold outline-none text-sm" />
                  <div className="flex gap-4">
                     <select className="flex-1 bg-white border border-wedding-gold/20 rounded-lg px-4 py-2 text-sm">
                      <option>पाहुणे संख्या</option>
                      <option>१</option><option>२</option><option>३+</option>
                    </select>
                    <select className="flex-1 bg-white border border-wedding-gold/20 rounded-lg px-4 py-2 text-sm">
                      <option>येणार?</option>
                      <option>येणार</option><option>येणे कठीण आहे</option>
                    </select>
                  </div>
                  <button type="button" className="w-full bg-wedding-maroon text-white font-bold py-3 rounded-lg shadow-lg hover:bg-wedding-brown transition-all">सबमिट करा</button>
                </form>
              </div>
            </div>
          </div>

          {/* Footer Section restyled below */}

          {/* Footer Section */}
          <div className="w-full flex flex-col items-center mt-auto pt-8 z-10 px-4">
            <div className="line-divider mb-8" />
            <div className="flex justify-center items-center w-full px-4 text-center">
              <span className="text-4xl opacity-80 mx-4 sm:mx-8">🥁</span>
              <div className="inviter-box">
                <div className="text-[12px] uppercase tracking-widest text-[#8D6E63] mb-1 font-serif">निमंत्रक</div>
                <div className="text-[20px] font-bold text-wedding-brown font-marathi">समस्त आवचार पा. परिवार</div>
              </div>
              <span className="text-4xl opacity-80 mx-4 sm:mx-8">🥁</span>
            </div>

            <div className="flex justify-center gap-8 mt-12 opacity-40">
              <Flower2 className="w-6 h-6 animate-spin-slow text-wedding-gold" />
              <Heart className="w-6 h-6 animate-pulse text-wedding-maroon" />
              <Flower2 className="w-6 h-6 animate-spin-slow text-wedding-gold" />
            </div>

            <p className="mt-12 text-[10px] uppercase tracking-[.4em] text-gray-400 font-sans">Made with love for नितीन & नेहा</p>
          </div>
        </div>

        {/* Floating Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="fixed bottom-10 left-1/2 -translate-x-1/2 z-20 pointer-events-none opacity-40"
        >
          <ChevronDown className="w-6 h-6 text-wedding-maroon" />
        </motion.div>
      </main>

      {/* Background Mandala overlay on Body */}
      <div className="mandala-bg opacity-[0.03]" />
    </div>
  );
}
