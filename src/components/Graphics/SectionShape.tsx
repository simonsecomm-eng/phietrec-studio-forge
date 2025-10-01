interface SectionShapeProps {
  position?: 'top' | 'bottom';
  variant?: 'wave' | 'curve' | 'diagonal' | 'triangle';
  color?: 'background' | 'secondary' | 'primary';
  flip?: boolean;
}

const SectionShape = ({ 
  position = 'bottom', 
  variant = 'wave', 
  color = 'background',
  flip = false 
}: SectionShapeProps) => {
  const colorMap = {
    background: 'fill-background',
    secondary: 'fill-secondary',
    primary: 'fill-primary'
  };

  const shapes = {
    wave: (
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 1440 120" 
        preserveAspectRatio="none"
        className={`absolute ${position === 'top' ? 'top-0' : 'bottom-0'} left-0 w-full h-12 md:h-20 ${flip ? 'rotate-180' : ''}`}
      >
        <path 
          d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" 
          className={colorMap[color]}
        />
      </svg>
    ),
    curve: (
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 1440 120" 
        preserveAspectRatio="none"
        className={`absolute ${position === 'top' ? 'top-0' : 'bottom-0'} left-0 w-full h-12 md:h-20 ${flip ? 'rotate-180' : ''}`}
      >
        <path 
          d="M0,96L1440,32L1440,120L0,120Z" 
          className={colorMap[color]}
        />
      </svg>
    ),
    diagonal: (
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 1440 120" 
        preserveAspectRatio="none"
        className={`absolute ${position === 'top' ? 'top-0' : 'bottom-0'} left-0 w-full h-12 md:h-16 ${flip ? 'rotate-180' : ''}`}
      >
        <path 
          d="M0,0L1440,120L1440,120L0,120Z" 
          className={colorMap[color]}
        />
      </svg>
    ),
    triangle: (
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 1440 120" 
        preserveAspectRatio="none"
        className={`absolute ${position === 'top' ? 'top-0' : 'bottom-0'} left-0 w-full h-16 md:h-24 ${flip ? 'rotate-180' : ''}`}
      >
        <path 
          d="M0,120L720,0L1440,120L1440,120L0,120Z" 
          className={colorMap[color]}
        />
      </svg>
    )
  };

  return shapes[variant];
};

export default SectionShape;
