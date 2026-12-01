const API_BASE = process.env.NODE_ENV === 'production' 
  ? '' // Same domain in Lovable
  : 'http://localhost:8000';

export interface NotificationCriteria {
  email: string;
  maxPrice?: number;
  minPrice?: number;
  preferredLocations?: string[];
  minBedrooms?: number;
  maxBedrooms?: number;
  minBathrooms?: number;
  listingType?: string;
  keywords?: string[];
}

export interface Listing {
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  squareFeet?: number;
  listingType: string;
  description: string;
}

export class SmartRealtorAPI {
  static async subscribeToNotifications(criteria: NotificationCriteria) {
    const response = await fetch(`${API_BASE}/api/notifications/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(criteria)
    });
    
    if (!response.ok) {
      throw new Error('Failed to subscribe to notifications');
    }
    
    return response.json();
  }

  static async addListing(listing: Listing) {
    const response = await fetch(`${API_BASE}/api/listings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(listing)
    });
    
    if (!response.ok) {
      throw new Error('Failed to add listing');
    }
    
    return response.json();
  }

  static async triggerNotificationCheck() {
    const response = await fetch(`${API_BASE}/api/notifications/check`, {
      method: 'POST'
    });
    
    if (!response.ok) {
      throw new Error('Failed to trigger notification check');
    }
    
    return response.json();
  }

  static async getUserCriteria(email: string) {
    const response = await fetch(`${API_BASE}/api/notifications/criteria?email=${encodeURIComponent(email)}`);
    
    if (!response.ok) {
      throw new Error('Failed to get user criteria');
    }
    
    return response.json();
  }
}