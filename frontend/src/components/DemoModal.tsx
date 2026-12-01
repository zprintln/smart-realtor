import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { 
  Brain, 
  MessageSquare, 
  BarChart3, 
  Play, 
  CheckCircle, 
  TrendingUp,
  MapPin,
  Home,
  Users,
  Star
} from "lucide-react";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const demoSteps = [
    {
      title: "AI Analyzes Your Preferences",
      icon: Brain,
      description: "Our AI learns your lifestyle, budget, and must-haves",
      progress: 25,
      details: [
        "Budget: $400K - $600K",
        "Lifestyle: Family-oriented",
        "Commute: < 30 min to downtown",
        "Must-haves: Good schools, low crime"
      ]
    },
    {
      title: "Smart Property Matching",
      icon: Home,
      description: "Properties are ranked by personalized compatibility scores",
      progress: 50,
      details: [
        "123 Oak Street: 94% match",
        "Perfect school district ✓",
        "25-min commute ✓",
        "Family neighborhood ✓"
      ]
    },
    {
      title: "Neighborhood Intelligence",
      icon: BarChart3,
      description: "Get personalized livability insights for each area",
      progress: 75,
      details: [
        "School Rating: 9.2/10",
        "Safety Score: 8.8/10",
        "Family Friendliness: 9.5/10",
        "Property Value Trend: +12%"
      ]
    },
    {
      title: "AI Realtor Assistance",
      icon: MessageSquare,
      description: "Get instant help, schedule tours, and expert guidance 24/7",
      progress: 100,
      details: [
        "Tour scheduled for Saturday 2PM",
        "Market analysis prepared",
        "Financing options ready",
        "Negotiation strategy planned"
      ]
    }
  ];

  const startDemo = () => {
    setIsPlaying(true);
    setCurrentStep(0);
    
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= demoSteps.length - 1) {
          clearInterval(interval);
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2000);
  };

  const currentStepData = demoSteps[currentStep];
  const IconComponent = currentStepData.icon;

  return (
    <Dialog open={isOpen} onOpenChange={() => onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center">
            See How Our Smart Realtor Works
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Demo Controls */}
          <div className="text-center">
            {!isPlaying && currentStep === 0 ? (
              <Button onClick={startDemo} variant="hero" size="lg" className="gap-2">
                <Play className="h-5 w-5" />
                Start Demo
              </Button>
            ) : (
              <div className="space-y-4">
                <Progress value={currentStepData.progress} className="w-full" />
                <p className="text-sm text-muted-foreground">
                  Step {currentStep + 1} of {demoSteps.length}
                </p>
              </div>
            )}
          </div>

          {/* Current Step Display */}
          {(isPlaying || currentStep > 0) && (
            <Card className="bg-gradient-card backdrop-blur-sm border-white/20">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl">{currentStepData.title}</CardTitle>
                <p className="text-muted-foreground">{currentStepData.description}</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentStepData.details.map((detail, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg animate-fade-in"
                      style={{ animationDelay: `${index * 200}ms` }}
                    >
                      <CheckCircle className="h-4 w-4 text-secondary flex-shrink-0" />
                      <span className="text-sm">{detail}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Demo Property Example */}
          {currentStep >= 1 && (
            <Card className="bg-gradient-card backdrop-blur-sm border-white/20 animate-scale-in">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold">$485,000</h3>
                    <p className="text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      123 Oak Street, Downtown
                    </p>
                  </div>
                  <Badge className="bg-secondary text-secondary-foreground font-semibold">
                    94% Match
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground mb-4">
                  <div>3 beds</div>
                  <div>2 baths</div>
                  <div>1,850 sqft</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">Great Schools</Badge>
                  <Badge variant="outline">Low Crime</Badge>
                  <Badge variant="outline">Rising Values</Badge>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Feature Overview */}
          {currentStep === demoSteps.length - 1 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
              <Card className="text-center p-4">
                <Brain className="h-8 w-8 text-primary mx-auto mb-2" />
                <h4 className="font-semibold mb-1">Smart Matching</h4>
                <p className="text-xs text-muted-foreground">94% accuracy rate</p>
              </Card>
              <Card className="text-center p-4">
                <BarChart3 className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h4 className="font-semibold mb-1">Live Insights</h4>
                <p className="text-xs text-muted-foreground">Real-time data</p>
              </Card>
              <Card className="text-center p-4">
                <MessageSquare className="h-8 w-8 text-accent mx-auto mb-2" />
                <h4 className="font-semibold mb-1">24/7 AI Support</h4>
                <p className="text-xs text-muted-foreground">Instant assistance</p>
              </Card>
            </div>
          )}

          {/* CTA */}
          {currentStep === demoSteps.length - 1 && (
            <div className="text-center pt-4 animate-fade-in">
              <Button variant="premium" size="lg" onClick={onClose}>
                Start Your Smart Search Now
              </Button>
              <p className="text-sm text-muted-foreground mt-2">
                Join 10,000+ happy homebuyers
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}