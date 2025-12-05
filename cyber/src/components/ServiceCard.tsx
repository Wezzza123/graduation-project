import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";

interface ServiceButton {
  label: string;
  icon?: LucideIcon;
}

interface ServiceCardProps {
  title: string;
  services: ServiceButton[];
}

const ServiceCard = ({ title, services }: ServiceCardProps) => {
  return (
    <div className="bg-card rounded-3xl p-6 shadow-card border border-border">
      <h3 className="text-xl font-bold mb-4 text-foreground">{title}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {services.map((service, index) => (
          <Button
            key={index}
            variant="outline"
            className="h-12 rounded-2xl border-border bg-secondary/50 hover:bg-secondary hover:border-primary/50 hover:text-primary transition-all text-left justify-start"
          >
            {service.icon && <service.icon className="w-4 h-4 mr-2" />}
            {service.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default ServiceCard;
