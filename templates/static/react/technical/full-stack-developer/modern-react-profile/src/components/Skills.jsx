import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Code, Layout, Brain, Database, Cloud, Terminal } from 'lucide-react';

const Section = styled.section`
  padding: 4rem 2rem;
  max-width: 1200px;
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
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const Card = styled(motion.div)`
  background: var(--card-bg);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px var(--shadow-color);
  text-align: center;
  transition: transform 0.3s, box-shadow 0.3s;
  border: 1px solid var(--border-subtle);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px var(--shadow-color);
  }
`;

const IconWrapper = styled.div`
  color: var(--primary-color);
  margin-bottom: 1rem;
`;

const SkillTitle = styled.h3`
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: var(--primary-dark);
`;

const SkillDesc = styled.p`
  color: var(--text-muted);
  font-size: 0.95rem;
`;

const skillsData = [
  {
    icon: <Code size={40} />,
    title: "Programming",
    desc: "Proficient in Python, JavaScript, and C++"
  },
  {
    icon: <Layout size={40} />,
    title: "Web Development",
    desc: "Experience with React, HTML5, CSS3, and Modern UI"
  },
  {
    icon: <Brain size={40} />,
    title: "Problem Solving",
    desc: "Strong analytical and algorithmic thinking"
  },
  {
    icon: <Database size={40} />,
    title: "Backend Tech",
    desc: "Familiar with Node.js and Database Management"
  },
  {
    icon: <Cloud size={40} />,
    title: "Tools & Cloud",
    desc: "Experience with Git, Firebase, and Hosting"
  },
  {
    icon: <Terminal size={40} />,
    title: "Scripts & Automation",
    desc: "Automating tasks with Python and Shell scripts"
  }
];

const Skills = () => {
  return (
    <Section id="skills">
      <Title>My Skills</Title>
      <Grid>
        {skillsData.map((skill, index) => (
          <Card
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <IconWrapper>{skill.icon}</IconWrapper>
            <SkillTitle>{skill.title}</SkillTitle>
            <SkillDesc>{skill.desc}</SkillDesc>
          </Card>
        ))}
      </Grid>
    </Section>
  );
};

export default Skills;
