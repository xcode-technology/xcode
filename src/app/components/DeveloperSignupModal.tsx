import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, Upload, CheckCircle2 } from "lucide-react";

interface DeveloperSignupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DeveloperSignupModal({ isOpen, onClose }: DeveloperSignupModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    title: "",
    experienceLevel: "senior",
    yearsOfExperience: "",
    hourlyRate: "",
    skills: [] as string[],
    availability: "full-time",
    portfolio: "",
    github: "",
    linkedin: "",
    bio: ""
  });

  const skillOptions = [
    "React", "Node.js", "Python", "TypeScript", "Go", "Java", "C++",
    "AWS", "Docker", "Kubernetes", "PostgreSQL", "MongoDB", "GraphQL",
    "Machine Learning", "DevOps", "System Design", "Mobile Development"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Save to localStorage
    const developers = JSON.parse(localStorage.getItem("xcode_developers") || "[]");
    developers.push({
      ...formData,
      id: Date.now(),
      status: "pending-review",
      submittedAt: new Date().toISOString()
    });
    localStorage.setItem("xcode_developers", JSON.stringify(developers));

    setStep(4);
  };

  const toggleSkill = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleClose = () => {
    setStep(1);
    setFormData({
      fullName: "",
      email: "",
      title: "",
      experienceLevel: "senior",
      yearsOfExperience: "",
      hourlyRate: "",
      skills: [],
      availability: "full-time",
      portfolio: "",
      github: "",
      linkedin: "",
      bio: ""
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
                  <h2 className="text-2xl font-bold">Join as Developer</h2>
                  <p className="text-white/50 text-sm mt-1">
                    {step === 1 && "Step 1: Personal Information"}
                    {step === 2 && "Step 2: Skills & Experience"}
                    {step === 3 && "Step 3: Professional Links"}
                    {step === 4 && "Application Submitted"}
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
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block mb-2">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                          placeholder="John Doe"
                        />
                      </div>

                      <div>
                        <label className="block mb-2">Email Address *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block mb-2">Professional Title *</label>
                      <input
                        type="text"
                        required
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="e.g., Senior Full-Stack Engineer"
                      />
                    </div>

                    <div>
                      <label className="block mb-2">Professional Bio *</label>
                      <textarea
                        required
                        value={formData.bio}
                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                        rows={5}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors resize-none"
                        placeholder="Tell us about your experience, expertise, and what makes you unique..."
                      />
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
                        <label className="block mb-2">Years of Experience *</label>
                        <input
                          type="number"
                          required
                          min="0"
                          max="50"
                          value={formData.yearsOfExperience}
                          onChange={(e) => setFormData({ ...formData, yearsOfExperience: e.target.value })}
                          className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                          placeholder="e.g., 7"
                        />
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
                    onSubmit={(e) => {
                      e.preventDefault();
                      setStep(3);
                    }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block mb-3">Technical Skills * (Select at least 3)</label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {skillOptions.map((skill) => (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => toggleSkill(skill)}
                            className={`px-4 py-2 border transition-all text-sm ${
                              formData.skills.includes(skill)
                                ? "bg-white text-black border-white"
                                : "bg-white/5 text-white border-white/20 hover:border-white/40"
                            }`}
                          >
                            {skill}
                          </button>
                        ))}
                      </div>
                      <p className="text-white/40 text-sm mt-2">
                        {formData.skills.length} selected {formData.skills.length < 3 && "(minimum 3 required)"}
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block mb-2">Hourly Rate (USD) *</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50">$</span>
                          <input
                            type="number"
                            required
                            min="0"
                            value={formData.hourlyRate}
                            onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
                            className="w-full pl-8 pr-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                            placeholder="150"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block mb-2">Availability *</label>
                        <select
                          required
                          value={formData.availability}
                          onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                          className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:outline-none focus:border-white/40 transition-colors"
                        >
                          <option value="full-time">Full-time (40+ hrs/week)</option>
                          <option value="part-time">Part-time (20-39 hrs/week)</option>
                          <option value="contract">Contract basis</option>
                          <option value="not-available">Not currently available</option>
                        </select>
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
                        disabled={formData.skills.length < 3}
                        className="px-6 py-3 bg-white text-black hover:bg-white/90 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Continue
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.form>
                )}

                {step === 3 && (
                  <motion.form
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block mb-2">Portfolio Website</label>
                      <input
                        type="url"
                        value={formData.portfolio}
                        onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="https://yourportfolio.com"
                      />
                    </div>

                    <div>
                      <label className="block mb-2">GitHub Profile</label>
                      <input
                        type="url"
                        value={formData.github}
                        onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="https://github.com/username"
                      />
                    </div>

                    <div>
                      <label className="block mb-2">LinkedIn Profile *</label>
                      <input
                        type="url"
                        required
                        value={formData.linkedin}
                        onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="https://linkedin.com/in/username"
                      />
                    </div>

                    <div className="bg-white/5 border border-white/10 p-4">
                      <h4 className="font-medium mb-2">Resume Upload</h4>
                      <p className="text-sm text-white/60 mb-3">
                        Upload your resume (PDF, DOC, DOCX - Max 5MB)
                      </p>
                      <button
                        type="button"
                        className="px-4 py-2 bg-white/10 border border-white/20 hover:bg-white/20 transition-colors flex items-center gap-2 text-sm"
                      >
                        <Upload className="w-4 h-4" />
                        Choose File
                      </button>
                      <p className="text-xs text-white/40 mt-2">Note: File upload is simulated in this demo</p>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-4">
                      <div className="flex items-start gap-3">
                        <input type="checkbox" required className="mt-1" />
                        <p className="text-sm text-white/70">
                          I agree to Xcode Plus's Terms of Service and Privacy Policy. I understand that my profile will be reviewed and verified before being shown to clients.
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-between gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="px-6 py-3 bg-white/5 border border-white/20 hover:bg-white/10 transition-colors"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-3 bg-white text-black hover:bg-white/90 transition-colors flex items-center gap-2"
                      >
                        Submit Application
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.form>
                )}

                {step === 4 && (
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

                    <h3 className="text-3xl font-bold mb-4">Application Submitted!</h3>
                    <p className="text-white/60 text-lg mb-8 max-w-md mx-auto">
                      Thank you for applying. Our team will review your profile and get back to you within 48 hours.
                    </p>

                    <div className="bg-white/5 border border-white/10 p-6 max-w-md mx-auto mb-8 text-left">
                      <h4 className="font-medium mb-4">What's next?</h4>
                      <div className="space-y-3 text-sm text-white/70">
                        <div className="flex gap-3">
                          <span className="text-white/40">1.</span>
                          <span>Profile review by our verification team (24-48 hours)</span>
                        </div>
                        <div className="flex gap-3">
                          <span className="text-white/40">2.</span>
                          <span>Optional video interview for senior positions</span>
                        </div>
                        <div className="flex gap-3">
                          <span className="text-white/40">3.</span>
                          <span>Profile goes live and visible to clients</span>
                        </div>
                        <div className="flex gap-3">
                          <span className="text-white/40">4.</span>
                          <span>Start receiving AI-matched contract proposals</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-white/50 mb-6">
                      Check your email at <span className="text-white">{formData.email}</span> for updates
                    </p>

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
