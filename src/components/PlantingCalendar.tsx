import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Sprout, Droplets, Sun, CloudRain, Snowflake } from "lucide-react";

export const PlantingCalendar = () => {
  const seasons = [
    {
      name: "Kharif (Monsoon)",
      period: "June - October",
      icon: CloudRain,
      color: "bg-blue-500",
      description: "Crops grown during monsoon season with high water requirement",
      crops: [
        { name: "Rice", plantMonth: "June-July", harvestMonth: "October-November", water: "High" },
        { name: "Cotton", plantMonth: "May-June", harvestMonth: "October-December", water: "Medium" },
        { name: "Sugarcane", plantMonth: "February-April", harvestMonth: "December-March", water: "High" },
        { name: "Maize", plantMonth: "June-July", harvestMonth: "September-October", water: "Medium" },
        { name: "Soybean", plantMonth: "June-July", harvestMonth: "September-October", water: "Medium" },
        { name: "Groundnut", plantMonth: "June-July", harvestMonth: "October-November", water: "Medium" },
        { name: "Jowar", plantMonth: "June-July", harvestMonth: "October-November", water: "Low" },
        { name: "Bajra", plantMonth: "June-July", harvestMonth: "September-October", water: "Low" },
      ]
    },
    {
      name: "Rabi (Winter)",
      period: "November - April",
      icon: Snowflake,
      color: "bg-cyan-500",
      description: "Crops grown in winter season with moderate water requirement",
      crops: [
        { name: "Wheat", plantMonth: "November-December", harvestMonth: "March-April", water: "Medium" },
        { name: "Barley", plantMonth: "November-December", harvestMonth: "March-April", water: "Low" },
        { name: "Gram", plantMonth: "October-November", harvestMonth: "February-March", water: "Low" },
        { name: "Pea", plantMonth: "October-November", harvestMonth: "February-March", water: "Medium" },
        { name: "Mustard", plantMonth: "October-November", harvestMonth: "February-March", water: "Low" },
        { name: "Linseed", plantMonth: "October-November", harvestMonth: "March-April", water: "Low" },
        { name: "Potato", plantMonth: "October-November", harvestMonth: "January-February", water: "Medium" },
        { name: "Onion", plantMonth: "November-December", harvestMonth: "March-April", water: "Medium" },
      ]
    },
    {
      name: "Zaid (Summer)",
      period: "April - June",
      icon: Sun,
      color: "bg-orange-500",
      description: "Crops grown in summer season with irrigation support",
      crops: [
        { name: "Watermelon", plantMonth: "February-March", harvestMonth: "May-June", water: "High" },
        { name: "Muskmelon", plantMonth: "February-March", harvestMonth: "May-June", water: "High" },
        { name: "Cucumber", plantMonth: "February-March", harvestMonth: "April-May", water: "High" },
        { name: "Fodder Crops", plantMonth: "March-April", harvestMonth: "June-July", water: "Medium" },
        { name: "Green Fodder", plantMonth: "March-April", harvestMonth: "May-June", water: "Medium" },
      ]
    }
  ];

  const getWaterBadgeColor = (water: string) => {
    switch (water) {
      case "High": return "bg-blue-100 text-blue-800";
      case "Medium": return "bg-yellow-100 text-yellow-800";
      case "Low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Calendar className="h-6 w-6 text-green-500" />
          Crop Planting Calendar
        </h2>
        <p className="text-muted-foreground mt-1">Best months for planting different crops in India</p>
      </div>

      <div className="space-y-6">
        {seasons.map((season, seasonIndex) => (
          <Card key={seasonIndex}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${season.color}`}>
                  <season.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{season.name}</h3>
                  <p className="text-sm text-muted-foreground font-normal">{season.period}</p>
                </div>
              </CardTitle>
              <p className="text-sm text-muted-foreground">{season.description}</p>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {season.crops.map((crop, cropIndex) => (
                  <div key={cropIndex} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold flex items-center gap-2">
                        <Sprout className="h-4 w-4 text-green-500" />
                        {crop.name}
                      </h4>
                      <Badge className={getWaterBadgeColor(crop.water)}>
                        <Droplets className="h-3 w-3 mr-1" />
                        {crop.water}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p><strong>Plant:</strong> {crop.plantMonth}</p>
                      <p><strong>Harvest:</strong> {crop.harvestMonth}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Monthly Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Planting Guide</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-2">
              <h4 className="font-semibold text-green-600">Peak Planting Months</h4>
              <div className="space-y-1 text-sm">
                <p><strong>June-July:</strong> Rice, Maize, Cotton</p>
                <p><strong>October-November:</strong> Wheat, Gram, Mustard</p>
                <p><strong>February-March:</strong> Summer crops</p>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-blue-600">Water Requirements</h4>
              <div className="space-y-1 text-sm">
                <p><strong>High:</strong> Rice, Sugarcane, Watermelon</p>
                <p><strong>Medium:</strong> Wheat, Cotton, Potato</p>
                <p><strong>Low:</strong> Bajra, Barley, Mustard</p>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-orange-600">Climate Tips</h4>
              <div className="space-y-1 text-sm">
                <p><strong>Kharif:</strong> Depends on monsoon</p>
                <p><strong>Rabi:</strong> Needs irrigation</p>
                <p><strong>Zaid:</strong> Requires intensive irrigation</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
