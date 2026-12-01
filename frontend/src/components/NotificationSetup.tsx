import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SmartRealtorAPI, NotificationCriteria } from '@/lib/api-client';
import { Bell, Mail, MapPin, Home, DollarSign } from 'lucide-react';

export function NotificationSetup() {
  const [criteria, setCriteria] = useState<NotificationCriteria>({
    email: '',
    maxPrice: undefined,
    preferredLocations: [],
    minBedrooms: undefined,
    keywords: []
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [locationInput, setLocationInput] = useState('');
  const [keywordInput, setKeywordInput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await SmartRealtorAPI.subscribeToNotifications(criteria);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Failed to set up notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const addLocation = () => {
    if (locationInput.trim() && !criteria.preferredLocations?.includes(locationInput.trim())) {
      setCriteria({
        ...criteria,
        preferredLocations: [...(criteria.preferredLocations || []), locationInput.trim()]
      });
      setLocationInput('');
    }
  };

  const addKeyword = () => {
    if (keywordInput.trim() && !criteria.keywords?.includes(keywordInput.trim())) {
      setCriteria({
        ...criteria,
        keywords: [...(criteria.keywords || []), keywordInput.trim()]
      });
      setKeywordInput('');
    }
  };

  const removeLocation = (location: string) => {
    setCriteria({
      ...criteria,
      preferredLocations: criteria.preferredLocations?.filter(l => l !== location)
    });
  };

  const removeKeyword = (keyword: string) => {
    setCriteria({
      ...criteria,
      keywords: criteria.keywords?.filter(k => k !== keyword)
    });
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <Bell className="h-6 w-6 text-blue-600" />
          </div>
        </div>
        <CardTitle className="text-2xl">Smart Property Alerts</CardTitle>
        <CardDescription>
          Get AI-powered notifications when properties matching your criteria hit the market
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              value={criteria.email}
              onChange={(e) => setCriteria({...criteria, email: e.target.value})}
              placeholder="your.email@example.com"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="maxPrice" className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Maximum Price
              </Label>
              <Input
                id="maxPrice"
                type="number"
                value={criteria.maxPrice || ''}
                onChange={(e) => setCriteria({...criteria, maxPrice: Number(e.target.value)})}
                placeholder="500000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="minBedrooms" className="flex items-center gap-2">
                <Home className="h-4 w-4" />
                Minimum Bedrooms
              </Label>
              <Input
                id="minBedrooms"
                type="number"
                value={criteria.minBedrooms || ''}
                onChange={(e) => setCriteria({...criteria, minBedrooms: Number(e.target.value)})}
                placeholder="2"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Preferred Locations
            </Label>
            <div className="flex gap-2">
              <Input
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
                placeholder="Add a location..."
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addLocation())}
              />
              <Button type="button" onClick={addLocation} variant="outline">
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {criteria.preferredLocations?.map((location) => (
                <Badge key={location} variant="secondary" className="cursor-pointer" 
                       onClick={() => removeLocation(location)}>
                  {location} ×
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Keywords (amenities, features, etc.)</Label>
            <div className="flex gap-2">
              <Input
                value={keywordInput}
                onChange={(e) => setKeywordInput(e.target.value)}
                placeholder="modern, pool, garage..."
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyword())}
              />
              <Button type="button" onClick={addKeyword} variant="outline">
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {criteria.keywords?.map((keyword) => (
                <Badge key={keyword} variant="outline" className="cursor-pointer"
                       onClick={() => removeKeyword(keyword)}>
                  {keyword} ×
                </Badge>
              ))}
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            disabled={loading}
            size="lg"
          >
            {loading ? 'Setting Up...' : 'Activate Smart Notifications'}
            <Bell className="ml-2 h-4 w-4" />
          </Button>

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-md">
              ✅ Smart notifications activated! You'll receive AI-powered alerts when perfect matches are found.
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}