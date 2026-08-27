import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import GameBoard from '../components/GameBoard';
import ProgressSection from '../components/ProgressSection';
import RewardsSection from '../components/RewardsSection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F5FBFF]">
      <Header />
      <main>
        <Hero />
        <GameBoard />
        <ProgressSection />
        <RewardsSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
