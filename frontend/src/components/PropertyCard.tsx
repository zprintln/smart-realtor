import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Heart, MapPin, Bed, Bath, Square, TrendingUp } from "lucide-react";

interface PropertyCardProps {
  id: string;
  image: string;
  price: string;
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  matchScore: number;
  neighborhood: string;
  insights: string[];
}

export function PropertyCard({
  image,
  price,
  address,
  beds,
  baths,
  sqft,
  matchScore,
  neighborhood,
  insights
}: PropertyCardProps) {
  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return "bg-secondary text-secondary-foreground";
    if (score >= 75) return "bg-accent text-accent-foreground";
    return "bg-muted text-muted-foreground";
  };

  return (
    <Card className="group hover:shadow-medium transition-all duration-300 overflow-hidden bg-background border-border rounded-2xl">
      <div className="relative">
        <img 
          src={image} 
          alt={address}
          className="w-full h-56 object-cover group-hover:scale-[1.02] transition-transform duration-500"
        />
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-4 right-4 bg-background/90 hover:bg-background text-foreground rounded-full shadow-sm"
        >
          <Heart className="h-4 w-4" />
        </Button>
        <Badge 
          className={`absolute top-4 left-4 ${getMatchScoreColor(matchScore)} font-medium rounded-full px-3 py-1`}
        >
          {matchScore}% Match
        </Badge>
      </div>
      
      <CardHeader className="pb-4 px-6 pt-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-2xl font-light text-foreground">{price}</h3>
            <p className="text-muted-foreground flex items-center gap-1 mt-2 font-light">
              <MapPin className="h-4 w-4" />
              {address}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 px-6 pb-6">
        <div className="flex justify-between text-sm text-muted-foreground font-light">
          <div className="flex items-center gap-1">
            <Bed className="h-4 w-4" />
            {beds} bed{beds !== 1 ? 's' : ''}
          </div>
          <div className="flex items-center gap-1">
            <Bath className="h-4 w-4" />
            {baths} bath{baths !== 1 ? 's' : ''}
          </div>
          <div className="flex items-center gap-1">
            <Square className="h-4 w-4" />
            {sqft.toLocaleString()} sqft
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span className="font-medium">{neighborhood} Insights:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {insights.map((insight, index) => (
              <Badge key={index} variant="outline" className="text-xs font-light rounded-full">
                {insight}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button variant="outline" size="sm" className="flex-1 rounded-full font-medium">
            View Details
          </Button>
          <Button size="sm" className="flex-1 rounded-full font-medium">
            Schedule Tour
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}