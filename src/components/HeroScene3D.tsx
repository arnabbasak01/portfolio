import React, { useRef, useEffect, useState } from 'react';

interface HeroScene3DProps {
  mousePosition: { x: number; y: number };
}

export const HeroScene3D = ({ mousePosition }: HeroScene3DProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => ({
        x: prev.x + 0.5 + mousePosition.y * 0.5,
        y: prev.y + 1 + mousePosition.x * 0.5,
      }));
    }, 50);

    return () => clearInterval(interval);
  }, [mousePosition]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        perspective: '1000px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Outer rotating cube */}
      <div
        style={{
          width: '250px',
          height: '250px',
          position: 'relative',
          transformStyle: 'preserve-3d',
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transition: 'transform 0.05s linear',
        }}
      >
        {/* Front face */}
        <div
          style={{
            position: 'absolute',
            width: '250px',
            height: '250px',
            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.8), rgba(139, 92, 246, 0.8))',
            border: '2px solid rgba(59, 130, 246, 0.6)',
            borderRadius: '20px',
            transform: 'translateZ(125px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '4rem',
            fontWeight: 700,
            color: 'white',
            boxShadow: '0 0 30px rgba(59, 130, 246, 0.5), inset 0 0 30px rgba(255, 255, 255, 0.1)',
          }}
        >
          {'<>'}
        </div>

        {/* Back face */}
        <div
          style={{
            position: 'absolute',
            width: '250px',
            height: '250px',
            background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.8), rgba(139, 92, 246, 0.8))',
            border: '2px solid rgba(236, 72, 153, 0.6)',
            borderRadius: '20px',
            transform: 'rotateY(180deg) translateZ(125px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '4rem',
            fontWeight: 700,
            color: 'white',
            boxShadow: '0 0 30px rgba(236, 72, 153, 0.5), inset 0 0 30px rgba(255, 255, 255, 0.1)',
          }}
        >
          {'✨'}
        </div>

        {/* Right face */}
        <div
          style={{
            position: 'absolute',
            width: '250px',
            height: '250px',
            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.7), rgba(236, 72, 153, 0.7))',
            border: '2px solid rgba(59, 130, 246, 0.6)',
            borderRadius: '20px',
            transform: 'rotateY(90deg) translateZ(125px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3rem',
            fontWeight: 700,
            color: 'white',
            boxShadow: '0 0 30px rgba(59, 130, 246, 0.4), inset 0 0 30px rgba(255, 255, 255, 0.1)',
          }}
        >
          {'{'}
        </div>

        {/* Left face */}
        <div
          style={{
            position: 'absolute',
            width: '250px',
            height: '250px',
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.7), rgba(236, 72, 153, 0.7))',
            border: '2px solid rgba(139, 92, 246, 0.6)',
            borderRadius: '20px',
            transform: 'rotateY(-90deg) translateZ(125px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3rem',
            fontWeight: 700,
            color: 'white',
            boxShadow: '0 0 30px rgba(139, 92, 246, 0.4), inset 0 0 30px rgba(255, 255, 255, 0.1)',
          }}
        >
          {'}'}
        </div>

        {/* Top face */}
        <div
          style={{
            position: 'absolute',
            width: '250px',
            height: '250px',
            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.6), rgba(139, 92, 246, 0.6))',
            border: '2px solid rgba(59, 130, 246, 0.5)',
            borderRadius: '20px',
            transform: 'rotateX(90deg) translateZ(125px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.5rem',
            fontWeight: 700,
            color: 'white',
            boxShadow: '0 0 30px rgba(59, 130, 246, 0.3), inset 0 0 30px rgba(255, 255, 255, 0.1)',
          }}
        >
          {'◆'}
        </div>

        {/* Bottom face */}
        <div
          style={{
            position: 'absolute',
            width: '250px',
            height: '250px',
            background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.6), rgba(139, 92, 246, 0.6))',
            border: '2px solid rgba(236, 72, 153, 0.5)',
            borderRadius: '20px',
            transform: 'rotateX(-90deg) translateZ(125px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.5rem',
            fontWeight: 700,
            color: 'white',
            boxShadow: '0 0 30px rgba(236, 72, 153, 0.3), inset 0 0 30px rgba(255, 255, 255, 0.1)',
          }}
        >
          {'◆'}
        </div>
      </div>

      {/* Glow effect */}
      <div
        style={{
          position: 'absolute',
          width: '320px',
          height: '320px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3), transparent 70%)',
          filter: 'blur(30px)',
          animation: 'pulse 4s ease-in-out infinite',
        }}
      />

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 0.8; }
        }
      `}</style>
    </div>
  );
};

