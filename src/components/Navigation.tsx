import { Button } from "@/components/ui/button";

const Navigation = () => {
  const navItems = [
    "Home",
    "Register a Complaint",
    "Track your Complaint", 
    "Report & Check Suspect",
    "Cyber Volunteers",
    "Learning Corner",
    "Contact Us"
  ];

  return (
    <nav className="bg-government-nav text-government-nav-foreground">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center space-x-1 px-6 py-2">
          {navItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              className="text-government-nav-foreground hover:bg-white/10 hover:text-government-nav-foreground font-medium px-4 py-2"
            >
              {item}
            </Button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;