import React from 'react';
import Banner from './Banner';
import Services from './Services';
import { Helmet } from 'react-helmet-async';

const Home = () => {
    return (
        <div>
            <Helmet>
                <title>Subscription-Box | Home</title>
            </Helmet>
            <Banner></Banner>
            <Services></Services>
        </div>
    );
};

export default Home;