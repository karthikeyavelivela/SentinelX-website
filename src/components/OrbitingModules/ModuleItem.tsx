import React from 'react';
import { useNavigate } from 'react-router-dom';
import { type LucideIcon } from 'lucide-react';
import './ModuleItem.css';

interface ModuleItemProps {
    title: string;
    Icon: LucideIcon;
    description?: string;
    delay?: number;
    highlightColor?: string;
    angle: number; // For positioning lines
    moduleId?: string; // For navigation
}

const ModuleItem: React.FC<ModuleItemProps> = ({ title, Icon, description, highlightColor = 'var(--neon-purple)', moduleId }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        if (moduleId) {
            navigate(`/module/${moduleId}`);
        }
    };

    return (
        <div 
            className="module-card" 
            style={{ '--highlight-color': highlightColor } as React.CSSProperties}
            onClick={handleClick}
        >
            <div className="module-icon">
                <Icon size={24} color={highlightColor} />
            </div>
            <div className="module-content">
                <h3>{title}</h3>
                {description && <div className="module-desc">{description}</div>}
            </div>
            <div className="card-corner corner-tl"></div>
            <div className="card-corner corner-br"></div>
            <div className="scan-line"></div>
        </div>
    );
};

export default ModuleItem;
