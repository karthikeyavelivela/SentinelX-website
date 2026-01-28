import React from 'react';
import './HUDOverlay.css';

const HUDOverlay: React.FC = () => {
    return (
        <div className="hud-overlay">
            {/* Vignette & Scanlines */}
            <div className="hud-vignette"></div>
            <div className="hud-scanlines"></div>

            {/* Corner Brackets */}
            <div className="hud-corner top-left">
                <span className="hud-text">SYS_READY // V.2.0.4</span>
            </div>
            <div className="hud-corner top-right">
                <span className="hud-text">ENC: AES-256-GCM</span>
            </div>
            <div className="hud-corner bottom-left">
                <span className="hud-text">COORDS: 34.0522 N, 118.2437 W</span>
            </div>
            <div className="hud-corner bottom-right">
                <div className="recording-dot"></div>
                <span className="hud-text">LIVE FEED</span>
            </div>

            {/* Decorative Side Bars */}
            <div className="hud-sidebar left"></div>
            <div className="hud-sidebar right"></div>
        </div>
    );
};

export default HUDOverlay;
