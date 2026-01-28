import React, { useState, useEffect } from 'react';
import './LoadingScreen.css';

interface LoadingScreenProps {
    onComplete: () => void;
}

const TARGET_TEXT = 'SENTINELX';
const SCRAMBLE_CHARS = 'X9A#2N@S1EL7X0123456789!@#$%^&*';

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
    const [text, setText] = useState('X9A#2N@S1'); // Same length as SENTINELX
    const [isSlideUp, setIsSlideUp] = useState(false);

    useEffect(() => {
        let iteration = 0;
        const interval = setInterval(() => {
            setText((prev) =>
                prev
                    .split('')
                    .map((_, index) => {
                        if (index < iteration) {
                            return TARGET_TEXT[index];
                        }
                        return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
                    })
                    .join('')
            );

            if (iteration >= TARGET_TEXT.length) {
                clearInterval(interval);
                // Start slide animation after text stabilizes
                setTimeout(() => {
                    setIsSlideUp(true);
                    // Notify parent after animation completes
                    setTimeout(onComplete, 1500); // Wait for transition
                }, 1200);
            }

            iteration += 1 / 3;
        }, 50);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <div className={`loading-screen ${isSlideUp ? 'slide-up' : ''}`}>
            <div className="loading-content">
                <h1 className="loading-text">{text}</h1>
            </div>
        </div>
    );
};

export default LoadingScreen;
