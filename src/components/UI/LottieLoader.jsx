import React from 'react';
import Lottie from 'lottie-react';
import AuthAnimation from './../../assets/lottie/auth.json';
import CheckEmail from './../../assets/lottie/checkEmail.json';
import NoteFound from './../../assets/lottie/404.json';

const LottieLoader = ({ title }) => {
    let lottieFile = AuthAnimation;
    switch (title) {
        case 'checkEmail':
            lottieFile = CheckEmail;
            break;
        case '404':
            lottieFile = NoteFound;
            break;
    }
    return (
        <div style={{ width: '100%', height: '100%' }}>
            <Lottie
                animationData={lottieFile}
                loop
                style={{ width: '100%', height: '100%' }}
            />
        </div>
    );
};
export default LottieLoader;
