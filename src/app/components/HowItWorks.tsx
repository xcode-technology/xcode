import { motion } from "motion/react";
import { FileText, Sparkles, Users, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: FileText,
    number: "01",
    title: "Propose Your Contract",
    description: "Submit your project requirements through Xcode. Our system analyzes your needs, timeline, and technical specifications."
  },
  {
    icon: Sparkles,
    number: "02",
    title: "AI Analyzes & Matches",
    description: "Our proprietary AI evaluates thousands of developer profiles, matching skills, availability, and past performance to your exact needs."
  },
  {
    icon: Users,
    number: "03",
    title: "Receive Curated Matches",
    description: "Get a shortlist of 3-5 pre-vetted developers, each with detailed profiles, portfolios, and relevance scores."
  },
  {
    icon: CheckCircle,
    number: "04",
    title: "Start Building",
    description: "Choose your developer and begin work immediately. All contracts include milestone tracking, secure payments, and quality assurance."
  }
];

export function HowItWorks() {
  return (
    <section id="how" className="relative py-32 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-20"
        >
          <div className="text-sm uppercase tracking-wider text-white/40 mb-4">How It Works</div>
          <h2 className="text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            AI-Powered Matching,
            <br />
            <span className="text-white/40">Human Excellence</span>
          </h2>
          <p className="text-xl text-white/60">
            Xcode Plus eliminates guesswork. Our intelligent system connects you with senior and junior developers who match your exact requirements.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center group-hover:bg-white/10 transition-colors">
                      <Icon className="w-8 h-8" />
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-mono text-white/40 mb-2">{step.number}</div>
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-white/60 leading-relaxed">{step.description}</p>
                  </div>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-20 -right-6 w-12 h-px bg-gradient-to-r from-white/20 to-transparent" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
