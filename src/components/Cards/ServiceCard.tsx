import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
}

const ServiceCard = ({ title, description, icon: Icon, className = "" }: ServiceCardProps) => {
  return (
    <div className={`service-card graffiti-border ${className}`}>
      <div className="flex items-center space-x-3 mb-4">
        <div className="p-2 bg-primary/10 rounded-lg graffiti-border">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <h3 className="text-xl font-heading uppercase text-foreground tracking-wider">{title}</h3>
      </div>
      <p className="text-muted-foreground leading-relaxed font-body">{description}</p>
    </div>
  );
};

export default ServiceCard;