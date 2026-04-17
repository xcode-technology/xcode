import { useState } from "react";
import { motion } from "motion/react";
import { Star, MapPin, Award } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { DeveloperProfileModal } from "./DeveloperProfileModal";

const freelancers = [
  {
    name: "Sarah Chen",
    role: "Senior Full-Stack Engineer",
    location: "San Francisco, USA",
    rating: 5.0,
    reviews: 127,
    hourlyRate: "$180",
    skills: ["React", "Node.js", "TypeScript", "AWS"],
    image: "https://images.unsplash.com/photo-1752859951149-7d3fc700a7ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=400",
    specialization: "Enterprise Applications",
    yearsExp: 12
  },
  {
    name: "Michael Rodriguez",
    role: "Senior Backend Developer",
    location: "Berlin, Germany",
    rating: 5.0,
    reviews: 94,
    hourlyRate: "$165",
    skills: ["Python", "Django", "PostgreSQL", "Docker"],
    image: "https://images.unsplash.com/photo-1752738372136-2602aaafdcb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=400",
    specialization: "Scalable Systems",
    yearsExp: 10
  },
  {
    name: "Elena Volkov",
    role: "Senior Frontend Architect",
    location: "London, UK",
    rating: 5.0,
    reviews: 156,
    hourlyRate: "$175",
    skills: ["React", "Vue", "Next.js", "Tailwind"],
    image: "https://images.unsplash.com/photo-1752952952773-80378cefc23d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=400",
    specialization: "UI/UX Systems",
    yearsExp: 9
  },
  {
    name: "David Park",
    role: "Senior DevOps Engineer",
    location: "Seoul, South Korea",
    rating: 5.0,
    reviews: 88,
    hourlyRate: "$170",
    skills: ["Kubernetes", "AWS", "Terraform", "CI/CD"],
    image: "https://images.unsplash.com/photo-1691239262060-601865609faf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=400",
    specialization: "Cloud Infrastructure",
    yearsExp: 11
  },
  {
    name: "Aisha Osman",
    role: "Junior Full-Stack Developer",
    location: "Toronto, Canada",
    rating: 4.9,
    reviews: 42,
    hourlyRate: "$85",
    skills: ["JavaScript", "React", "Node.js", "MongoDB"],
    image: "https://images.unsplash.com/photo-1691239261796-b3f4c678bf7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=400",
    specialization: "Web Applications",
    yearsExp: 3
  },
  {
    name: "Thomas Weber",
    role: "Junior Backend Developer",
    location: "Munich, Germany",
    rating: 4.8,
    reviews: 31,
    hourlyRate: "$75",
    skills: ["Java", "Spring Boot", "MySQL", "Git"],
    image: "https://images.unsplash.com/photo-1753450298481-362990f811ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400&h=400",
    specialization: "API Development",
    yearsExp: 2
  }
];

export function FeaturedFreelancers() {
  const [selectedDeveloper, setSelectedDeveloper] = useState<any>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const openProfile = (freelancer: any) => {
    const developer = {
      name: freelancer.name,
      title: freelancer.role,
      experience: `${freelancer.yearsExp} years`,
      rate: `${freelancer.hourlyRate}/hr`,
      skills: freelancer.skills,
      location: freelancer.location,
      availability: "Available",
      imageUrl: freelancer.image,
      verified: true,
      rating: freelancer.rating,
      reviews: freelancer.reviews,
      portfolio: "https://example.com/portfolio",
      github: "https://github.com/developer",
      linkedin: "https://linkedin.com/in/developer"
    };
    setSelectedDeveloper(developer);
    setIsProfileModalOpen(true);
  };

  return (
    <>
      <section id="talent" className="relative py-32 border-t border-white/10 bg-white/[0.02]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mb-20"
          >
            <div className="text-sm uppercase tracking-wider text-white/40 mb-4">Elite Talent Pool</div>
            <h2 className="text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Meet Our
              <br />
              <span className="text-white/40">Top Developers</span>
            </h2>
            <p className="text-xl text-white/60">
              Pre-vetted, enterprise-ready developers across all seniority levels. Every profile is verified and performance-tracked.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {freelancers.map((freelancer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                whileHover={{ y: -8 }}
                className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all cursor-pointer"
              >
                <div className="aspect-square overflow-hidden bg-white/5">
                  <ImageWithFallback
                    src={freelancer.image}
                    alt={freelancer.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{freelancer.name}</h3>
                  <p className="text-sm text-white/60 mb-3">{freelancer.role}</p>

                  <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-white" />
                      <span className="font-bold">{freelancer.rating}</span>
                      <span className="text-sm text-white/40">({freelancer.reviews})</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-white/60">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{freelancer.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <Award className="w-4 h-4 text-white/40" />
                    <span className="text-sm text-white/60">{freelancer.specialization}</span>
                    <span className="text-sm text-white/40">• {freelancer.yearsExp}y exp</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {freelancer.skills.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div>
                      <div className="text-2xl font-bold">{freelancer.hourlyRate}</div>
                      <div className="text-xs text-white/40">per hour</div>
                    </div>
                    <button
                      onClick={() => openProfile(freelancer)}
                      className="px-4 py-2 bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mt-12"
          >
            <button className="px-8 py-4 bg-white/5 border border-white/20 text-white font-medium hover:bg-white/10 transition-all">
              Browse All Developers
            </button>
          </motion.div>
        </div>
      </section>

      <DeveloperProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        developer={selectedDeveloper}
      />
    </>
  );
}
