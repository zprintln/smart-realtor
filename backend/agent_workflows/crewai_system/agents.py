from crewai import Agent

def create_listing_analyzer_agent():
    return Agent(
        role='Real Estate Market Analyst',
        goal='Analyze new property listings and extract key features that matter to buyers',
        backstory='''You are an experienced real estate analyst with deep knowledge 
        of property markets. You can quickly identify the most important features 
        of a property and understand what different types of buyers are looking for.''',
        verbose=True
    )

def create_criteria_matcher_agent():
    return Agent(
        role='Client Matching Specialist',
        goal='Match property listings with specific buyer criteria and preferences',
        backstory='''You excel at understanding buyer preferences and matching them 
        with suitable properties. You consider not just basic criteria but also 
        lifestyle factors, investment potential, and market timing.''',
        verbose=True
    )

def create_email_specialist_agent():
    return Agent(
        role='Real Estate Communication Expert',
        goal='Create compelling, personalized property notifications',
        backstory='''You are skilled at crafting engaging real estate communications 
        that help buyers make informed decisions quickly. Your messages highlight 
        the most relevant aspects for each specific buyer.''',
        verbose=True
    )