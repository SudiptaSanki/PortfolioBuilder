import React, { useEffect, useRef } from 'react';

const Intro = ({ onComplete }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let fireworks = [];
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Firework Logic
    class Firework {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.particles = [];
        const colors = ['#ff005a', '#ffbe00', '#00ff94', '#00cfff', '#a259ff'];
        
        for (let i = 0; i < 30; i++) {
          const angle = (Math.PI * 2) * (i / 30);
          const speed = Math.random() * 3 + 1;
          this.particles.push({
             x: x, 
             y: y, 
             vx: Math.cos(angle) * speed, 
             vy: Math.sin(angle) * speed,
             alpha: 1,
             color: colors[Math.floor(Math.random() * colors.length)]
          });
        }
      }

      update() {
        this.particles.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.05; // gravity
          p.alpha -= 0.02;
        });
      }

      draw(ctx) {
        this.particles.forEach(p => {
          if (p.alpha > 0) {
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        });
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      fireworks.forEach(fw => fw.update());
      fireworks.forEach(fw => fw.draw(ctx));
      
      fireworks = fireworks.filter(fw => fw.particles.some(p => p.alpha > 0));
      
      if (Math.random() < 0.05) { // Random auto bursts
         const x = Math.random() * canvas.width;
         const y = Math.random() * canvas.height * 0.5;
         fireworks.push(new Firework(x, y));
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const timer = setTimeout(() => {
      onComplete();
    }, 7000); // Redirect after 7s

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <div className="intro-bg" style={{ position: 'fixed', width: '100vw', height: '100vh', background: 'linear-gradient(135deg, #1e3a8a, #0f172a)' }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }} />
      
      <div className="intro-container">
        <div className="intro-logo">
          Maya
          <img src="./bot-avatar.jpg" alt="AI Avatar" className="bot-avatar" />
        </div>
        <p className="intro-text">
          Welcome to my professional portfolio
        </p>
        <button className="enter-btn" onClick={onComplete}>
          Enter Portfolio
        </button>
      </div>
    </div>
  );
};

export default Intro;
