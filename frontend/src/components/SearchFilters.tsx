import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Search, MapPin, DollarSign, Home, Filter } from "lucide-react";
import { PropertyQueryBox } from "./PropertyQueryBox";
import { PropertyCard } from "./PropertyCard";
import { SmartRealtorAPI, type ListingCard } from "@/lib/api-client";

export function SearchFilters() {
  const [priceRange, setPriceRange] = useState([300000, 800000]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [results, setResults] = useState<ListingCard[]>([]);
  const [loading, setLoading] = useState(false);

  const handleLLMQuery = async (queryParams: any) => {
    console.log("Received structured query:", queryParams);
    if (queryParams.price_range) setPriceRange(queryParams.price_range);

    try {
      setLoading(true);
      const { results } = await SmartRealtorAPI.searchListings(queryParams);
      setResults(results);
    } catch (err) {
      console.error("Search failed:", err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleUserInput = (value: string) => {
    // Create a few quick mock cards based on the current input
    const seed = value.trim();
    if (seed.length === 0) return;

    const mock: ListingCard[] = [
      {
        id: `input-1`,
        image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop&crop=house",
        price: "$525,000",
        address: `${seed} · Downtown`,
        beds: 3,
        baths: 2,
        sqft: 1725,
        matchScore: 90,
        neighborhood: "Downtown",
        insights: ["Near transit", "Great schools", "Walkable"]
      },
      {
        id: `input-2`,
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop&crop=house",
        price: "$675,000",
        address: `${seed} · Riverside`,
        beds: 4,
        baths: 3,
        sqft: 2380,
        matchScore: 84,
        neighborhood: "Riverside",
        insights: ["Family-friendly", "Parks nearby", "New development"]
      },
      {
        id: `input-3`,
        image: "https://images.unsplash.com/photo-1516455207990-7a41ce80f7ee?w=600&h=400&fit=crop&crop=house",
        price: "$395,000",
        address: `${seed} · Suburbia`,
        beds: 2,
        baths: 2,
        sqft: 1280,
        matchScore: 77,
        neighborhood: "Suburbia",
        insights: ["Quiet area", "Good parking", "Near parks"]
      }
    ];

    setResults(mock);
  };

  return (
  <div>
    <PropertyQueryBox onQueryProcessed={handleLLMQuery} onUserInput={handleUserInput} />
    <Card className="bg-gradient-card backdrop-blur-sm border-white/20 shadow-medium">
      <CardContent className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by location, neighborhood, or property type..."
              className="pl-10 h-12 text-base"
            />
          </div>
          <Button 
            variant="hero" 
            size="lg" 
            className="h-12 px-8"
          >
            Search Properties
          </Button>
        </div>

        <div className="flex items-center gap-4 mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2"
          >
            <Filter className="h-4 w-4" />
            Advanced Filters
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              For Sale
            </Button>
            <Button variant="ghost" size="sm">
              For Rent
            </Button>
          </div>
        </div>

        {isExpanded && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Price Range
              </Label>
              <div className="px-2">
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={2000000}
                  min={100000}
                  step={25000}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground mt-1">
                  <span>${(priceRange[0] / 1000).toFixed(0)}K</span>
                  <span>${(priceRange[1] / 1000).toFixed(0)}K</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Home className="h-4 w-4" />
                Property Type
              </Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Any Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="house">House</SelectItem>
                  <SelectItem value="condo">Condo</SelectItem>
                  <SelectItem value="townhouse">Townhouse</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Bedrooms</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1+</SelectItem>
                  <SelectItem value="2">2+</SelectItem>
                  <SelectItem value="3">3+</SelectItem>
                  <SelectItem value="4">4+</SelectItem>
                  <SelectItem value="5">5+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Bathrooms</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1+</SelectItem>
                  <SelectItem value="2">2+</SelectItem>
                  <SelectItem value="3">3+</SelectItem>
                  <SelectItem value="4">4+</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
      
    {/* Results */}
    <div className="mt-8">
      {loading && (
        <div className="text-sm text-muted-foreground">Searching properties…</div>
      )}
      {!loading && results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {results.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </div>
      )}
    </div>

    {(!loading && results.length === 0) && (
      <img src="map.jpg" />
    )}
  </div>
  );
}