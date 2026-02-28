import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import MainBlock from './MainBlock';
import Name from './Name';
import AboutMe from './AboutMe';
import SocialNetworks from './SocialNetworks';
import Works from './Works';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <MainBlock>
            <Name />
            <AboutMe />
            <SocialNetworks />
            <Works />
        </MainBlock>
    </React.StrictMode>
);