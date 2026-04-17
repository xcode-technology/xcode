import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navigation } from "../app/components/Navigation";
import { Hero } from "../app/components/Hero";
import { HowItWorks } from "../app/components/HowItWorks";
import { FeaturedFreelancers } from "../app/components/FeaturedFreelancers";
import { TrustSection } from "../app/components/TrustSection";
import { FinalCTA } from "../app/components/FinalCTA";
import { ContractProposalModal } from "../app/components/ContractProposalModal";
import { DeveloperSignupModal } from "../app/components/DeveloperSignupModal";

export function HomePage() {
  const [isContractModalOpen, setIsContractModalOpen] = useState(false);
  const [isDeveloperModalOpen, setIsDeveloperModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleOpenContractModal = () => {
    // Redirect to signup instead
    navigate('/signup');
  };

  const handleOpenDeveloperModal = () => {
    // Redirect to signup instead
    navigate('/signup');
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation
        onOpenContractModal={handleOpenContractModal}
        onOpenDeveloperModal={handleOpenDeveloperModal}
      />
      <Hero
        onOpenContractModal={handleOpenContractModal}
        onOpenDeveloperModal={handleOpenDeveloperModal}
      />
      <HowItWorks />
      <FeaturedFreelancers />
      <TrustSection />
      <FinalCTA onOpenContractModal={handleOpenContractModal} />

      {/* Keep modals for now for backwards compatibility */}
      <ContractProposalModal
        isOpen={isContractModalOpen}
        onClose={() => setIsContractModalOpen(false)}
      />
      <DeveloperSignupModal
        isOpen={isDeveloperModalOpen}
        onClose={() => setIsDeveloperModalOpen(false)}
      />
    </div>
  );
}
