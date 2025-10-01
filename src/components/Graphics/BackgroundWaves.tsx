import { useEffect, useRef } from 'react';

interface BackgroundWavesProps {
  variant?: 'subtle' | 'prominent';
  color?: 'red' | 'black';
}

const BackgroundWaves = ({ variant = 'subtle', color = 'red' }: BackgroundWavesProps) => {
  const canvasRef = useRef<HTMLDivElement>(null);

  return (
    <div 
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden ${variant === 'subtle' ? 'opacity-5' : 'opacity-10'}`}
      aria-hidden="true"
    >
      {/* Animated sound wave shapes */}
      <div className={`sound-wave-1 ${color === 'red' ? 'bg-primary' : 'bg-foreground'}`} />
      <div className={`sound-wave-2 ${color === 'red' ? 'bg-primary' : 'bg-foreground'}`} />
      <div className={`sound-wave-3 ${color === 'red' ? 'bg-primary' : 'bg-foreground'}`} />
      
      {/* Geometric circles */}
      <div className={`geometric-circle-1 ${color === 'red' ? 'border-primary' : 'border-foreground'}`} />
      <div className={`geometric-circle-2 ${color === 'red' ? 'border-primary' : 'border-foreground'}`} />
    </div>
  );
};

export default BackgroundWaves;
