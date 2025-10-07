interface StreetGraphicsProps {
  variant?: 'palm' | 'spray' | 'tape' | 'sticker';
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
  className?: string;
}

const StreetGraphics = ({ variant = 'palm', position = 'top-right', className = '' }: StreetGraphicsProps) => {
  const getPositionClasses = () => {
    switch (position) {
      case 'top-left':
        return 'top-4 left-4 md:top-8 md:left-8';
      case 'top-right':
        return 'top-4 right-4 md:top-8 md:right-8';
      case 'bottom-left':
        return 'bottom-4 left-4 md:bottom-8 md:left-8';
      case 'bottom-right':
        return 'bottom-4 right-4 md:bottom-8 md:right-8';
      case 'center':
        return 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
      default:
        return 'top-8 right-8';
    }
  };

  const renderGraphic = () => {
    switch (variant) {
      case 'palm':
        return (
          <svg 
            width="120" 
            height="150" 
            viewBox="0 0 120 150" 
            className="opacity-10 rotate-12"
            fill="currentColor"
          >
            {/* Palm tree trunk */}
            <rect x="52" y="80" width="16" height="70" fill="currentColor" opacity="0.6" />
            {/* Palm leaves */}
            <ellipse cx="40" cy="60" rx="35" ry="15" transform="rotate(-30 40 60)" opacity="0.7" />
            <ellipse cx="80" cy="60" rx="35" ry="15" transform="rotate(30 80 60)" opacity="0.7" />
            <ellipse cx="60" cy="40" rx="30" ry="18" transform="rotate(0 60 40)" opacity="0.8" />
            <ellipse cx="35" cy="70" rx="30" ry="12" transform="rotate(-45 35 70)" opacity="0.6" />
            <ellipse cx="85" cy="70" rx="30" ry="12" transform="rotate(45 85 70)" opacity="0.6" />
          </svg>
        );
      
      case 'spray':
        return (
          <svg 
            width="100" 
            height="100" 
            viewBox="0 0 100 100" 
            className="opacity-5"
            fill="currentColor"
          >
            {/* Spray paint splatter */}
            <circle cx="50" cy="50" r="30" opacity="0.3" />
            <circle cx="35" cy="40" r="15" opacity="0.4" />
            <circle cx="65" cy="45" r="12" opacity="0.5" />
            <circle cx="45" cy="65" r="10" opacity="0.4" />
            <circle cx="70" cy="60" r="8" opacity="0.3" />
            <circle cx="30" cy="60" r="7" opacity="0.5" />
          </svg>
        );
      
      case 'tape':
        return (
          <svg 
            width="150" 
            height="40" 
            viewBox="0 0 150 40" 
            className="opacity-15 rotate-6"
          >
            <rect 
              x="0" 
              y="10" 
              width="150" 
              height="20" 
              fill="currentColor" 
              opacity="0.3"
            />
            <line x1="0" y1="15" x2="150" y2="15" stroke="currentColor" strokeWidth="1" opacity="0.5" />
            <line x1="0" y1="25" x2="150" y2="25" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          </svg>
        );
      
      case 'sticker':
        return (
          <div className="sticker-effect bg-primary text-white px-4 py-2 rotate-12">
            <span className="font-display text-xl">REC</span>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className={`absolute pointer-events-none ${getPositionClasses()} ${className}`}>
      {renderGraphic()}
    </div>
  );
};

export default StreetGraphics;
