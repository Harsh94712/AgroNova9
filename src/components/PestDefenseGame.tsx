import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, RotateCcw, Shield, Zap } from "lucide-react";
import { addDocument } from "@/lib/firestore";
import { useAuth } from "@/contexts/AuthContext";

const pests = [
  { id: 1, emoji: "🐛", name: "Caterpillar", damage: 10 },
  { id: 2, emoji: "🦗", name: "Grasshopper", damage: 15 },
  { id: 3, emoji: "🐜", name: "Ant", damage: 8 },
  { id: 4, emoji: "🕷️", name: "Spider Mite", damage: 12 },
  { id: 5, emoji: "🦟", name: "Aphid", damage: 20 }
];

const defenses = [
  { id: 1, emoji: "🐞", name: "Ladybug", effectiveness: 15 },
  { id: 2, emoji: "🕸️", name: "Neem Spray", effectiveness: 25 },
  { id: 3, emoji: "🌿", name: "Companion Plant", effectiveness: 12 },
  { id: 4, emoji: "💨", name: "Organic Pesticide", effectiveness: 30 }
];

interface GameState {
  cropHealth: number;
  score: number;
  round: number;
  gameOver: boolean;
  currentPest: typeof pests[0] | null;
  timeLeft: number;
}

export const PestDefenseGame = () => {
  const { user } = useAuth();
  const [gameState, setGameState] = useState<GameState>({
    cropHealth: 100,
    score: 0,
    round: 1,
    gameOver: false,
    currentPest: null,
    timeLeft: 30
  });
  const [gameStarted, setGameStarted] = useState(false);

  const startGame = () => {
    setGameState({
      cropHealth: 100,
      score: 0,
      round: 1,
      gameOver: false,
      currentPest: pests[Math.floor(Math.random() * pests.length)],
      timeLeft: 30
    });
    setGameStarted(true);
  };

  const useDefense = (defense: typeof defenses[0]) => {
    if (!gameState.currentPest || gameState.gameOver) return;

    const effectiveness = defense.effectiveness;
    const pestDamage = gameState.currentPest.damage;
    
    let points = 0;
    let healthChange = 0;

    if (effectiveness >= pestDamage) {
      // Successful defense
      points = effectiveness + (gameState.round * 5);
      healthChange = Math.min(5, 100 - gameState.cropHealth); // Small health recovery
    } else {
      // Partial defense
      points = Math.floor(effectiveness / 2);
      healthChange = -(pestDamage - effectiveness);
    }

    const newHealth = Math.max(0, Math.min(100, gameState.cropHealth + healthChange));
    const newScore = gameState.score + points;

    setGameState(prev => ({
      ...prev,
      cropHealth: newHealth,
      score: newScore,
      round: prev.round + 1,
      currentPest: newHealth > 0 ? pests[Math.floor(Math.random() * pests.length)] : null,
      gameOver: newHealth <= 0 || prev.round >= 10
    }));

    if (newHealth <= 0 || gameState.round >= 10) {
      endGame(newScore);
    }
  };

  const endGame = async (finalScore: number) => {
    if (user) {
      await addDocument('game_results', {
        userId: user.email,
        game: 'pest_defense',
        score: finalScore,
        rounds: gameState.round,
        completedAt: new Date()
      });
    }
  };

  useEffect(() => {
    if (!gameStarted || gameState.gameOver) return;

    const timer = setInterval(() => {
      setGameState(prev => {
        if (prev.timeLeft <= 1) {
          // Time's up, pest attacks!
          const newHealth = Math.max(0, prev.cropHealth - (prev.currentPest?.damage || 0));
          return {
            ...prev,
            cropHealth: newHealth,
            timeLeft: 30,
            currentPest: newHealth > 0 ? pests[Math.floor(Math.random() * pests.length)] : null,
            gameOver: newHealth <= 0 || prev.round >= 10,
            round: prev.round + 1
          };
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameStarted, gameState.gameOver, gameState.round]);

  if (!gameStarted) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            <Shield className="h-6 w-6 text-green-500" />
            🌾 Pest Defense Game
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div className="text-6xl mb-4">🛡️</div>
          <p className="text-muted-foreground">
            Protect your crops from pest attacks! Choose the right defense method to earn points.
          </p>
          <div className="bg-blue-50 p-4 rounded-lg text-sm">
            <p><strong>How to play:</strong></p>
            <p>• Pests will attack your crops every 30 seconds</p>
            <p>• Choose defenses that are stronger than the pest damage</p>
            <p>• Survive 10 rounds to win maximum points!</p>
          </div>
          <Button onClick={startGame} className="w-full">
            <Zap className="h-4 w-4 mr-2" />
            Start Defense
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (gameState.gameOver) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-500" />
            {gameState.cropHealth > 0 ? "Victory!" : "Game Over!"}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div className="text-6xl mb-4">
            {gameState.cropHealth > 0 ? "🏆" : "💀"}
          </div>
          <div className="text-4xl font-bold text-primary">{gameState.score} Points</div>
          <p className="text-muted-foreground">
            {gameState.cropHealth > 0 
              ? `Congratulations! You protected your crops for ${gameState.round - 1} rounds!`
              : `Your crops were destroyed after ${gameState.round - 1} rounds.`
            }
          </p>
          <Button onClick={() => { setGameStarted(false); }} className="w-full">
            <RotateCcw className="h-4 w-4 mr-2" />
            Play Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-6 w-6 text-green-500" />
          🌾 Pest Defense - Round {gameState.round}/10
        </CardTitle>
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Crop Health: {gameState.cropHealth}%</span>
          <span>Score: {gameState.score}</span>
          <span>Time: {gameState.timeLeft}s</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Crop Health Bar */}
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div 
            className={`h-4 rounded-full transition-all ${
              gameState.cropHealth > 60 ? 'bg-green-500' :
              gameState.cropHealth > 30 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${gameState.cropHealth}%` }}
          ></div>
        </div>

        {/* Current Pest */}
        {gameState.currentPest && (
          <Card className="bg-red-50 border-red-200">
            <CardContent className="p-4 text-center">
              <div className="text-4xl mb-2">{gameState.currentPest.emoji}</div>
              <h3 className="font-bold text-red-700">{gameState.currentPest.name} Attack!</h3>
              <p className="text-sm text-red-600">Damage: {gameState.currentPest.damage} points</p>
            </CardContent>
          </Card>
        )}

        {/* Defense Options */}
        <div className="grid grid-cols-2 gap-4">
          {defenses.map((defense) => (
            <Button
              key={defense.id}
              variant="outline"
              className="h-20 flex-col gap-2 hover:bg-green-50"
              onClick={() => useDefense(defense)}
            >
              <div className="text-2xl">{defense.emoji}</div>
              <div className="text-xs text-center">
                <div className="font-semibold">{defense.name}</div>
                <div className="text-green-600">Power: {defense.effectiveness}</div>
              </div>
            </Button>
          ))}
        </div>

        <div className="text-center text-sm text-muted-foreground">
          Choose a defense stronger than the pest damage to protect your crops!
        </div>
      </CardContent>
    </Card>
  );
};