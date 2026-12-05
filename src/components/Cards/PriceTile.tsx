import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

interface PriceTileProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  ctaText?: string;
  onCtaClick?: () => void;
}

const PriceTile = ({ 
  title, 
  price, 
  description, 
  features, 
  isPopular = false,
  ctaText = "Wybierz pakiet",
  onCtaClick
}: PriceTileProps) => {
  return (
    <div className={`price-tile flex flex-col h-full ${isPopular ? 'border-primary border-2' : ''} relative transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl group`}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold shadow-red animate-pulse">
          Najpopularniejszy
        </div>
      )}
      
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-foreground mb-2 transition-colors duration-300 group-hover:text-primary">{title}</h3>
        <div className="text-2xl sm:text-3xl font-bold text-primary mb-2 break-words transition-transform duration-300 group-hover:scale-110">{price}</div>
        <p className="text-muted-foreground text-sm">{description}</p>
      </div>

      <ul className="space-y-3 mb-8 flex-1 text-left">
        {features.map((feature, index) => (
          <li 
            key={index} 
            className="flex items-start space-x-3 transition-all duration-300 hover:translate-x-1"
            style={{ transitionDelay: `${index * 50}ms` }}
          >
            <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
            <span className="text-sm text-foreground">{feature}</span>
          </li>
        ))}
      </ul>

      <Button 
        onClick={onCtaClick}
        variant={isPopular ? "default" : "outline"}
        className={`${isPopular ? "cta-primary w-full" : "cta-outline w-full"} transition-all duration-300 hover:scale-105`}
      >
        {ctaText}
      </Button>
    </div>
  );
};

export default PriceTile;

