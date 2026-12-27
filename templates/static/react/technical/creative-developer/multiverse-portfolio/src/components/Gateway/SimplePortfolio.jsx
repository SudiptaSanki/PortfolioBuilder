import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SplashCursor from './SplashCursor';
import LogoLoop from './LogoLoop';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiCloudflare, SiJavascript, SiFramer, SiNodedotjs } from 'react-icons/si';
import { FaGithub, FaLinkedin, FaEnvelope, FaDiscord } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import TurnstileWidget from '../Shared/TurnstileWidget';
import Globe from '../Cyberpunk/Globe';

const techLogos = [
  { node: <SiReact className="text-[#61DAFB]" />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs className="text-white" />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript className="text-[#3178C6]" />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss className="text-[#06B6D4]" />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiCloudflare className="text-[#F38020]" />, title: "Cloudflare", href: "https://cloudflare.com" },
  { node: <SiJavascript className="text-[#F7DF1E]" />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { node: <SiFramer className="text-white" />, title: "Framer Motion", href: "https://framer.com/motion" },
  { node: <SiNodedotjs className="text-[#339933]" />, title: "Node.js", href: "https://nodejs.org" },
];

const ShowcaseProject = ({ title, url, desc }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div 
      className="relative group border-b border-white/10 py-8 hover:bg-white/5 transition-colors px-6 rounded-xl cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      onClick={() => window.open(url, '_blank')}
    >
      <div className="flex justify-between items-center relative z-10">
        <div>
          <h3 className="text-2xl md:text-3xl font-bold font-sans text-white group-hover:text-[#00F0FF] transition-colors">{title}</h3>
          <p className="text-gray-400 font-sans mt-2">{desc}</p>
        </div>
        <span className="material-symbols-outlined text-gray-500 group-hover:text-white transition-colors transform group-hover:scale-110">open_in_new</span>
      </div>

      {isHovered && typeof window !== 'undefined' && (
        <div 
          className="fixed z-50 pointer-events-none rounded-xl overflow-hidden shadow-2xl border border-white/20 bg-black/90 backdrop-blur-md hidden md:block"
          style={{ 
            left: Math.min(mousePos.x + 20, window.innerWidth - 420), 
            top: Math.min(mousePos.y + 20, window.innerHeight - 270),
            width: '400px',
            height: '250px',
            transition: 'opacity 0.2s',
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <div className="w-full h-full relative overflow-hidden bg-black/20">
            <iframe 
              src={url} 
              className="absolute top-0 left-0 border-none opacity-80"
              title={title}
              style={{ pointerEvents: 'none', transform: 'scale(0.3125)', transformOrigin: '0 0', width: '1280px', height: '800px' }}
              sandbox="allow-same-origin allow-scripts"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default function SimplePortfolio({ onSelect }) {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [turnstileToken, setTurnstileToken] = useState(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return setStatus('error');
    setSending(true); setStatus(null);
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: import.meta.env.VITE_CONTACT_TO_EMAIL || 'hello@example.com',
          'cf-turnstile-response': turnstileToken || '',
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* Splash Cursor running in background of simple portfolio */}
      <SplashCursor 
        BACK_COLOR={{ r: 0.05, g: 0.05, b: 0.07 }}
        COLOR_UPDATE_SPEED={10}
      />
      
      {/* Sticky Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0c10]/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <div className="text-xl font-bold font-sans text-white cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          TARIQ<span className="text-gray-500">.DEV</span>
        </div>
        <div className="flex gap-6 text-sm font-sans text-gray-300">
          <button onClick={() => document.getElementById('projects-section').scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Projects</button>
          <button onClick={() => document.getElementById('contact-section').scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Contact</button>
        </div>
      </nav>

      <div className="w-full max-w-5xl mx-auto px-6 py-32 relative z-10 font-mono text-white" style={{ pointerEvents: 'auto' }}>
        
        {/* Hero Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 font-sans">
            Hi. I'm Tariq. <br />
            A Creative Developer.
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl font-sans">
            I build immersive web experiences bridging the gap between imagination and reality. 
            Welcome to my multiverse.
          </p>
        </motion.div>

        {/* About Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Bio Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-[#0a0c10]/80 border border-white/10 rounded-3xl p-8 backdrop-blur-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[60px]" />
            <h3 className="text-xl font-bold mb-4 font-sans relative z-10">About Me</h3>
            <p className="text-gray-400 font-sans leading-relaxed mb-6 relative z-10">
              I specialize in crafting high-performance, visually stunning web applications. 
              From neon-drenched futuristic interfaces to ethereal magical realms, I push the boundaries of frontend engineering using React, Three.js, and modern CSS.
            </p>
            <div className="flex flex-wrap gap-2 relative z-10">
              {['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'UI/UX Design', 'Cloudflare'].map(tech => (
                <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Location / Status Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#0a0c10]/80 border border-white/10 rounded-3xl p-8 backdrop-blur-xl flex flex-col justify-between min-h-[320px]"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                <span className="text-xs text-green-500 tracking-wider font-semibold">AVAILABLE FOR WORK</span>
              </div>
              <h3 className="text-xl font-bold font-sans">Global Base</h3>
            </div>
            
            <div className="w-full flex-1 min-h-[220px] my-4 relative rounded-xl overflow-hidden border border-white/5 bg-black/20">
               <Globe />
            </div>

            <p className="text-gray-400 text-sm mt-2 font-sans">
              Ready to collaborate across dimensions and timezones.
            </p>
          </motion.div>
        </div>

        {/* Logo Loop Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="w-full mb-32 h-[80px] relative rounded-xl bg-[#0a0c10]/50 border border-white/5 py-4 backdrop-blur-sm overflow-hidden"
        >
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0a0c10] to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0a0c10] to-transparent z-10" />
          <LogoLoop
            logos={techLogos}
            speed={120}
            direction="left"
            logoHeight={32}
            gap={60}
            hoverSpeed={0}
            fadeOut={false}
            scaleOnHover={true}
          />
        </motion.div>

        {/* Selected Projects Showcase */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <h2 id="projects-section" className="text-3xl font-bold mb-10 font-sans scroll-mt-24">Selected Projects</h2>
          <div className="flex flex-col gap-2">
            <ShowcaseProject 
              title="Multiverse Portfolio"
              desc="Multi-dimensional portfolio combining 3D WebGL scenes with interactive React layouts."
              url="https://example.com/multiverse" 
            />
            <ShowcaseProject 
              title="SHEETPULSE" 
              desc="Upload CSV or Excel files and turn them into searchable, filterable interactive dashboards." 
              url="https://example.com/sheetpulse" 
            />
            <ShowcaseProject 
              title="ALGOLEARN" 
              desc="Interactive learning hub for computer science fundamentals and algorithm walkthroughs." 
              url="https://example.com/algolearn" 
            />
            <ShowcaseProject 
              title="DECKFORGE" 
              desc="Developer utility that converts structured scripts and notes into clean slide decks." 
              url="https://example.com/deckforge" 
            />
            <ShowcaseProject 
              title="CHRONICLE LAB" 
              desc="Modern digital publishing experience for essays, chapters, and interactive stories." 
              url="https://example.com/chronicle-lab" 
            />
          </div>
        </motion.div>

        {/* The Dimensions (Work) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <h2 className="text-3xl font-bold mb-10 font-sans">Explore My Dimensions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Cyberpunk Card */}
            <div 
              onClick={() => onSelect('scifi')}
              className="group cursor-pointer relative overflow-hidden rounded-3xl border border-white/10 bg-[#0a0c10]/80 backdrop-blur-xl p-8 transition-all duration-500 hover:bg-[#00F0FF]/10 hover:border-[#00F0FF]/50"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00F0FF] rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity" />
              <span className="material-symbols-outlined text-4xl text-[#00F0FF] mb-6">rocket_launch</span>
              <h3 className="text-2xl font-bold text-white mb-2 font-sans tracking-wide">Cyberpunk Dimension</h3>
              <p className="text-gray-400 text-sm font-sans mb-8">Neon grids, terminal interfaces, and high-tech command centers. Enter the dark future.</p>
              <div className="inline-flex items-center gap-2 text-[#00F0FF] text-sm tracking-wider font-semibold group-hover:gap-4 transition-all">
                ENTER SYSTEM <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </div>
            </div>

            {/* Fantasy Card */}
            <div 
              onClick={() => onSelect('fantasy')}
              className="group cursor-pointer relative overflow-hidden rounded-3xl border border-white/10 bg-[#0a0c10]/80 backdrop-blur-xl p-8 transition-all duration-500 hover:bg-[#D4A542]/10 hover:border-[#D4A542]/50"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4A542] rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity" />
              <span className="material-symbols-outlined text-4xl text-[#D4A542] mb-6">auto_awesome</span>
              <h3 className="text-2xl font-bold text-white mb-2 font-sans tracking-wide">Fantasy Dimension</h3>
              <p className="text-gray-400 text-sm font-sans mb-8">Ethereal forests, dragon lairs, and magical realms. Journey into the enchanted.</p>
              <div className="inline-flex items-center gap-2 text-[#D4A542] text-sm tracking-wider font-semibold group-hover:gap-4 transition-all">
                ENTER REALM <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Footer / Contact */}
        <motion.div 
          id="contact-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="py-16 border-t border-white/10 scroll-mt-24"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            {/* Social Links & Info */}
            <div>
              <h2 className="text-3xl font-bold mb-4 font-sans">Let's connect.</h2>
              <p className="text-gray-400 font-sans mb-10">Whether you have a question, a project proposal, or just want to say hi, I'll try my best to get back to you!</p>
              
              <div className="flex flex-col gap-4 font-sans">
                <a href="mailto:hello@example.com" className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group">
                  <FaEnvelope className="text-2xl text-red-400 group-hover:scale-110 transition-transform" />
                  <div>
                    <div className="font-bold text-white">Email</div>
                    <div className="text-sm text-gray-400">hello@example.com</div>
                  </div>
                </a>
                
                <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group">
                  <FaGithub className="text-2xl text-white group-hover:scale-110 transition-transform" />
                  <div>
                    <div className="font-bold text-white">GitHub</div>
                    <div className="text-sm text-gray-400">@yourusername</div>
                  </div>
                </a>

                <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group">
                  <FaLinkedin className="text-2xl text-blue-400 group-hover:scale-110 transition-transform" />
                  <div>
                    <div className="font-bold text-white">LinkedIn</div>
                    <div className="text-sm text-gray-400">Professional Network</div>
                  </div>
                </a>

                <a href="https://discord.gg/your-invite" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group">
                  <FaDiscord className="text-2xl text-[#5865F2] group-hover:scale-110 transition-transform" />
                  <div>
                    <div className="font-bold text-white">Discord</div>
                    <div className="text-sm text-gray-400">Join the Server</div>
                  </div>
                </a>
              </div>
            </div>

            {/* EmailJS Contact Form */}
            <div className="bg-[#0a0c10]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
              <h3 className="text-xl font-bold mb-6 font-sans">Send a Transmission</h3>
              <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-gray-400 uppercase tracking-widest font-sans">Name</label>
                  <input required name="name" value={formData.name} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white font-sans focus:outline-none focus:border-white/30 transition-colors" placeholder="Your name" />
                </div>
                
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-gray-400 uppercase tracking-widest font-sans">Email</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white font-sans focus:outline-none focus:border-white/30 transition-colors" placeholder="your@email.com" />
                </div>

                <div className="flex flex-col gap-2 mb-2">
                  <label className="text-xs text-gray-400 uppercase tracking-widest font-sans">Message</label>
                  <textarea required name="message" value={formData.message} onChange={handleChange} rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white font-sans resize-y focus:outline-none focus:border-white/30 transition-colors" placeholder="Your message..." />
                </div>

                <TurnstileWidget onVerify={setTurnstileToken} theme="dark" />

                <button disabled={sending} type="submit" className="w-full py-4 mt-2 bg-white text-black font-bold font-sans rounded-xl hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  {sending ? 'Sending...' : 'Send Message'}
                </button>

                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="p-4 bg-green-500/10 border border-green-500/30 text-green-400 text-sm rounded-xl text-center font-sans">
                      Message sent successfully!
                    </motion.div>
                  )}
                  {status === 'error' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl text-center font-sans">
                      Failed to send message. Please try again.
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
            
          </div>
        </motion.div>

      </div>
    </>
  );
}
