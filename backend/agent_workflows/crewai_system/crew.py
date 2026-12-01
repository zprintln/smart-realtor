from crewai import Agent, Task, Crew, Process
from .tools import ListingAnalyzerTool, CriteriaMatchingTool, SmartEmailTool
import json

class NotificationCrew:
    def __init__(self):
        self.setup_agents_and_tools()
    
    def setup_agents_and_tools(self):
        # Initialize tools
        self.analyzer_tool = ListingAnalyzerTool()
        self.matcher_tool = CriteriaMatchingTool()
        self.email_tool = SmartEmailTool()
        
        # Create agents
        self.analyzer_agent = Agent(
            role='Real Estate AI Analyst',
            goal='Analyze property listings to understand their key features and market positioning',
            backstory='''You are an advanced AI real estate analyst with access to 
            comprehensive market data. You can quickly identify what makes a property 
            special and who would be most interested in it.''',
            tools=[self.analyzer_tool],
            verbose=True
        )
        
        self.matcher_agent = Agent(
            role='Smart Matching Specialist',
            goal='Use AI to intelligently match properties with buyer preferences',
            backstory='''You are an expert at understanding subtle buyer preferences 
            and finding properties that exceed their expectations. You consider both 
            explicit criteria and implicit needs.''',
            tools=[self.matcher_tool],
            verbose=True
        )
        
        self.communication_agent = Agent(
            role='Personalized Communication Expert',
            goal='Create highly personalized, compelling property notifications',
            backstory='''You craft real estate communications that feel personal and 
            relevant. You know how to highlight the aspects of a property that will 
            most excite each specific buyer.''',
            tools=[self.email_tool],
            verbose=True
        )
    
    def process_single_listing(self, listing: dict, user_criteria: list) -> dict:
        """Process a single new listing against all user criteria"""
        
        # Task 1: Analyze the listing
        analysis_task = Task(
            description=f'Analyze this property listing to understand its key features: {json.dumps(listing)}',
            agent=self.analyzer_agent,
            expected_output='Detailed JSON analysis of the property features and target buyer profile'
        )
        
        # Task 2: Match against criteria
        matching_task = Task(
            description=f'Match the analyzed listing against these user criteria: {json.dumps(user_criteria)}',
            agent=self.matcher_agent,
            expected_output='JSON list of high-quality matches with scores and reasoning',
            context=[analysis_task]
        )
        
        # Task 3: Send notifications
        notification_task = Task(
            description='Send personalized email notifications to matched users',
            agent=self.communication_agent,
            expected_output='Confirmation of sent notifications with count',
            context=[matching_task]
        )
        
        # Create and run crew
        crew = Crew(
            agents=[self.analyzer_agent, self.matcher_agent, self.communication_agent],
            tasks=[analysis_task, matching_task, notification_task],
            process=Process.sequential,
            verbose=True
        )
        
        result = crew.kickoff()
        return {"status": "completed", "result": str(result)}
    
    def run_notification_cycle(self, listings: list, criteria: list) -> dict:
        """Run full notification cycle for all unprocessed listings"""
        processed_count = 0
        
        for listing in listings:
            if not listing.get('processed', False):
                self.process_single_listing(listing, criteria)
                listing['processed'] = True
                processed_count += 1
        
        return {"processed_listings": processed_count}