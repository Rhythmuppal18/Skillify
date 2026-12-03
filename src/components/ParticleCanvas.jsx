import React, { useEffect, useRef } from 'react';
import { useSkillify } from '../context/SkillifyContext.jsx';

export default function ParticleCanvas() {
  const canvasRef = useRef(null);
  const { theme, fxEnabled } = useSkillify();
  const stateRef = useRef({ theme, fxEnabled });

  useEffect(() => {
    stateRef.current = { theme, fxEnabled };
  }, [theme, fxEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = 0;
    const mouse = { x: null, y: null, radius: 120 };

    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : height + 10;
        this.radius = Math.random() * 2.2 + 1.2;
        this.vy = -(Math.random() * 0.75 + 0.35);
        this.vx = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.55 + 0.2;
        this.pulseSpeed = Math.random() * 0.02 + 0.005;
      }

      update() {
        this.y += this.vy;
        this.x += this.vx;
        this.opacity += Math.sin(Date.now() * this.pulseSpeed) * 0.004;
        if (this.y < -10) this.reset(false);

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 0 && dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x -= (dx / dist) * force * 1.4;
            this.y -= (dy / dist) * force * 1.4;
          }
        }
      }

      draw(isDark) {
        const isQuiz = document.body.classList.contains('in-quiz');
        const mult = isQuiz ? 0.35 : 1.0;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(74, 222, 128, ${Math.max(0.1, this.opacity * mult)})`
          : `rgba(5, 150, 105, ${Math.max(0.1, this.opacity * 0.8 * mult)})`;
        ctx.fill();
      }
    }

    function createParticles() {
      particles = [];
      const count = Math.min(Math.floor((width * height) / 16000), 65);
      for (let i = 0; i < count; i++) particles.push(new Particle());
    }

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      createParticles();
    }

    function connectDots(isDark) {
      const isQuiz = document.body.classList.contains('in-quiz');
      const mult = isQuiz ? 0.25 : 1.0;
      const base = isDark ? '74, 222, 128' : '5, 150, 105';
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 115) {
            const alpha = (1 - dist / 115) * 0.3 * mult;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${base}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    }

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);
    resize();

    function render() {
      ctx.clearRect(0, 0, width, height);
      const { fxEnabled: fx, theme: currentTheme } = stateRef.current;
      if (fx) {
        const isDark = currentTheme === 'dark';
        particles.forEach((p) => {
          p.update();
          p.draw(isDark);
        });
        connectDots(isDark);
      }
      rafId = requestAnimationFrame(render);
    }

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} id="particleCanvas" className="bg-canvas" />;
}
