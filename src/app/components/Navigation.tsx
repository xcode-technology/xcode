import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface NavigationProps {
  onOpenContractModal: () => void;
  onOpenDeveloperModal: () => void;
}

export function Navigation({ onOpenContractModal, onOpenDeveloperModal }: NavigationProps) {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white flex items-center justify-center">
            <span className="font-bold text-black text-xl">X</span>
          </div>
          <span className="text-2xl font-bold tracking-tight">Xcode Plus</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#how" className="text-sm text-white/60 hover:text-white transition-colors">How It Works</a>
          <a href="#talent" className="text-sm text-white/60 hover:text-white transition-colors">Find Talent</a>
          <a href="#enterprise" className="text-sm text-white/60 hover:text-white transition-colors">Enterprise</a>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenDeveloperModal}
            className="px-4 py-2 text-sm text-white/70 hover:text-white transition-colors hidden sm:block"
          >
            Join as Developer
          </button>
          <button
            onClick={onOpenContractModal}
            className="px-6 py-2.5 bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors flex items-center gap-2"
          >
            Hire Talent
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
