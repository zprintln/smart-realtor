from crewai.tools import BaseTool
import json
from typing import List, Dict, Any
import sendgrid
from sendgrid.helpers.mail import Mail
import os

class ListingAnalyzerTool(BaseTool):
    name: str = "listing_analyzer"
    description: str = "Analyze property listings to extract key features and market positioning"
    
    def _run(self, listing_data: str) -> str:
        try:
            listing = json.loads(listing_data)
            
            # Analyze key features
            analysis = {
                "price_analysis": self._analyze_price(listing),
                "location_score": self._analyze_location(listing),
                "property_highlights": self._extract_highlights(listing),
                "target_buyer_profile": self._identify_target_buyers(listing)
            }
            
            return json.dumps(analysis, indent=2)
        except Exception as e:
            return f"Error analyzing listing: {str(e)}"
    
    def _analyze_price(self, listing: Dict) -> Dict:
        price = listing.get('price', 0)
        return {
            "price_tier": "luxury" if price > 1000000 else "mid-range" if price > 500000 else "affordable",
            "price_per_sqft": price / listing.get('square_feet', 1) if listing.get('square_feet') else None
        }
    
    def _analyze_location(self, listing: Dict) -> str:
        location = listing.get('location', '').lower()
        if 'downtown' in location or 'city' in location:
            return "urban"
        elif 'suburb' in location:
            return "suburban" 
        else:
            return "other"
    
    def _extract_highlights(self, listing: Dict) -> List[str]:
        description = listing.get('description', '').lower()
        highlights = []
        
        keywords = {
            'modern': ['modern', 'contemporary', 'updated', 'renovated'],
            'luxury': ['luxury', 'premium', 'high-end', 'upscale'],
            'family': ['family', 'spacious', 'yard', 'garage'],
            'investment': ['investment', 'rental', 'income', 'roi']
        }
        
        for category, words in keywords.items():
            if any(word in description for word in words):
                highlights.append(category)
        
        return highlights
    
    def _identify_target_buyers(self, listing: Dict) -> List[str]:
        bedrooms = listing.get('bedrooms', 0)
        price = listing.get('price', 0)
        
        targets = []
        if bedrooms >= 3:
            targets.append("families")
        if bedrooms <= 2 and price < 600000:
            targets.append("first_time_buyers")
        if price > 800000:
            targets.append("luxury_buyers")
        if bedrooms == 1:
            targets.append("investors")
            
        return targets

class CriteriaMatchingTool(BaseTool):
    name: str = "criteria_matcher"
    description: str = "Match analyzed listings against user criteria with intelligent scoring"
    
    def _run(self, listing_analysis: str, user_criteria: str) -> str:
        try:
            analysis = json.loads(listing_analysis)
            criteria_list = json.loads(user_criteria)
            
            matches = []
            for criteria in criteria_list:
                match_result = self._evaluate_match(analysis, criteria)
                if match_result['score'] > 0.7:
                    matches.append(match_result)
            
            return json.dumps(matches, indent=2)
        except Exception as e:
            return f"Error matching criteria: {str(e)}"
    
    def _evaluate_match(self, analysis: Dict, criteria: Dict) -> Dict:
        score = 0.0
        reasons = []
        
        # Price matching
        listing_price = analysis.get('original_listing', {}).get('price', 0)
        if criteria.get('max_price') and listing_price <= criteria['max_price']:
            score += 0.3
            reasons.append(f"Within budget (${listing_price:,})")
        
        # Add other matching logic...
        
        return {
            'user_email': criteria['email'],
            'score': score,
            'reasons': reasons,
            'listing': analysis.get('original_listing'),
            'analysis': analysis
        }

class SmartEmailTool(BaseTool):
    name: str = "smart_email_sender"
    description: str = "Send intelligent, personalized property notifications"
    
    def __init__(self):
        super().__init__()
        self.sendgrid_api_key = os.getenv('SENDGRID_API_KEY')
        self.sg = sendgrid.SendGridAPIClient(api_key=self.sendgrid_api_key)
    
    def _run(self, matches_data: str) -> str:
        try:
            matches = json.loads(matches_data)
            sent_count = 0
            
            for match in matches:
                if self._send_smart_notification(match):
                    sent_count += 1
            
            return f"Sent {sent_count} intelligent notifications"
        except Exception as e:
            return f"Error sending notifications: {str(e)}"
    
    def _send_smart_notification(self, match: Dict) -> bool:
        try:
            listing = match['listing']
            analysis = match['analysis']
            reasons = match['reasons']
            
            # Create personalized email content
            subject = f"🎯 Smart Match: {listing['title']} ({int(match['score']*100)}% match)"
            
            html_content = f"""
            <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; background: white;">
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;">
                    <h1 style="color: white; margin: 0; font-size: 28px;">SmartRealtor AI Found Your Match!</h1>
                    <p style="color: #e2e8f0; margin: 10px 0 0 0;">Intelligent property matching powered by AI</p>
                </div>
                
                <div style="padding: 30px;">
                    <h2 style="color: #1e293b; margin-top: 0;">{listing['title']}</h2>
                    
                    <div style="background: #f8fafc; padding: 20px; border-radius: 12px; margin: 20px 0;">
                        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px;">
                            <div><strong>Price:</strong> ${listing['price']:,}</div>
                            <div><strong>Location:</strong> {listing['location']}</div>
                            <div><strong>Bedrooms:</strong> {listing['bedrooms']}</div>
                            <div><strong>Bathrooms:</strong> {listing['bathrooms']}</div>
                        </div>
                    </div>
                    
                    <div style="background: #ecfdf5; border-left: 4px solid #10b981; padding: 20px; margin: 20px 0;">
                        <h3 style="color: #059669; margin-top: 0;">🎯 AI Match Analysis ({int(match['score']*100)}% compatibility)</h3>
                        <ul style="margin: 0; padding-left: 20px;">
                            {''.join(f'<li style="margin: 5px 0;">{reason}</li>' for reason in reasons)}
                        </ul>
                    </div>
                    
                    <div style="margin: 25px 0;">
                        <h4 style="color: #374151;">Property Highlights:</h4>
                        <p style="color: #6b7280; line-height: 1.6;">{listing['description']}</p>
                    </div>
                    
                    <div style="text-align: center; margin: 35px 0;">
                        <a href="https://your-lovable-app.lovable.app/listing/{listing.get('id', '')}" 
                           style="background: #2563eb; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: 600;">
                            View Full Details & Photos
                        </a>
                    </div>
                </div>
                
                <div style="background: #f1f5f9; padding: 20px; text-align: center; border-top: 1px solid #e2e8f0;">
                    <p style="color: #64748b; font-size: 14px; margin: 0;">
                        Powered by SmartRealtor AI | 
                        <a href="#" style="color: #2563eb;">Update Preferences</a> | 
                        <a href="#" style="color: #64748b;">Unsubscribe</a>
                    </p>
                </div>
            </div>
            """
            
            message = Mail(
                from_email='notifications@smartrealtor.ai',
                to_emails=match['user_email'],
                subject=subject,
                html_content=html_content
            )
            
            response = self.sg.send(message)
            return response.status_code == 202
            
        except Exception as e:
            print(f"Failed to send email: {str(e)}")
            return False