import React from 'react';
import './HeroCore.css';

const HeroCore: React.FC = () => {
    return (
        <div className="hero-core-container">
            {/* Complex Central Core SVG */}
            <div className="core-reactor">
                <svg viewBox="0 0 400 400" className="reactor-svg">
                    <defs>
                        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Outer Ring - Static Tech Marks */}
                    <circle cx="200" cy="200" r="190" stroke="var(--glass-border)" strokeWidth="1" fill="none" opacity="0.3" strokeDasharray="4 4" />

                    {/* Rotating Ring 1 - Dashed */}
                    <g className="ring-animate-1">
                        <circle cx="200" cy="200" r="170" stroke="var(--neon-purple)" strokeWidth="2" fill="none" strokeDasharray="20 40" filter="url(#glow)" />
                    </g>

                    {/* Rotating Ring 2 - Reverse */}
                    <g className="ring-animate-2">
                        <circle cx="200" cy="200" r="150" stroke="var(--crimson-red)" strokeWidth="1" fill="none" strokeDasharray="10 20 50 20" />
                        <path d="M 200 50 L 200 60" stroke="var(--crimson-red)" strokeWidth="4" />
                        <path d="M 200 350 L 200 340" stroke="var(--crimson-red)" strokeWidth="4" />
                        <path d="M 50 200 L 60 200" stroke="var(--crimson-red)" strokeWidth="4" />
                        <path d="M 350 200 L 340 200" stroke="var(--crimson-red)" strokeWidth="4" />
                    </g>

                    {/* Inner Hex Core */}
                    <g className="core-pulse">
                        <path d="M 200 120 L 270 160 L 270 240 L 200 280 L 130 240 L 130 160 Z" stroke="var(--neon-blue)" strokeWidth="2" fill="rgba(0, 243, 255, 0.1)" filter="url(#glow)" />
                    </g>
                </svg>

                {/* Text Positioned Centrally */}
                <div className="core-text-overlay">
                    <h1>SENTINEL<span style={{ color: 'var(--crimson-red)' }}>X</span></h1>
                    <div className="status-line">
                        <div className="status-dot"></div>
                        <span>SYSTEM_ONLINE</span>
                    </div>
                    <div className="data-stream">
                        <span>TX: 4096 TB/s</span>
                        <span>SECURE</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroCore;
