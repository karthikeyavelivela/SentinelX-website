import React from 'react';
import { GridScan } from './GridScan';
import './DigitalGrid.css';

const DigitalGrid: React.FC = () => {
    return (
        <div className="digital-grid-container" style={{ position: 'fixed', width: '100vw', height: '100vh', zIndex: -1 }}>
            <GridScan
                sensitivity={0.55}
                lineThickness={1}
                linesColor="#d7cebaff"
                gridScale={0.1}
                scanColor="#bb1704ff"
                scanOpacity={0.4}
                enablePost
                bloomIntensity={0.6}
                chromaticAberration={0.002}
                noiseIntensity={0.01}
                style={{ width: '100%', height: '100%' }}
            />
            <div className="bg-overlay"></div>
        </div>
    );
};

export default DigitalGrid;
