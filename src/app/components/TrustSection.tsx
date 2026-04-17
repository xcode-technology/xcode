import { motion } from "motion/react";
import { Shield, Lock, Clock, Award, FileCheck, Headphones } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Enterprise-Grade Security",
    description: "SOC 2 Type II certified with end-to-end encryption and compliance with GDPR, CCPA, and industry standards."
  },
  {
    icon: Lock,
    title: "Secure Payments",
    description: "Escrow-protected payments with milestone-based releases. Your funds are safe until work is delivered."
  },
  {
    icon: Clock,
    title: "Time Tracking & Monitoring",
    description: "Real-time work logging, automated timesheets, and transparent progress tracking for every project."
  },
  {
    icon: Award,
    title: "Quality Assurance",
    description: "Every developer is pre-vetted with technical assessments, background checks, and verified portfolios."
  },
  {
    icon: FileCheck,
    title: "Legal Protection",
    description: "Standardized contracts, IP protection, NDA support, and dispute resolution services included."
  },
  {
    icon: Headphones,
    title: "24/7 Enterprise Support",
    description: "Dedicated account managers and round-the-clock support for enterprise clients and critical projects."
  }
];

export function TrustSection() {
  return (
    <section id="security" className="relative py-32 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-20"
        >
          <div className="text-sm uppercase tracking-wider text-white/40 mb-4">Trust & Security</div>
          <h2 className="text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Enterprise-Level
            <br />
            <span className="text-white/40">Trust & Protection</span>
          </h2>
          <p className="text-xl text-white/60">
            Built for companies that demand the highest standards. Your projects, data, and investments are protected at every step.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="group"
              >
                <div className="mb-6">
                  <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center group-hover:bg-white/10 transition-colors">
                    <Icon className="w-7 h-7" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 p-12 bg-white/5 border border-white/10 rounded-2xl"
        >
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">$50M+</div>
              <div className="text-sm text-white/50">Processed Securely</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-sm text-white/50">Enterprise Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-sm text-white/50">Platform Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">&lt;2hr</div>
              <div className="text-sm text-white/50">Support Response</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
