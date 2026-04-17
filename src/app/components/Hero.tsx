import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenContractModal: () => void;
  onOpenDeveloperModal: () => void;
}

export function Hero({ onOpenContractModal, onOpenDeveloperModal }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: '100px 100px'
        }} />
      </div>

      {/* Gradient orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 pt-32 pb-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left content */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm text-white/80">AI-Powered Talent Matching</span>
            </div>

            <h1 className="text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[0.95] mb-6">
              World-Class
              <br />
              <span className="text-white/40">Software</span>
              <br />
              Engineers
            </h1>

            <p className="text-xl text-white/60 max-w-xl leading-relaxed">
              The perfect bridge between elite developers and ambitious projects. Our AI matches your requirements with the right talent—instantly.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={onOpenContractModal}
              className="px-8 py-4 bg-white text-black font-medium text-lg hover:bg-white/90 transition-all flex items-center justify-center gap-2 group"
            >
              Propose a Contract
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onOpenDeveloperModal}
              className="px-8 py-4 bg-white/5 border border-white/20 text-white font-medium text-lg hover:bg-white/10 transition-all"
            >
              Join as Developer
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex items-center gap-8 pt-8 border-t border-white/10"
          >
            <div>
              <div className="text-3xl font-bold">10,000+</div>
              <div className="text-sm text-white/50">Elite Developers</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <div className="text-3xl font-bold">99.8%</div>
              <div className="text-sm text-white/50">Success Rate</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div>
              <div className="text-3xl font-bold">Enterprise</div>
              <div className="text-sm text-white/50">Grade Security</div>
            </div>
          </motion.div>
        </div>

        {/* Right visual */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="relative aspect-square">
            {/* Main circle */}
            <div className="absolute inset-0 border border-white/20 rounded-full" />
            <div className="absolute inset-8 border border-white/10 rounded-full" />
            <div className="absolute inset-16 border border-white/5 rounded-full" />

            {/* Center element */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center justify-center">
                <Sparkles className="w-16 h-16" />
              </div>
            </div>

            {/* Orbiting elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/5 backdrop-blur-xl border border-white/20 rounded-xl flex items-center justify-center">
                <span className="text-xs font-mono">React</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 w-20 h-20 bg-white/5 backdrop-blur-xl border border-white/20 rounded-xl flex items-center justify-center">
                <span className="text-xs font-mono">Node</span>
              </div>
            </motion.div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute bottom-0 left-0 -translate-x-1/4 translate-y-1/4 w-20 h-20 bg-white/5 backdrop-blur-xl border border-white/20 rounded-xl flex items-center justify-center">
                <span className="text-xs font-mono">Python</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
