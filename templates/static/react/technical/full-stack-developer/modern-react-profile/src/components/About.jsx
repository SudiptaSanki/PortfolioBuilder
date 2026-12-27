import React from 'react';
import styled from 'styled-components';

const Section = styled.section`
  padding: 4rem 2rem;
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 2.25rem;
  margin-bottom: 1.5rem;
  color: var(--text-color);
  letter-spacing: -0.02em;
`;

const Content = styled.p`
  font-size: 1.05rem;
  line-height: 1.8;
  color: var(--text-muted);
`;

const About = () => {
  return (
    <Section id="about">
      <Title>About Me</Title>
      <Content>
        I am a passionate and dedicated developer focused on modern web engineering. With a strong foundation in programming, 
        I specialize in creating efficient and scalable solutions. My journey in the tech world has 
        been marked by continuous learning and innovation. I enjoy solving complex problems and 
        building applications that make a difference.
      </Content>
    </Section>
  );
};

export default About;
