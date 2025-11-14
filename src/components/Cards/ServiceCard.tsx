import { useState } from "react";
import { LucideIcon, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface ServiceCardProps {
  title: string;
  description: string;
  fullDescription?: string;
  icon: LucideIcon;
  link?: string;
  className?: string;
}

const ServiceCard = ({ title, description, fullDescription, icon: Icon, link, className = "" }: ServiceCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div 
      className={`service-card graffiti-border relative overflow-hidden transition-all duration-500 hover:-translate-y-2 ${isExpanded ? 'scale-105 shadow-2xl z-10' : 'hover:shadow-elegant'} ${className}`}
      onMouseEnter={() => fullDescription && setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      <div className="flex items-center space-x-3 mb-4">
        <div className="p-2 bg-primary/10 rounded-lg graffiti-border transition-all duration-300 group-hover:bg-primary/20">
          <Icon className="h-6 w-6 text-primary transition-transform duration-300 group-hover:scale-110" />
        </div>
        <h3 className="text-xl font-heading uppercase text-foreground tracking-wider transition-colors duration-300">{title}</h3>
      </div>
      
      <div className={`transition-all duration-500 ${isExpanded ? 'opacity-0 h-0' : 'opacity-100'}`}>
        <p className="text-muted-foreground leading-relaxed font-body">{description}</p>
      </div>

      {fullDescription && (
        <div className={`transition-all duration-500 ${isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 h-0 overflow-hidden'}`}>
          <p className="text-muted-foreground leading-relaxed font-body text-sm mb-4">{fullDescription}</p>
          {link && (
            <Button asChild variant="ghost" size="sm" className="p-0 h-auto text-primary hover:text-primary/80 font-heading uppercase text-xs">
              <Link to={link}>
                Dowiedz się więcej <ArrowRight className="ml-2 h-3 w-3" />
              </Link>
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default ServiceCard;