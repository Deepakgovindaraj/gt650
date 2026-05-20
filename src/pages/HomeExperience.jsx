import React, { useState } from 'react';
import LandingPage from '../components/LandingPage';
import ExplorePage from '../components/ExplorePage';
import Loader from '../components/Loader';

/** Original home flow — landing → loader → explore (unchanged behaviour) */
export default function HomeExperience() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleExploreClick = () => {
    setIsTransitioning(true);
    setTimeout(() => setCurrentPage('explore'), 200);
  };

  return (
    <div className="w-full min-h-screen bg-black text-white font-sans overflow-x-hidden">
      {isTransitioning && <Loader onComplete={() => setIsTransitioning(false)} />}
      {currentPage === 'landing' && <LandingPage onExploreClick={handleExploreClick} />}
      {currentPage === 'explore' && <ExplorePage />}
    </div>
  );
}
