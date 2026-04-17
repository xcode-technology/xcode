import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

interface ContractProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContractProposalModal({ isOpen, onClose }: ContractProposalModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    projectName: "",
    projectDescription: "",
    budget: "",
    timeline: "",
    techStack: [] as string[],
    experienceLevel: "senior",
    teamSize: "1"
  });

  const techOptions = [
    "React", "Node.js", "Python", "TypeScript", "Go", "Java",
    "AWS", "Docker", "Kubernetes", "PostgreSQL", "MongoDB", "GraphQL"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Save to localStorage
    const proposals = JSON.parse(localStorage.getItem("xcode_proposals") || "[]");
    proposals.push({
      ...formData,
      id: Date.now(),
      status: "matching",
      submittedAt: new Date().toISOString()
    });
    localStorage.setItem("xcode_proposals", JSON.stringify(proposals));

    setStep(3);
  };

  const toggleTech = (tech: string) => {
    setFormData(prev => ({
      ...prev,
      techStack: prev.techStack.includes(tech)
        ? prev.techStack.filter(t => t !== tech)
        : [...prev.techStack, tech]
    }));
  };

  const handleClose = () => {
    setStep(1);
    setFormData({
      projectName: "",
      projectDescription: "",
      budget: "",
      timeline: "",
      techStack: [],
      experienceLevel: "senior",
      teamSize: "1"
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-black border border-white/20 w-full max-w-3xl max-h-[90vh] overflow-y-auto pointer-events-auto">
              {/* Header */}
              <div className="sticky top-0 bg-black border-b border-white/10 p-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Propose a Contract</h2>
                  <p className="text-white/50 text-sm mt-1">
                    {step === 1 && "Step 1: Project Details"}
                    {step === 2 && "Step 2: Requirements"}
                    {step === 3 && "AI Matching in Progress"}
                  </p>
                </div>
                <button
                  onClick={handleClose}
                  className="w-10 h-10 flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                {step === 1 && (
                  <motion.form
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onSubmit={(e) => {
                      e.preventDefault();
                      setStep(2);
                    }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block mb-2">Project Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.projectName}
                        onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="e.g., E-commerce Platform Redesign"
                      />
                    </div>

                    <div>
                      <label className="block mb-2">Project Description *</label>
                      <textarea
                        required
                        value={formData.projectDescription}
                        onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
                        rows={6}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors resize-none"
                        placeholder="Describe your project, goals, and what you're looking to achieve..."
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block mb-2">Budget Range *</label>
                        <select
                          required
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:outline-none focus:border-white/40 transition-colors"
                        >
                          <option value="">Select budget</option>
                          <option value="5k-10k">$5,000 - $10,000</option>
                          <option value="10k-25k">$10,000 - $25,000</option>
                          <option value="25k-50k">$25,000 - $50,000</option>
                          <option value="50k-100k">$50,000 - $100,000</option>
                          <option value="100k+">$100,000+</option>
                        </select>
                      </div>

                      <div>
                        <label className="block mb-2">Timeline *</label>
                        <select
                          required
                          value={formData.timeline}
                          onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                          className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:outline-none focus:border-white/40 transition-colors"
                        >
                          <option value="">Select timeline</option>
                          <option value="1-2weeks">1-2 weeks</option>
                          <option value="1month">1 month</option>
                          <option value="2-3months">2-3 months</option>
                          <option value="3-6months">3-6 months</option>
                          <option value="6months+">6+ months</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                      <button
                        type="button"
                        onClick={handleClose}
                        className="px-6 py-3 bg-white/5 border border-white/20 hover:bg-white/10 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-3 bg-white text-black hover:bg-white/90 transition-colors flex items-center gap-2"
                      >
                        Continue
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.form>
                )}

                {step === 2 && (
                  <motion.form
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block mb-3">Technology Stack *</label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {techOptions.map((tech) => (
                          <button
                            key={tech}
                            type="button"
                            onClick={() => toggleTech(tech)}
                            className={`px-4 py-2 border transition-all ${
                              formData.techStack.includes(tech)
                                ? "bg-white text-black border-white"
                                : "bg-white/5 text-white border-white/20 hover:border-white/40"
                            }`}
                          >
                            {tech}
                          </button>
                        ))}
                      </div>
                      {formData.techStack.length === 0 && (
                        <p className="text-white/40 text-sm mt-2">Select at least one technology</p>
                      )}
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block mb-2">Experience Level *</label>
                        <select
                          required
                          value={formData.experienceLevel}
                          onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                          className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:outline-none focus:border-white/40 transition-colors"
                        >
                          <option value="junior">Junior (1-3 years)</option>
                          <option value="mid">Mid-Level (3-5 years)</option>
                          <option value="senior">Senior (5-10 years)</option>
                          <option value="expert">Expert (10+ years)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block mb-2">Team Size Needed *</label>
                        <select
                          required
                          value={formData.teamSize}
                          onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                          className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:outline-none focus:border-white/40 transition-colors"
                        >
                          <option value="1">1 Developer</option>
                          <option value="2-3">2-3 Developers</option>
                          <option value="4-5">4-5 Developers</option>
                          <option value="6+">6+ Developers</option>
                        </select>
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-4">
                      <div className="flex items-start gap-3">
                        <Sparkles className="w-5 h-5 text-white/60 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-medium mb-1">AI-Powered Matching</h4>
                          <p className="text-sm text-white/60">
                            Our AI will analyze your requirements and match you with the top 3-5 most qualified developers within 24 hours.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-6 py-3 bg-white/5 border border-white/20 hover:bg-white/10 transition-colors"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={formData.techStack.length === 0}
                        className="px-6 py-3 bg-white text-black hover:bg-white/90 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Submit Proposal
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.form>
                )}

                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring" }}
                      className="w-20 h-20 mx-auto mb-6 bg-white/10 rounded-full flex items-center justify-center"
                    >
                      <CheckCircle2 className="w-10 h-10 text-white" />
                    </motion.div>

                    <h3 className="text-3xl font-bold mb-4">Proposal Submitted Successfully!</h3>
                    <p className="text-white/60 text-lg mb-8 max-w-md mx-auto">
                      Our AI is analyzing your requirements and matching you with the best developers.
                    </p>

                    <div className="bg-white/5 border border-white/10 p-6 max-w-md mx-auto mb-8 text-left">
                      <h4 className="font-medium mb-4">What happens next?</h4>
                      <div className="space-y-3 text-sm text-white/70">
                        <div className="flex gap-3">
                          <span className="text-white/40">1.</span>
                          <span>AI analyzes your project requirements (5 mins)</span>
                        </div>
                        <div className="flex gap-3">
                          <span className="text-white/40">2.</span>
                          <span>Top developers are matched to your needs (2-4 hours)</span>
                        </div>
                        <div className="flex gap-3">
                          <span className="text-white/40">3.</span>
                          <span>You receive 3-5 curated profiles via email (within 24 hours)</span>
                        </div>
                        <div className="flex gap-3">
                          <span className="text-white/40">4.</span>
                          <span>Review and interview your top matches</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleClose}
                      className="px-8 py-3 bg-white text-black hover:bg-white/90 transition-colors"
                    >
                      Close
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
