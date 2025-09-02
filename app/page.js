'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, Twitter, Linkedin, Mail, Clock, Calendar, Zap, Sparkles } from 'lucide-react';

import ParticleBackground from './components/ParticleBackground';
import TypewriterText from './components/TypewriterText';
import MorphingText from './components/MorphingText';
import InteractiveText from './components/InteractiveText';
import ThankYouModal from './components/ThankYouModal';
import useIsClient from './components/hooks/useIsClient';

function ComingSoon() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [textEffects, setTextEffects] = useState([]);
  const effectId = useRef(0);
  const isClient = useIsClient();

  // Set the launch date (30 days from now)
  const launchDate = new Date();
  launchDate.setDate(launchDate.getDate() + 30);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const difference = launchDate.getTime() - now.getTime();

      if (difference <= 0) {
        setDays(0);
        setHours(0);
        setMinutes(0);
        setSeconds(0);
        return;
      }

      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      setDays(d);

      const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      setHours(h);

      const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      setMinutes(m);

      const s = Math.floor((difference % (1000 * 60)) / 1000);
      setSeconds(s);
    }, 1000);

    return () => clearInterval(interval);
  }, [launchDate]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    
    // Save to localStorage
    const subscriptions = JSON.parse(localStorage.getItem('blaisevaSubscriptions') || '[]');
    subscriptions.push({ email, date: new Date().toISOString() });
    localStorage.setItem('blaisevaSubscriptions', JSON.stringify(subscriptions));
    
    setSubscribed(true);
    setShowThankYou(true);
    setEmail('');
  };

  const createTextEffect = (e) => {
    const texts = ["WOW!", "AMAZING!", "COOL!", "AWESOME!", "RADICAL!"];
    const colors = ["#298cb5", "#d2e5fa", "#ff6b6b", "#4ecdc4", "#f9c74f"];
    
    const randomText = texts[Math.floor(Math.random() * texts.length)];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    const newEffect = {
      id: effectId.current++,
      x: e.clientX,
      y: e.clientY,
      text: randomText,
      color: randomColor
    };
    
    setTextEffects(prev => [...prev, newEffect]);
    
    // Remove effect after animation completes
    setTimeout(() => {
      setTextEffects(prev => prev.filter(effect => effect.id !== newEffect.id));
    }, 2000);
  };

  const countdownItems = [
    { value: days, label: 'Days', icon: <Calendar size={14} /> },
    { value: hours, label: 'Hours', icon: <Clock size={14} /> },
    { value: minutes, label: 'Minutes', icon: <Zap size={14} /> },
    { value: seconds, label: 'Seconds', icon: <Sparkles size={14} /> }
  ];

  const morphingTexts = ["Digital Future", "Revolution", "Innovation", "Transformation"];

  return (
    <div 
      className="relative min-h-screen w-full overflow-hidden cursor-default"
      onClick={createTextEffect}
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#112236] via-[#0d1a2d] to-[#09121e] animate-gradient"></div>
      
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Text Effects */}
      <AnimatePresence>
        {textEffects.map(effect => (
          <motion.div
            key={effect.id}
            className="fixed text-lg font-bold pointer-events-none z-50"
            style={{
              left: effect.x - 50,
              top: effect.y - 20,
              color: effect.color
            }}
            initial={{ 
              opacity: 1,
              y: 0,
              scale: 0.5
            }}
            animate={{ 
              opacity: 0,
              y: -50,
              scale: 1.5
            }}
            transition={{ 
              duration: 2,
              ease: "easeOut"
            }}
          >
            {effect.text}
          </motion.div>
        ))}
      </AnimatePresence>
      
      {/* Thank You Modal */}
      <ThankYouModal isOpen={showThankYou} onClose={() => setShowThankYou(false)} />
      
      {/* Content Container */}
      <div className="relative z-10 flex flex-col min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <nav className="flex justify-center items-center py-6 md:py-8">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-2xl md:text-3xl font-bold flex items-center"
          >
            <span className="text-[#d2e5fa] tracking-tighter font-black">BLAISE</span>
            <motion.span 
              className="text-[#298cb5] font-black"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >VA</motion.span>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="ml-2"
            >
              <Sparkles size={16} className="text-[#298cb5]" />
            </motion.div>
          </motion.div>
        </nav>

        {/* Main Content - Reversed order on mobile */}
        <main className="flex flex-col-reverse md:flex-row flex-1 items-center justify-between py-8 md:py-12 lg:py-16 gap-8">
          {/* Text Content */}
          <motion.div 
            className="flex-1 flex flex-col justify-center md:items-start text-left max-w-md lg:max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center justify-center bg-[#112236] bg-opacity-50 px-4 py-2 rounded-full mb-6 border border-[#298cb5] border-opacity-30"
            >
              <Clock size={16} className="text-[#298cb5] mr-2" />
              <span className="text-sm text-[#d2e5fa]">Are you ready <span className="text-[#298cb5] font-bold">?</span></span>
            </motion.div>

            <div className="mb-4">
              <p className="text-lg text-[#d2e5fa] text-opacity-90 max-w-md">
                <TypewriterText 
                  text="Special things building, launch soon." 
                  delay={1000}
                />
              </p>
            </div>

            {/* Next level with me inspired text */}
            <motion.div 
              className="mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="text-[#d2e5fa] text-sm md:text-sm font-black tracking-tighter uppercase mb-2">
                blaise<span className="text-[#298cb5]">va</span> is the <MorphingText texts={morphingTexts} className="ml-2" />
              </div>
            </motion.div>

            {/* Title */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-[#d2e5fa] mb-4 leading-none tracking-tighter uppercase">
              COMING <span className="text-[#298cb5]">SOON</span>
            </h1>

            {/* Countdown */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 w-full max-w-sm">
              {countdownItems.map((item, index) => (
                <motion.div 
                  key={index}
                  className="flex flex-col items-center p-4 bg-[#112236] bg-opacity-50 rounded-xl border border-[#298cb5] border-opacity-20 glass-card"
                  whileHover={{ y: -5, backgroundColor: 'rgba(41, 140, 181, 0.1)' }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="text-2xl font-bold text-[#d2e5fa] mb-1">{item.value}</div>
                  <div className="flex items-center text-xs text-[#d2e5fa] text-opacity-80">
                    {item.icon}
                    <span className="ml-1">{item.label}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Subscription */}
            <div className="w-full max-w-md">
              <p className="text-[#d2e5fa] text-opacity-90 mb-4 text-sm">Get notified when we launch</p>
              {isClient && (
                <>
                  <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      placeholder="Your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="flex-1 px-4 py-3 bg-[#112236] bg-opacity-50 text-[#d2e5fa] placeholder-[#d2e5fa] placeholder-opacity-60 rounded-lg border border-[#298cb5] border-opacity-30 focus:outline-none focus:ring-2 focus:ring-[#298cb5] transition duration-300 text-sm glass-input"
                    />
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-gradient-to-r from-[#298cb5] to-[#1e87b0] text-white rounded-lg font-medium flex items-center justify-center space-x-2 text-sm"
                    >
                      <Mail size={16} />
                      <span>{subscribed ? 'Subscribed!' : 'Notify Me'}</span>
                    </motion.button>
                  </form>
                  <AnimatePresence>
                    {subscribed && (
                      <motion.p 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-[#298cb5] mt-3 text-sm"
                      >
                        Thanks for subscribing! We will notify you when we launch.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </>
              )}
            </div>

            {/* Social Media Links */}
            <motion.div 
              className="flex space-x-6 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <motion.a 
                href="https://www.instagram.com/blai_seva/" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d2e5fa] hover:text-[#298cb5] transition-colors duration-300"
                whileHover={{ scale: 1.2, y: -2 }}
              >
                <Instagram size={24} />
              </motion.a>
              <motion.a 
                href="https://x.com/BlaiseVA001" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d2e5fa] hover:text-[#298cb5] transition-colors duration-300"
                whileHover={{ scale: 1.2, y: -2 }}
              >
                <Twitter size={24} />
              </motion.a>
              <motion.a 
                href="https://www.linkedin.com/in/blaiseva-va-444a27381/" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#d2e5fa] hover:text-[#298cb5] transition-colors duration-300"
                whileHover={{ scale: 1.2, y: -2 }}
              >
                <Linkedin size={24} />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Video - Now appears above on mobile */}
          <motion.div 
            className="flex-1 flex items-center justify-center w-full mb-8 md:mb-0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <motion.div 
              className="relative rounded-2xl overflow-hidden shadow-2xl w-full max-w-2xl glass-card"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="absolute inset-0 rounded-2xl border-2 border-[#298cb5] border-opacity-30 pointer-events-none"></div>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-transparent via-transparent to-[#298cb5] opacity-10 pointer-events-none"></div>
              <div className="absolute inset-0 rounded-2xl shadow-[inset_0_0_50px_rgba(41,140,181,0.2)] pointer-events-none"></div>
              
              <div
                className="absolute -inset-2 bg-gradient-to-r from-[#298cb5] to-[#112236] rounded-2xl opacity-40 blur-lg pointer-events-none"
              />

              <video
                autoPlay
                loop
                muted
                playsInline
                className="relative z-10 w-full h-auto rounded-2xl"
              >
                <source src="/blaise.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </motion.div>
        </main>

        {/* Footer */}
        <motion.footer 
          className="py-6 text-center text-[#d2e5fa] text-opacity-80 text-xs border-t border-[#298cb5] border-opacity-20 mt-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <p>© {new Date().getFullYear()} BlaiseVA. All rights reserved.</p>
        </motion.footer>
      </div>
    </div>
  );
}

export default ComingSoon;