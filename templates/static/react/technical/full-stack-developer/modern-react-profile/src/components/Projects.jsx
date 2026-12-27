import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { ExternalLink, BookOpen, Keyboard, LayoutGrid } from 'lucide-react';

const Section = styled.section`
  position: relative;
  z-index: 2;
  padding: 4.5rem 2rem;
  max-width: 1120px;
  margin: 0 auto;
`;

const Title = styled.h2`
  font-size: 2.25rem;
  text-align: center;
  margin-bottom: 2.75rem;
  color: var(--text-color);
  letter-spacing: -0.02em;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 1.75rem;
`;

const ProjectCard = styled(motion.div)`
  background: var(--card-bg);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 24px var(--shadow-color);
  transition: transform 0.25s ease, border-color 0.25s ease;
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-4px);
    border-color: var(--primary-color);
  }
`;

const ProjectPreview = styled.div`
  height: 160px;
  background: ${props => props.$gradient};
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
`;

const Content = styled.div`
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const ProjectTitle = styled.h3`
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: var(--text-color);
`;

const Description = styled.p`
  color: var(--text-muted);
  font-size: 0.95rem;
  line-height: 1.55;
  margin-bottom: 1.5rem;
  flex: 1;
`;

const Links = styled.div`
  display: flex;
  gap: 0.75rem;
`;

const LinkBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 600;
  padding: 0.55rem 1rem;
  border-radius: 8px;
  background: var(--primary-color);
  color: #ffffff;
  transition: background 0.2s ease;

  &:hover {
    background: var(--primary-dark);
  }
`;

const projectsData = [
  {
    title: 'Atlas Learning',
    desc: 'Interactive computer science study hub with structured guides and visual examples.',
    link: 'https://example.com/atlas-learning',
    gradient: 'linear-gradient(135deg, #0f766e, #0d9488)',
    icon: <BookOpen size={44} strokeWidth={1.6} />
  },
  {
    title: 'KeyPulse Trainer',
    desc: 'Browser-based typing trainer tracking live WPM speed, accuracy, and daily streaks.',
    link: 'https://example.com/keypulse-trainer',
    gradient: 'linear-gradient(135deg, #1d4ed8, #3b82f6)',
    icon: <Keyboard size={44} strokeWidth={1.6} />
  },
  {
    title: 'Studio North',
    desc: 'Responsive product landing page and modular UI system built for engineering teams.',
    link: 'https://example.com/studio-north',
    gradient: 'linear-gradient(135deg, #334155, #0f172a)',
    icon: <LayoutGrid size={44} strokeWidth={1.6} />
  }
];

const Projects = () => {
  return (
    <Section id="projects">
      <Title>Featured Projects</Title>
      <Grid>
        {projectsData.map((project, index) => (
          <ProjectCard
            key={project.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
          >
            <ProjectPreview $gradient={project.gradient}>
              {project.icon}
            </ProjectPreview>
            <Content>
              <ProjectTitle>{project.title}</ProjectTitle>
              <Description>{project.desc}</Description>
              <Links>
                <LinkBtn href={project.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={15} /> Open project
                </LinkBtn>
              </Links>
            </Content>
          </ProjectCard>
        ))}
      </Grid>
    </Section>
  );
};

export default Projects;
