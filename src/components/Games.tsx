import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Gamepad2 } from "lucide-react";
import { PestDefenseGame } from "./PestDefenseGame";
import { FarmSimulator } from "./FarmSimulator";
import { useUserStats } from "@/contexts/UserStatsContext";

export const Games = () => {
  const { incrementGamesPlayed } = useUserStats();
  const [activeGame, setActiveGame] = useState<string | null>(null);

  const startGame = async (gameType: string) => {
    await incrementGamesPlayed();
    setActiveGame(gameType);
  };

  if (activeGame === "defense") {
    return (
      <div className="space-y-4">
        <Button variant="outline" onClick={() => setActiveGame(null)}>
          ← Back to Games
        </Button>
        <PestDefenseGame />
      </div>
    );
  }

  if (activeGame === "simulator") {
    return (
      <div className="space-y-4">
        <Button variant="outline" onClick={() => setActiveGame(null)}>
          ← Back to Games
        </Button>
        <FarmSimulator />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Farming Games</h2>
        <p className="text-muted-foreground mt-1">Play games and earn points while learning!</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="hover:shadow-lg transition-all cursor-pointer" onClick={() => startGame("defense")}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-6 w-6 text-red-500" />
              Pest Defense Game
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Protect your crops from pest attacks! Choose the right defense methods and survive 10 rounds.
            </p>
            <div className="flex items-center gap-2 text-sm text-green-600">
              <span>🏆 Earn up to 200+ points</span>
            </div>
            <Button className="w-full mt-4">
              <Gamepad2 className="h-4 w-4 mr-2" />
              Start Defense
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all cursor-pointer" onClick={() => startGame("simulator")}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gamepad2 className="h-6 w-6 text-green-500" />
              Farm Simulator
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Manage your virtual farm for 10 days! Plant crops, manage water, and maximize profits.
            </p>
            <div className="flex items-center gap-2 text-sm text-green-600">
              <span>🏆 Earn up to 500+ points</span>
            </div>
            <Button className="w-full mt-4">
              <Gamepad2 className="h-4 w-4 mr-2" />
              Start Farming
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};