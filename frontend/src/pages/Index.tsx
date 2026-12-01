import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PropertyCard } from "@/components/PropertyCard";
import { AIChat } from "@/components/AIChat";
import { SearchFilters } from "@/components/SearchFilters";
import { DemoModal } from "@/components/DemoModal";
import heroImage from "@/assets/hero-image.jpg";
import { NotificationSetup } from '@/components/NotificationSetup';
import { 
  Brain, 
  MessageSquare, 
  MapPin, 
  TrendingUp, 
  Home, 
  Users, 
  Star,
  BarChart3,
  CheckCircle,
  ArrowRight,
  Bell,
  Sparkles
} from "lucide-react";

const Index = () => {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  const mockProperties = [
    {
      id: "1",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop&crop=house",
      price: "$485,000",
      address: "123 Oak Street, Downtown",
      beds: 3,
      baths: 2,
      sqft: 1850,
      matchScore: 94,
      neighborhood: "Downtown",
      insights: ["Great schools", "Low crime", "Rising values"]
    },
    {
      id: "2", 
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=300&fit=crop&crop=house",
      price: "$625,000",
      address: "456 Maple Ave, Riverside",
      beds: 4,
      baths: 3,
      sqft: 2400,
      matchScore: 87,
      neighborhood: "Riverside",
      insights: ["Near transit", "Family-friendly", "New development"]
    },
    {
      id: "3",
      image: "https://images.unsplash.com/photo-1516455207990-7a41ce80f7ee?w=400&h=300&fit=crop&crop=house",
      price: "$350,000",
      address: "789 Pine Road, Suburbia",
      beds: 2,
      baths: 2,
      sqft: 1200,
      matchScore: 78,
      neighborhood: "Suburbia",
      insights: ["Quiet area", "Good parking", "Near parks"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden">
      {/* Background Image */}
      <img
        src="/house.jpg"
        alt="Hero House"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="mb-8">
          <span className="inline-flex items-center bg-muted text-foreground text-sm font-medium px-4 py-2 rounded-full">
            Discover your next oasis
          </span>
        </div>

        <h1 className="text-6xl md:text-7xl text-white text-foreground mb-8 leading-tight tracking-tight">
          Smart Realtor
        </h1>

        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed font-light text-white">
          AI-powered property discovery. Build your wealth.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center mb-16">
          <Button 
            size="lg" 
            className="text-lg px-12 py-6 rounded-full font-medium"
            onClick={() => {
              const el = document.getElementById("search");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            Get Started
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg px-12 py-6 rounded-full font-medium"
            onClick={() => setIsDemoOpen(true)}
          >
            Watch Demo
          </Button>
        </div>
      </div>
    </section>


      {/* Search Section */}
      <section id="search" className="py-32 bg-background">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-light text-foreground mb-6 tracking-tight">
              Smart Search
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
              Find exactly what you're looking for with personalized filters.
            </p>
          </div>
          
          <SearchFilters />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-light text-foreground mb-6 tracking-tight">
              Intelligent Tools
            </h2>
            <p className="text-xl text-muted-foreground font-light">
              Property discovery made simple.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <Card className="bg-background border-border shadow-sm hover:shadow-medium transition-all duration-300 rounded-2xl">
              <CardHeader className="text-center pb-6 pt-12">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Brain className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-2xl font-light">Smart Matcher</CardTitle>
              </CardHeader>
              <CardContent className="text-center pb-12">
                <p className="text-muted-foreground font-light leading-relaxed">
                  AI analyzes your preferences to rank properties by compatibility.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-background border-border shadow-sm hover:shadow-medium transition-all duration-300 rounded-2xl">
              <CardHeader className="text-center pb-6 pt-12">
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
                <CardTitle className="text-2xl font-light">AI Realtor</CardTitle>
              </CardHeader>
              <CardContent className="text-center pb-12">
                <p className="text-muted-foreground font-light leading-relaxed">
                  Get instant answers and schedule tours with your virtual realtor.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-background border-border shadow-sm hover:shadow-medium transition-all duration-300 rounded-2xl">
              <CardHeader className="text-center pb-6 pt-12">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="text-2xl font-light">Neighborhood Intel</CardTitle>
              </CardHeader>
              <CardContent className="text-center pb-12">
                <p className="text-muted-foreground font-light leading-relaxed">
                  Personalized livability scores based on your lifestyle factors.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Properties Section */}
      <section className="py-32 bg-background">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-light text-foreground mb-6 tracking-tight">
              Your Matches
            </h2>
            <p className="text-xl text-muted-foreground font-light">
              Properties ranked by compatibility
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockProperties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>

          <div className="text-center mt-16">
            <Button size="lg" className="px-12 py-6 rounded-full font-medium">
              View All Properties
            </Button>
          </div>
        </div>
      </section>
      
      {/* CrewAI Notifications Section */}
      <section className="py-32 bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-950/20 dark:to-purple-950/20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium px-6 py-3 rounded-full mb-8">
              <Sparkles className="w-4 h-4 mr-2" />
              Powered by CrewAI
            </div>
            <h2 className="text-5xl font-light text-foreground mb-6 tracking-tight">
              Never Miss Your Perfect Home
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed">
              Our AI agents work 24/7, analyzing new listings and market data to instantly notify you 
              when properties matching your criteria become available.
            </p>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">Smart Analysis</h3>
              <p className="text-muted-foreground text-sm">
                AI agents analyze listings beyond basic filters
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bell className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">Instant Alerts</h3>
              <p className="text-muted-foreground text-sm">
                Get notified the moment your perfect home hits the market
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">Market Insights</h3>
              <p className="text-muted-foreground text-sm">
                Personalized emails with market context and urgency indicators
              </p>
            </div>
          </div>

          {/* Main notification setup component */}
          <NotificationSetup />
          
          {/* Additional info */}
          <div className="text-center mt-12">
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              Our CrewAI system combines multiple specialized agents: a Market Analyst that understands property trends, 
              a Matching Specialist that considers your lifestyle preferences, and a Communication Expert that crafts 
              personalized notifications just for you.
            </p>
          </div>
        </div>
      </section>
    

      <AIChat />
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </div>
  );
};

export default Index;