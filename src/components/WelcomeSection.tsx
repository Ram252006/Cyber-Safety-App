import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Search, Users, Phone } from "lucide-react";

const WelcomeSection = () => {
  const quickServices = [
    {
      icon: FileText,
      title: "Register Complaint",
      description: "File your complaint online"
    },
    {
      icon: FileText,
      title: "Register Complaint",
      description: "File your complaint online"
    },
    {
      icon: FileText,
      title: "Register Complaint",
      description: "File your complaint online"
    },
    {
      icon: FileText,
      title: "Register Complaint",
      description: "File your complaint online"
    },
    {
      icon: FileText,
      title: "Register Complaint",
      description: "File your complaint online"
    },
    {
      icon: Search,
      title: "Track Status",
      description: "Monitor complaint progress"
    },
    {
      icon: Users,
      title: "Cyber Volunteers",
      description: "Join our volunteer network"
    },
    {
      icon: Phone,
      title: "Contact Support",
      description: "Get help from our team"
    }
  ];

  return (
    <div className="bg-portal-accent py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-portal-accent-foreground mb-4">
            Welcome to the Citizen Portal
          </h1>
          <p className="text-lg text-portal-accent-foreground/80 max-w-2xl mx-auto">
            Your one-stop destination for government services, complaints, and citizen support. 
            Experience secure, efficient, and transparent digital governance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {quickServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <Icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                  <Button variant="outline" size="sm" className="w-full">
                    Access Service
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;