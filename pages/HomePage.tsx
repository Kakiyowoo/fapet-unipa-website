import React from 'react';
import Hero from '../components/Hero';
import NewsSection from '../components/NewsSection';
import ProgramSection from '../components/ProgramSection';
import ResearchSection from '../components/ResearchSection';
import QuickAccess from '../components/QuickAccess';

const HomePage: React.FC = () => {
    return (
        <>
            <Hero />
            <NewsSection />
            <ProgramSection />
            <ResearchSection />
            <QuickAccess />
        </>
    );
};

export default HomePage;
