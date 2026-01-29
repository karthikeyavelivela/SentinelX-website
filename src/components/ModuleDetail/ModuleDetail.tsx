import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DigitalGrid from '../Background/DigitalGrid';
import HUDOverlay from '../UI/HUDOverlay';
import './ModuleDetail.css';

// Module data - should match ModulesLayout
const MODULES_DATA: Record<string, { title: string; description: string; color: string; details: string }> = {
  'application-security-tool': {
    title: 'Application Security Tool',
    description: 'Architecture & Design',
    color: '#32d9ff',
    details: 'Comprehensive security analysis tool for modern web applications. Analyzes architecture patterns, design vulnerabilities, and provides actionable security recommendations.'
  },
  'sub-domain-mapping': {
    title: 'Sub domain Mapping',
    description: 'Endpoint & API Analysis',
    color: '#b026ff',
    details: 'Advanced subdomain discovery and mapping system. Identifies all associated subdomains and analyzes their endpoints and API structures for potential security gaps.'
  },
  'endpoint-analysis': {
    title: 'Endpoint Analysis',
    description: 'Auth Flow Inspection',
    color: '#ff00ff',
    details: 'Deep inspection of authentication flows and endpoint security. Detects weak authentication mechanisms, session management issues, and authorization bypasses.'
  },
  'api-analysis': {
    title: 'API Analysis',
    description: 'Injection Detection',
    color: '#dc143c',
    details: 'Comprehensive API security scanner. Identifies injection vulnerabilities, insecure direct object references, and other common API security flaws.'
  },
  'automated-vulnerability-scanning': {
    title: 'Automated Vulnerability Scanning',
    description: 'Security Headers & Protocols',
    color: '#32d9ff',
    details: 'Automated scanning engine that checks for security headers, protocol configurations, and common vulnerabilities across your entire application stack.'
  },
  'risk-engine': {
    title: 'Risk Engine',
    description: 'Business Impact Scoring',
    color: '#dc143c',
    details: 'Intelligent risk assessment engine that calculates business impact scores for identified vulnerabilities, helping prioritize remediation efforts.'
  },
  'reporting': {
    title: 'Reporting',
    description: 'Executive Summaries',
    color: '#b026ff',
    details: 'Generate comprehensive security reports with executive summaries, detailed findings, and remediation recommendations tailored for both technical and business audiences.'
  }
};

const ModuleDetail: React.FC = () => {
  const { moduleId } = useParams<{ moduleId: string }>();
  const navigate = useNavigate();
  const module = moduleId ? MODULES_DATA[moduleId] : null;

  useEffect(() => {
    // Load Spline viewer script if not already loaded
    const existingScript = document.querySelector('script[src*="spline-viewer"]');
    if (!existingScript) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://unpkg.com/@splinetool/viewer@1.12.41/build/spline-viewer.js';
      document.body.appendChild(script);
    }
  }, []);

  if (!module) {
    return (
      <div className="app-container">
        <DigitalGrid />
        <div className="module-detail-container">
          <div className="module-not-found">
            <h2>Module not found</h2>
            <button onClick={() => navigate('/')} className="back-button">
              <ArrowLeft size={20} /> Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <DigitalGrid />
      <HUDOverlay />
      <div className="module-detail-container">
        <button onClick={() => navigate('/')} className="back-button">
          <ArrowLeft size={20} /> Back
        </button>
        
        <div className="module-detail-layout">
          {/* Left side - Module Information */}
          <div className="module-info-panel">
            <div className="module-info-card" style={{ '--highlight-color': module.color } as React.CSSProperties}>
              <div className="module-info-header">
                <h1>{module.title}</h1>
                <div className="module-info-category">{module.description}</div>
              </div>
              
              <div className="module-info-content">
                <div className="module-info-section">
                  <h3>Overview</h3>
                  <p>{module.details}</p>
                </div>
                
                <div className="module-info-section">
                  <h3>Features</h3>
                  <ul>
                    <li>Real-time security analysis</li>
                    <li>Comprehensive vulnerability detection</li>
                    <li>Automated scanning capabilities</li>
                    <li>Detailed reporting and recommendations</li>
                  </ul>
                </div>
                
                <div className="module-info-section">
                  <h3>Status</h3>
                  <div className="status-indicator">
                    <span className="status-dot" style={{ backgroundColor: module.color }}></span>
                    <span>Active</span>
                  </div>
                </div>
              </div>
              
              <div className="card-corner corner-tl"></div>
              <div className="card-corner corner-br"></div>
            </div>
          </div>
          
          {/* Right side - Spline Viewer */}
          <div className="spline-viewer-panel">
            <div className="spline-viewer-container">
              <spline-viewer 
                url="https://prod.spline.design/IAJZ1pa-73oAOrCj/scene.splinecode"
                loading="lazy"
              ></spline-viewer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModuleDetail;

