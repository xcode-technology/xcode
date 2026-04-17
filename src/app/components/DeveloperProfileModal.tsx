import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, MapPin, Clock, Star, Verified, ExternalLink, Github, Linkedin, Globe, Mail, ArrowRight, CheckCircle2, Briefcase } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Developer {
  name: string;
  title: string;
  experience: string;
  rate: string;
  skills: string[];
  location: string;
  availability: string;
  imageUrl: string;
  verified: boolean;
  bio?: string;
  portfolio?: string;
  github?: string;
  linkedin?: string;
  completedProjects?: number;
  rating?: number;
  reviews?: number;
  languages?: string[];
  timezone?: string;
  responseTime?: string;
}

interface DeveloperProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  developer: Developer | null;
}

export function DeveloperProfileModal({ isOpen, onClose, developer }: DeveloperProfileModalProps) {
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactFormData, setContactFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    projectBudget: ""
  });
  const [messageSent, setMessageSent] = useState(false);

  if (!developer) return null;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    // Save message to localStorage
    const messages = JSON.parse(localStorage.getItem("xcode_messages") || "[]");
    messages.push({
      id: Date.now(),
      to: developer.name,
      from: contactFormData.email,
      subject: contactFormData.subject,
      message: contactFormData.message,
      budget: contactFormData.projectBudget,
      sentAt: new Date().toISOString(),
      status: "sent"
    });
    localStorage.setItem("xcode_messages", JSON.stringify(messages));

    setMessageSent(true);
  };

  const handleCloseModal = () => {
    setShowContactForm(false);
    setMessageSent(false);
    setContactFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
      projectBudget: ""
    });
    onClose();
  };

  const projectsCompleted = developer.completedProjects || Math.floor(Math.random() * 50) + 20;
  const rating = developer.rating || (4.5 + Math.random() * 0.5);
  const reviews = developer.reviews || Math.floor(Math.random() * 40) + 10;
  const languages = developer.languages || ["English", "Spanish"];
  const timezone = developer.timezone || "PST (GMT-8)";
  const responseTime = developer.responseTime || "Within 2 hours";

  const bio = developer.bio || `Experienced ${developer.title.toLowerCase()} with ${developer.experience} of experience building scalable web applications. Passionate about clean code, best practices, and delivering exceptional results. I specialize in ${developer.skills.slice(0, 3).join(", ")} and have helped numerous clients bring their visions to life.`;

  const recentProjects = [
    { name: "E-commerce Platform", tech: developer.skills.slice(0, 2), duration: "3 months", type: "Full-stack Development" },
    { name: "Analytics Dashboard", tech: developer.skills.slice(1, 3), duration: "2 months", type: "Frontend Development" },
    { name: "API Integration", tech: developer.skills.slice(2, 4), duration: "1 month", type: "Backend Development" }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-black border border-white/20 w-full max-w-5xl max-h-[90vh] overflow-y-auto pointer-events-auto">
              {/* Header */}
              <div className="sticky top-0 bg-black/95 backdrop-blur-xl border-b border-white/10 p-6 flex items-center justify-between z-10">
                <h2 className="text-2xl font-bold">Developer Profile</h2>
                <button
                  onClick={handleCloseModal}
                  className="w-10 h-10 flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              {!showContactForm && !messageSent && (
                <div className="p-6">
                  {/* Profile Header */}
                  <div className="flex flex-col md:flex-row gap-8 mb-8 pb-8 border-b border-white/10">
                    <div className="relative flex-shrink-0">
                      <ImageWithFallback
                        src={developer.imageUrl}
                        alt={developer.name}
                        className="w-32 h-32 rounded-full object-cover"
                      />
                      {developer.verified && (
                        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-full flex items-center justify-center">
                          <Verified className="w-6 h-6 text-black" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <h3 className="text-3xl font-bold mb-1">{developer.name}</h3>
                          <p className="text-xl text-white/70 mb-3">{developer.title}</p>
                        </div>
                        <div className={`px-3 py-1.5 border text-sm ${
                          developer.availability === "Available"
                            ? "bg-white/10 border-white/20 text-white"
                            : "bg-white/5 border-white/10 text-white/50"
                        }`}>
                          {developer.availability}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center gap-2 text-white/60">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{developer.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-white/60">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">{developer.experience} experience</span>
                        </div>
                        <div className="flex items-center gap-2 text-white/60">
                          <Star className="w-4 h-4 fill-white" />
                          <span className="text-sm">{rating.toFixed(1)} ({reviews} reviews)</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-6 text-sm text-white/50 mb-4">
                        <div>
                          <span className="text-white/40">Timezone:</span> {timezone}
                        </div>
                        <div>
                          <span className="text-white/40">Response:</span> {responseTime}
                        </div>
                        <div>
                          <span className="text-white/40">Languages:</span> {languages.join(", ")}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-2xl font-bold mb-4">
                        {developer.rate}
                      </div>

                      <button
                        onClick={() => setShowContactForm(true)}
                        className="px-8 py-3 bg-white text-black hover:bg-white/90 transition-all flex items-center gap-2"
                      >
                        <Mail className="w-4 h-4" />
                        Contact Developer
                      </button>
                    </div>
                  </div>

                  {/* About */}
                  <div className="mb-8">
                    <h4 className="text-xl font-bold mb-4">About</h4>
                    <p className="text-white/70 leading-relaxed">{bio}</p>
                  </div>

                  {/* Skills */}
                  <div className="mb-8">
                    <h4 className="text-xl font-bold mb-4">Technical Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {developer.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-4 py-2 bg-white/5 border border-white/20 text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="mb-8 grid md:grid-cols-4 gap-6 p-6 bg-white/[0.02] border border-white/10">
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-1">{projectsCompleted}</div>
                      <div className="text-sm text-white/50">Projects Completed</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-1">{rating.toFixed(1)}</div>
                      <div className="text-sm text-white/50">Average Rating</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-1">98%</div>
                      <div className="text-sm text-white/50">Job Success</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold mb-1">100%</div>
                      <div className="text-sm text-white/50">On Time</div>
                    </div>
                  </div>

                  {/* Recent Projects */}
                  <div className="mb-8">
                    <h4 className="text-xl font-bold mb-4">Recent Projects</h4>
                    <div className="space-y-4">
                      {recentProjects.map((project, index) => (
                        <div key={index} className="border border-white/10 p-5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-start gap-3">
                              <Briefcase className="w-5 h-5 text-white/40 mt-0.5" />
                              <div>
                                <h5 className="font-bold mb-1">{project.name}</h5>
                                <p className="text-sm text-white/50">{project.type}</p>
                              </div>
                            </div>
                            <span className="text-sm text-white/40">{project.duration}</span>
                          </div>
                          <div className="flex gap-2 mt-3">
                            {project.tech.map((tech) => (
                              <span key={tech} className="px-2 py-1 bg-white/5 border border-white/10 text-xs">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div>
                    <h4 className="text-xl font-bold mb-4">Professional Links</h4>
                    <div className="flex flex-wrap gap-3">
                      {developer.portfolio && (
                        <a
                          href={developer.portfolio}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 bg-white/5 border border-white/20 hover:bg-white/10 transition-all flex items-center gap-2"
                        >
                          <Globe className="w-4 h-4" />
                          Portfolio
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {developer.github && (
                        <a
                          href={developer.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 bg-white/5 border border-white/20 hover:bg-white/10 transition-all flex items-center gap-2"
                        >
                          <Github className="w-4 h-4" />
                          GitHub
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      {developer.linkedin && (
                        <a
                          href={developer.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 bg-white/5 border border-white/20 hover:bg-white/10 transition-all flex items-center gap-2"
                        >
                          <Linkedin className="w-4 h-4" />
                          LinkedIn
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Contact Form */}
              {showContactForm && !messageSent && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-6"
                >
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold mb-2">Contact {developer.name}</h3>
                    <p className="text-white/60">Send a message to discuss your project requirements</p>
                  </div>

                  <form onSubmit={handleSendMessage} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block mb-2">Your Name *</label>
                        <input
                          type="text"
                          required
                          value={contactFormData.name}
                          onChange={(e) => setContactFormData({ ...contactFormData, name: e.target.value })}
                          className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                          placeholder="John Doe"
                        />
                      </div>

                      <div>
                        <label className="block mb-2">Your Email *</label>
                        <input
                          type="email"
                          required
                          value={contactFormData.email}
                          onChange={(e) => setContactFormData({ ...contactFormData, email: e.target.value })}
                          className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block mb-2">Subject *</label>
                      <input
                        type="text"
                        required
                        value={contactFormData.subject}
                        onChange={(e) => setContactFormData({ ...contactFormData, subject: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors"
                        placeholder="Project Inquiry: E-commerce Platform"
                      />
                    </div>

                    <div>
                      <label className="block mb-2">Project Budget</label>
                      <select
                        value={contactFormData.projectBudget}
                        onChange={(e) => setContactFormData({ ...contactFormData, projectBudget: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white focus:outline-none focus:border-white/40 transition-colors"
                      >
                        <option value="">Select budget range</option>
                        <option value="5k-10k">$5,000 - $10,000</option>
                        <option value="10k-25k">$10,000 - $25,000</option>
                        <option value="25k-50k">$25,000 - $50,000</option>
                        <option value="50k-100k">$50,000 - $100,000</option>
                        <option value="100k+">$100,000+</option>
                      </select>
                    </div>

                    <div>
                      <label className="block mb-2">Message *</label>
                      <textarea
                        required
                        value={contactFormData.message}
                        onChange={(e) => setContactFormData({ ...contactFormData, message: e.target.value })}
                        rows={6}
                        className="w-full px-4 py-3 bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:border-white/40 transition-colors resize-none"
                        placeholder="Hi, I'm interested in working with you on a project. I'd love to discuss..."
                      />
                    </div>

                    <div className="bg-white/5 border border-white/10 p-4">
                      <p className="text-sm text-white/60">
                        <strong className="text-white">Important:</strong> Your message will be sent directly to {developer.name}. They typically respond within {responseTime.toLowerCase()}.
                      </p>
                    </div>

                    <div className="flex justify-between gap-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setShowContactForm(false)}
                        className="px-6 py-3 bg-white/5 border border-white/20 hover:bg-white/10 transition-colors"
                      >
                        Back to Profile
                      </button>
                      <button
                        type="submit"
                        className="px-8 py-3 bg-white text-black hover:bg-white/90 transition-colors flex items-center gap-2"
                      >
                        Send Message
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* Success Message */}
              {messageSent && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 py-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="w-20 h-20 mx-auto mb-6 bg-white/10 rounded-full flex items-center justify-center"
                  >
                    <CheckCircle2 className="w-10 h-10 text-white" />
                  </motion.div>

                  <h3 className="text-3xl font-bold mb-4">Message Sent!</h3>
                  <p className="text-white/60 text-lg mb-8 max-w-md mx-auto">
                    Your message has been sent to {developer.name}. They will review it and respond to you at {contactFormData.email}.
                  </p>

                  <div className="bg-white/5 border border-white/10 p-6 max-w-md mx-auto mb-8 text-left">
                    <h4 className="font-medium mb-3">What happens next?</h4>
                    <div className="space-y-2 text-sm text-white/70">
                      <div className="flex gap-3">
                        <span className="text-white/40">1.</span>
                        <span>{developer.name} receives your message notification</span>
                      </div>
                      <div className="flex gap-3">
                        <span className="text-white/40">2.</span>
                        <span>They review your project details and budget</span>
                      </div>
                      <div className="flex gap-3">
                        <span className="text-white/40">3.</span>
                        <span>You'll receive a response at your email ({responseTime.toLowerCase()})</span>
                      </div>
                      <div className="flex gap-3">
                        <span className="text-white/40">4.</span>
                        <span>Discuss project scope and next steps</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleCloseModal}
                    className="px-8 py-3 bg-white text-black hover:bg-white/90 transition-colors"
                  >
                    Close
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
