import React from 'react';
import Banner from '../../Component/Banner/Banner';
import FeaturesSection from '../../Component/FeaturesSection/FeaturesSection';
import Latest from '../Assignments/Latest';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <FeaturesSection></FeaturesSection>
            <Latest></Latest>
        </div>
    );
};

export default Home;