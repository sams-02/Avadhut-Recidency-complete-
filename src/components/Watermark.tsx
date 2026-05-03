import { motion } from "motion/react";

export function Watermark() {
  return (
    <div className="w-full bg-text-primary pt-12 pb-4 flex justify-center items-center overflow-hidden relative">
      {/* 5-second pulsating background glow */}
      <motion.div 
        animate={{ opacity: [0.2, 0.8, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-primary/10 via-transparent to-transparent" 
      />
      
      {/* 5-second sweeping shine effect */}
      <motion.div 
        animate={{ x: ["-150%", "150%"] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-primary/10 to-transparent w-full" 
      />
      
      <motion.a
        href="https://www.instagram.com/samarth.b20/"
        target="_blank"
        rel="noopener noreferrer"
        animate={{ y: [0, -3, 0], boxShadow: ["0px 8px 30px rgba(0,0,0,0.3)", "0px 15px 40px rgba(212,175,55,0.15)", "0px 8px 30px rgba(0,0,0,0.3)"] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-4 sm:gap-5 px-6 sm:px-8 py-3.5 rounded-full bg-surface/5 backdrop-blur-md border border-surface/10 hover:border-accent-primary/40 hover:bg-surface/10 transition-all duration-700 relative z-10 group"
      >
        <div className="flex flex-col items-end">
          <span className="text-[9px] uppercase tracking-[0.3em] text-surface/60 font-semibold mb-0.5">
            Designed & Developed by
          </span>
          <span className="font-serif text-2xl font-medium tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#AA7C11]">
            MR.Samarth
          </span>
        </div>
        
        <div className="w-[1px] h-10 bg-gradient-to-b from-transparent via-surface/20 to-transparent mx-1 sm:mx-2" />
        
        <motion.div 
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="p-1 rounded-full transition-transform duration-700 hover:scale-110 flex items-center justify-center"
        >
          <img 
            src="/images/Instagram_logo_2016.svg.webp" 
            alt="Instagram" 
            className="w-8 h-8 object-contain drop-shadow-md"
            loading="lazy"
          />
        </motion.div>
      </motion.a>
    </div>
  );
}
