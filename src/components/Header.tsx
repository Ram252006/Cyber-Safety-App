import { Shield } from "lucide-react";

const Header = () => {
  return (
    <header className="bg-government-header text-government-header-foreground py-3 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="text-sm">
            <div className="font-medium">भारत सरकार</div>
            <div className="text-xs opacity-90">GOVERNMENT OF INDIA</div>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Shield className="h-8 w-8" />
            <div className="text-lg font-semibold">Citizen Portal</div>
          </div>
        </div>
        
        <div className="text-sm text-right">
          <div className="font-medium">गृह मंत्रालय</div>
          <div className="text-xs opacity-90">MINISTRY OF HOME AFFAIRS</div>
        </div>
      </div>
    </header>
  );
};

export default Header;