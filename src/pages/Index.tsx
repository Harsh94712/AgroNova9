import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Dashboard } from "@/components/Dashboard";
import { Challenges } from "@/components/Challenges";
import { Leaderboard } from "@/components/Leaderboard";
import { Community } from "@/components/Community";
import { PlantingCalendar } from "@/components/PlantingCalendar";
import { MarketPrices } from "@/components/MarketPrices";
import { Quiz } from "@/components/Quiz";
import { Profile } from "@/components/Profile";
import { Games } from "@/components/Games";
import { Contact } from "@/components/Contact";
import { Chatbot } from "@/components/Chatbot";
import { FloatingChatbot } from "@/components/FloatingChatbot";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard onTabChange={setActiveTab} />;
      case "challenges":
        return <Challenges />;
      case "leaderboard":
        return <Leaderboard />;
      case "community":
        return <Community />;
      case "calendar":
        return <PlantingCalendar />;
      case "market":
        return <MarketPrices />;
      case "quiz":
        return <Quiz />;
      case "profile":
        return <Profile />;
      case "games":
        return <Games />;
      case "contact":
        return <Contact />;
      case "chatbot":
        return <Chatbot />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
      <FloatingChatbot />
    </div>
  );
};

export default Index;
