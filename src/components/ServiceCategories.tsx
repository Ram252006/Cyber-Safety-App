import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, AlertTriangle, Phone, FileText } from "lucide-react";

const SecuritySection = () => {
  const securityServices = [
    {
      icon: AlertTriangle,
      title: "Crime Reporting",
      description: "Report criminal activities and incidents"
    },
    {
      icon: Shield,
      title: "Cyber Security",
      description: "Report cyber crimes and online threats"
    },
    {
      icon: Phone,
      title: "Emergency Services",
      description: "Access emergency helpline services"
    },
    {
      icon: FileText,
      title: "Public Safety",
      description: "Report public safety concerns"
    }
  ];

  return (
    <section className="py-16 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Security & Safety Services
          </h2>
          <p className="text-lg text-muted-foreground">
            Register complaints and access emergency services - Available 24/7
          </p>
        </div>

        <Card className="bg-red-50 border-red-200 shadow-lg">
          <CardHeader className="text-center pb-4">
            <div className="flex items-center justify-center mb-4">
              <Shield className="h-12 w-12 text-red-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-red-800">
              Register a Complaint
            </CardTitle>
            <p className="text-red-700 mt-2">
              Report incidents, crimes, or safety concerns securely online
            </p>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {securityServices.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div key={index} className="flex items-center p-4 bg-white rounded-lg border border-red-200 hover:shadow-md transition-shadow">
                    <Icon className="h-6 w-6 text-red-600 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-900 text-sm">{service.title}</h4>
                      <p className="text-gray-600 text-xs mt-1">{service.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-red-200">
              <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white">
                Register New Complaint
              </Button>
              <Button variant="outline" className="flex-1 border-red-300 text-red-700 hover:bg-red-50">
                Track Existing Complaint
              </Button>
            </div>
            
            <div className="text-center text-sm text-red-600 font-medium mt-4">
              Emergency Helpline: 112 | Cyber Crime: 1930
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default SecuritySection;