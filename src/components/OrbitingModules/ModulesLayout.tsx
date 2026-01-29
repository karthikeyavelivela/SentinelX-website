import React from 'react';
import { Shield, Globe, Lock, Code, Settings, AlertTriangle, FileText } from 'lucide-react';
import ModuleItem from './ModuleItem';
import './ModulesLayout.css';

const MODULES = [
    { id: "application-security-tool", title: "Application Security Tool", Icon: Globe, color: "#32d9ff", desc: "Architecture & Design" },
    { id: "sub-domain-mapping", title: "Sub domain Mapping", Icon: Code, color: "#b026ff", desc: "Endpoint & API Analysis" },
    { id: "endpoint-analysis", title: "Endpoint Analysis", Icon: Lock, color: "#ff00ff", desc: "Auth Flow Inspection" },
    { id: "api-analysis", title: "API Analysis", Icon: AlertTriangle, color: "#dc143c", desc: "Injection Detection" },
    { id: "automated-vulnerability-scanning", title: "Automated Vulnerability Scanning", Icon: Settings, color: "#32d9ff", desc: "Security Headers & Protocols" },
    { id: "risk-engine", title: "Risk Engine", Icon: Shield, color: "#dc143c", desc: "Business Impact Scoring" },
    { id: "reporting", title: "Reporting", Icon: FileText, color: "#b026ff", desc: "Executive Summaries" },
];

const ModulesLayout: React.FC = () => {
    const radius = 260; // Distance from center

    return (
        <div className="modules-orbit-container">
            {MODULES.map((mod, index) => {
                const angleDeg = (360 / MODULES.length) * index - 90; // Start from top

                // Calculate position relative to center (0,0 is center of container)
                // We will do this via CSS transforms for easier responsiveness, passing index

                return (
                    <div
                        key={index}
                        className="orbit-item-wrapper"
                        style={{
                            '--angle': `${angleDeg}deg`,
                            '--radius': `${radius}px`,
                            '--index': index
                        } as React.CSSProperties}
                    >
                        {/* Connection Line */}
                        <div className="connection-line-container" style={{ transform: `rotate(${-angleDeg}deg)` }}>
                            <div className="connection-line"></div>
                        </div>

                        <ModuleItem
                            title={mod.title}
                            Icon={mod.Icon}
                            highlightColor={mod.color}
                            description={mod.desc}
                            angle={angleDeg}
                            moduleId={mod.id}
                        />
                    </div>
                );
            })}
        </div >
    );
};

export default ModulesLayout;
