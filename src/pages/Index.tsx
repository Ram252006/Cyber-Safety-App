import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import ImageSlideshow from "@/components/ImageSlideshow";
import WelcomeSection from "@/components/WelcomeSection";
import SecuritySection from "@/components/ServiceCategories";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Navigation />
      <ImageSlideshow />
      <WelcomeSection />
      <SecuritySection />
    </div>
  );
};

export default Index;
