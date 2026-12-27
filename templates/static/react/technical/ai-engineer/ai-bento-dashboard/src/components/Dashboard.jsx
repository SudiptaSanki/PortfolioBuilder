import React from 'react';
// Dashboard Component for AI Portfolio
import styled from 'styled-components';
import MachineCard from './MachineCard';
import { Cpu, Layers, ExternalLink, Github, Mail, Terminal, Linkedin, Server, Zap } from 'lucide-react';

const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-auto-rows: minmax(120px, auto);
  gap: 1.5rem;
  padding-bottom: 2rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: repeat(6, 1fr);
  }
  
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    display: flex;
    flex-direction: column;
  }
`;

const SectionLabel = styled.div`
  grid-column: span 12;
  font-family: 'Courier New', monospace;
  color: var(--accent-cyan);
  font-size: 0.8rem;
  letter-spacing: 2px;
  margin-top: 2rem;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: rgba(0, 242, 254, 0.2);
  }
`;

const StatRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  font-size: 0.85rem;
  color: var(--text-muted);
  
  span.val {
    color: var(--text-main);
    font-weight: 600;
  }
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 4px;
  background: rgba(255,255,255,0.1);
  border-radius: 2px;
  overflow: hidden;
  margin-top: 0.2rem;
  
  div {
    height: 100%;
    background: var(--accent-blue);
    width: ${props => props.width || '0%'};
  }
`;

const Dashboard = () => {
  return (
    <BentoGrid>
      {/* --- IDENTITY SECTION --- */}
      
      {/* 1. MAIN PROFILE CARD */}
      <MachineCard gridSpan="span 8" title="OPERATOR_IDENTITY" id="SYS-001" style={{ minHeight: '320px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
            <div style={{ width: '10px', height: '10px', background: '#0f0', borderRadius: '50%', boxShadow: '0 0 10px #0f0' }}></div>
            <span style={{ fontFamily: 'Courier New', fontSize: '0.8rem', color: '#0f0' }}>SYSTEM ONLINE</span>
          </div>
          
          <h1 style={{ fontSize: '3rem', fontWeight: '800', lineHeight: '1.1', marginBottom: '1rem' }}>
            ROHAN MEHTA
            <span style={{ display: 'block', fontSize: '1.5rem', fontWeight: '400', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              AI/ML ENGINEER
            </span>
          </h1>
          
          <p style={{ maxWidth: '600px', fontSize: '1rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
            Specializing in High-Performance Neural Architectures, Generative AI Pipelines, and Scalable Machine Learning Systems.
          </p>
        </div>
      </MachineCard>

      {/* 2. LIVE STATUS CARD */}
      <MachineCard gridSpan="span 4" title="SYSTEM_METRICS" id="SYS-002">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%', justifyContent: 'center' }}>
           <StatRow>
             <span>AVAILABILITY</span>
             <span className="val" style={{ color: '#0f0' }}>OPEN TO WORK</span>
           </StatRow>
           <StatRow>
             <span>FOCUS</span>
             <span className="val">LLMs & VISION</span>
           </StatRow>
           <StatRow>
             <span>LOCATION</span>
             <span className="val">GLOBAL (REMOTE)</span>
           </StatRow>
           
           <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-around' }}>
             <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={20} color="var(--text-main)" /></a>
             <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} color="var(--accent-blue)" /></a>
             <a href="mailto:hello@example.com" aria-label="Email"><Mail size={20} color="var(--accent-cyan)" /></a>
           </div>
        </div>
      </MachineCard>

      {/* --- COMPUTE SECTION --- */}
      <SectionLabel>COMPUTE_MODULES // SKILLS</SectionLabel>

      {/* 3. ML STACK */}
      <MachineCard gridSpan="span 4" title="CORE_ML" id="MOD-001">
        <Cpu size={24} color="var(--accent-cyan)" style={{ marginBottom: '1rem' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div>
            <StatRow><span>PyTorch / TensorFlow</span><span className="val">95%</span></StatRow>
            <ProgressBar width="95%" />
          </div>
          <div>
            <StatRow><span>Computer Vision</span><span className="val">90%</span></StatRow>
            <ProgressBar width="90%" style={{ background: 'var(--accent-cyan)' }} />
          </div>
          <div>
            <StatRow><span>NLP / Transformers</span><span className="val">85%</span></StatRow>
            <ProgressBar width="85%" />
          </div>
        </div>
      </MachineCard>

      {/* 4. DEPLOYMENT STACK */}
      <MachineCard gridSpan="span 4" title="DEPLOYMENT" id="MOD-002">
        <Server size={24} color="var(--accent-blue)" style={{ marginBottom: '1rem' }} />
         <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div>
            <StatRow><span>Docker / Kubernetes</span><span className="val">80%</span></StatRow>
            <ProgressBar width="80%" />
          </div>
          <div>
            <StatRow><span>Cloud (AWS/GCP)</span><span className="val">75%</span></StatRow>
            <ProgressBar width="75%" />
          </div>
          <div>
            <StatRow><span>FastAPI / Flask</span><span className="val">90%</span></StatRow>
            <ProgressBar width="90%" />
          </div>
        </div>
      </MachineCard>

      {/* 5. TOOLS STACK */}
      <MachineCard gridSpan="span 4" title="TOOLBOX" id="MOD-003">
        <Terminal size={24} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {['Git', 'Linux', 'OpenCV', 'HuggingFace', 'WandB', 'LangChain', 'React'].map((tool) => (
             <span key={tool} style={{ 
               fontSize: '0.75rem', 
               padding: '4px 8px', 
               border: '1px solid rgba(255,255,255,0.1)', 
               color: 'var(--text-muted)',
               fontFamily: 'Courier New'
             }}>
               {tool}
             </span>
          ))}
        </div>
      </MachineCard>

      {/* --- OPERATIONS SECTION --- */}
      <SectionLabel>MISSION_LOGS // PROJECTS</SectionLabel>

       {/* 6. PROJECT A */}
       <MachineCard gridSpan="span 6" title="PROJECT_ALPHA" id="PRJ-001">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <Layers size={28} color="var(--accent-cyan)" />
            <a href="https://example.com/adaptive-course-engine" target="_blank" rel="noopener noreferrer" aria-label="Open Adaptive Course Engine" style={{ color: 'var(--text-main)' }}>
              <ExternalLink size={20} />
            </a>
          </div>
          <h3 style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>Adaptive Course Engine</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem', flex: 1 }}>
            Computer science learning platform using recommendation algorithms to personalize study paths.
          </p>
          <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', fontFamily: 'Courier New', color: 'var(--accent-cyan)' }}>
            <span>[ REACT ]</span>
            <span>[ POSTGRES ]</span>
            <span>[ ALGORITHMS ]</span>
          </div>
       </MachineCard>

       {/* 7. PROJECT B */}
       <MachineCard gridSpan="span 6" title="PROJECT_BETA" id="PRJ-002">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <Zap size={28} color="var(--accent-blue)" />
            <a href="https://example.com/keystroke-telemetry-lab" target="_blank" rel="noopener noreferrer" aria-label="Open Keystroke Telemetry Lab" style={{ color: 'var(--text-main)' }}>
               <ExternalLink size={20} />
            </a>
          </div>
          <h3 style={{ marginTop: '1rem', marginBottom: '0.5rem' }}>Keystroke Telemetry Lab</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem', flex: 1 }}>
             Real-time typing analyzer tracking WPM velocity, error clusters, and accuracy curves.
          </p>
           <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', fontFamily: 'Courier New', color: 'var(--accent-blue)' }}>
            <span>[ ANALYTICS ]</span>
            <span>[ WEBSOCKETS ]</span>
            <span>[ JS ]</span>
          </div>
       </MachineCard>

    </BentoGrid>
  );
};

export default Dashboard;
