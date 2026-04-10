import React, { useEffect, useState } from 'react';
interface ConfettiProps {
  isActive: boolean;
  duration?: number;
}
export function Confetti({ isActive, duration = 3000 }: ConfettiProps) {
  const [particles, setParticles] = useState<number[]>([]);
  useEffect(() => {
    if (isActive) {
      // Generate 50 particles
      const newParticles = Array.from(
        {
          length: 50
        },
        (_, i) => i
      );
      setParticles(newParticles);
      const timer = setTimeout(() => {
        setParticles([]);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isActive, duration]);
  if (particles.length === 0) return null;
  const colors = ['#34d399', '#fb7185', '#fbbf24', '#818cf8'];
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 0.5;
        const bg = colors[Math.floor(Math.random() * colors.length)];
        return (
          <div
            key={i}
            className="confetti-piece rounded-sm"
            style={{
              left: `${left}%`,
              backgroundColor: bg,
              animationDelay: `${delay}s`,
              transform: `rotate(${Math.random() * 360}deg)`
            }} />);


      })}
    </div>);

}