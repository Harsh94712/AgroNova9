import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Trophy, Target, Brain, Gamepad2, TrendingUp, Calendar, Users, Sprout, Droplets, Sun, CloudRain } from "lucide-react";
import { useUserStats } from "@/contexts/UserStatsContext";
import { useAuth } from "@/contexts/AuthContext";
import { useCommunity } from "@/contexts/CommunityContext";

interface DashboardProps {
  onTabChange?: (tab: string) => void;
}

export const Dashboard = ({ onTabChange }: DashboardProps = {}) => {
  const { stats } = useUserStats();
  const { user } = useAuth();
  const { recentActivity } = useCommunity();

  const displayStats = [
    { label: "Total Points", value: stats.totalPoints.toLocaleString(), icon: Trophy, color: "text-yellow-500" },
    { label: "Challenges Completed", value: `${stats.challengesCompleted}/${stats.totalChallenges}`, icon: Target, color: "text-green-500" },
    { label: "Quizzes Taken", value: stats.quizzesTaken.toString(), icon: Brain, color: "text-blue-500" },
    { label: "Games Played", value: stats.gamesPlayed.toString(), icon: Gamepad2, color: "text-purple-500" },
  ];

  const quickActions = [
    { label: "Take Quiz", icon: Brain, color: "bg-blue-500", action: () => onTabChange?.("quiz") },
    { label: "Play Games", icon: Gamepad2, color: "bg-purple-500", action: () => onTabChange?.("games") },
    { label: "View Market", icon: TrendingUp, color: "bg-green-500", action: () => onTabChange?.("market") },
    { label: "Check Calendar", icon: Calendar, color: "bg-orange-500", action: () => onTabChange?.("calendar") },
  ];

  const todaysTips = [
    { tip: "Water your tomatoes early morning for best results", icon: Droplets },
    { tip: "Check for pest activity in wheat fields", icon: Sprout },
    { tip: "Perfect weather for planting monsoon crops", icon: CloudRain },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back, {user?.name || 'Farmer'}! Ready to grow your farming knowledge?</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {displayStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Farming Facts */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sprout className="h-5 w-5 text-green-500" />
              Did You Know? Farming Facts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">🌱 Soil Life</h4>
                <p className="text-sm text-green-700">One teaspoon of soil contains more microorganisms than there are people on Earth!</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">🐝 Pollination Power</h4>
                <p className="text-sm text-blue-700">One-third of all food we eat depends on pollination by bees and other insects.</p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg">
                <h4 className="font-semibold text-yellow-800 mb-2">🌾 Ancient Grains</h4>
                <p className="text-sm text-yellow-700">Wheat has been cultivated for over 10,000 years, making it one of humanity's oldest crops.</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-800 mb-2">🌍 Earthworm Heroes</h4>
                <p className="text-sm text-purple-700">Earthworms can process their own body weight in organic matter every single day!</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg md:col-span-2">
                <h4 className="font-semibold text-orange-800 mb-2">🌿 Crop Diversity</h4>
                <p className="text-sm text-orange-700">There are over 50,000 edible plant species on Earth, but only 15 crops provide 90% of the world's food energy.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {quickActions.map((action, index) => (
              <Button key={index} variant="outline" className="w-full justify-start" onClick={action.action}>
                <div className={`p-1 rounded ${action.color} mr-3`}>
                  <action.icon className="h-4 w-4 text-white" />
                </div>
                {action.label}
              </Button>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Today's Tips */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sprout className="h-5 w-5 text-green-500" />
              Today's Farming Tips
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {todaysTips.map((item, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                <item.icon className="h-5 w-5 text-green-600 mt-0.5" />
                <p className="text-sm text-green-800">{item.tip}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Community Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-500" />
              Community Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.length > 0 ? (
              recentActivity.slice(0, 3).map((activity, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {activity.userName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{activity.message}</p>
                    <p className="text-xs text-muted-foreground">{activity.timeAgo}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">No recent community activity</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
