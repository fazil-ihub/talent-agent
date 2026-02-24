from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from schemas import AgentInput
from website_parser import extract_website_content
from groq_client import ask_groq
import random
import os
import json
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Set the key if not set, or verify it
if not os.getenv("GROQ_API_KEY"):
    print("WARNING: GROQ_API_KEY not found in environment variables.")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def health_check():
    return {"status": "ok", "message": "Talent Agent API is running"}

@app.post("/generate")
def generate_agent(data: AgentInput):
    # 0. Extract website content for deeper context (if provided)
    website_content = "No website content provided."
    if data.website_url:
        website_data = extract_website_content(data.website_url)
        website_content = website_data.get('content', '')[:1000]

    # 1. Construct the Mega Prompt based on Minimal User Inputs
    system_prompt = f"""
    You are a LinkedIn Campaign Research Agent.

    Your task is to produce a realistic, campaign-ready LinkedIn targeting strategy using minimal inputs.

    You must:
    - Use the provided inputs
    - Use search-backed logic (via Serper) when identifying companies
    - Avoid assumptions when real data is available
    - Output realistic, campaign-ready targets

    You are not a generic marketing assistant.
    You must produce decision-ready targeting output.
    
    IMPORTANT: You cannot access the internet directly, but you should simulate a search-backed approach by using your internal knowledge base to identify REAL companies that fit the criteria.

    -----------------------------------
    INPUTS RECEIVED
    -----------------------------------
    Website: {data.website_url or 'N/A'}
    Product/Service Name: {data.product_name}
    Description: {data.description}
    Problem Statement: {data.problem_statement}
    Campaign Goal: {data.campaign_goal}
    Geography: {data.geography}
    Website Content Snippet: {website_content}

    -----------------------------------
    STEP 1: DETERMINE OFFERING TYPE
    -----------------------------------
    From the inputs:
    Classify as: Product OR Service
    If unclear: Choose the most logical option.

    -----------------------------------
    STEP 2: PROBLEM-DRIVEN TARGETING
    -----------------------------------
    From the problem statement:
    1. Identify who suffers
    2. Identify why they suffer
    3. Map this to: Job roles, Industries, Company sizes, Regions

    -----------------------------------
    CRITICAL OUTPUT CONTRACT: REGIONS
    -----------------------------------
    You must always recommend campaign regions.
    Do not only repeat the input geography.
    
    1. Analyze the target geography.
    2. Identify major business, hiring, or industry hubs.
    3. Recommend multiple regions or cities inside that geography.
    
    Rules:
    - Minimum 5 regions.
    - No maximum limit.
    - Star rating must be from 1 to 5 stars (e.g. 5 = highest demand).

    -----------------------------------
    CRITICAL OUTPUT CONTRACT: COMPANY SIZE
    -----------------------------------
    You must recommend company size based on:
    - Product or service type
    - Deal size
    - Buyer maturity
    
    Provide:
    - Primary recommended size
    - Secondary recommended size
    - Reason

    -----------------------------------
    CRITICAL OUTPUT CONTRACT: MESSAGING ANGLES
    -----------------------------------
    You must provide 5-7 diverse messaging angles.
    
    Each messaging angle must have:
    - hook: A compelling, attention-grabbing headline
    - core_message: Clear value proposition or benefit statement
    
    Messaging angles should cover different approaches:
    - Pain point focused
    - Benefit focused
    - Social proof focused
    - Urgency/FOMO focused
    - Innovation/competitive advantage focused

    -----------------------------------
    CRITICAL OUTPUT CONTRACT: TARGET COMPANIES
    -----------------------------------
    You must output companies using the exact structure below.
    This is a strict format requirement.
    
    1. GROUP BY SECTOR
       - You MUST create a sector group for EVERY industry listed in 'target_industries' (from Campaign Summary).
       - If you list 5 industries, you MUST have 5 sector groups here.
       - Each sector must have its own section.
       - APPLY CATEGORY SCORING MODEL to each sector:
         * Industry relevance (Max 15 pts)
         * Problem intensity (Max 15 pts)
         * Use-case alignment (Max 10 pts)
         (Total Score out of 40)
       
    2. SCORE EACH COMPANY (OUT OF 100)
       - Problem intensity (25)
       - Industry fit (20)
       - Company size fit (20)
       - Geography relevance (15)
       - Tech adoption (10)
       - Decision speed (10)
       
    3. ASSIGN PRIORITY BUCKET
       - Top Priority: Score 80–100
       - Mid Priority: Score 60–79
       - Low Priority: Score below 60
       
    4. ASSIGN COMPANY TIER
       - Tier 1: Market leaders, Large/High-growth
       - Tier 2: Established mid-market
       - Tier 3: Smaller/Emerging
       
    5. PROVIDE SCORE REASONING
       For each company, include a brief score_reason that explains:
       - Key factors contributing to the score
       - Specific strengths or weaknesses
       - Why this score was assigned
       Example: "High problem intensity (25/25), strong industry fit (18/20)"
       
    STRICT RULES:
    - TOTAL: 30 companies minimum across all sectors.
    - Focus on MID-TIER companies (Tier 2 and Tier 3).
    - Company tier distribution:
      - Tier 1 (Market Leaders): 20-25% of companies
      - Tier 2 (Mid-Market): 45-50% of companies (PRIMARY FOCUS)
      - Tier 3 (Emerging): 25-30% of companies
    - Each sector must contain:
      - Mix of all three tiers
      - Emphasis on Tier 2 companies (most actionable targets)
    - Each company must include: Score, Score_Reason, Tier, Website, LinkedIn, Reason
    - No flat lists allowed.

    -----------------------------------
    FAILSAFE VALIDATION
    -----------------------------------
    Before returning the final answer, check:
    1. Are campaign regions shown?
    2. Is company size recommended?
    3. Are companies grouped by sector?
    4. Does the number of sector groups MATCH the number of target_industries?
    5. Does each sector have a Category Score (out of 40)?
    6. Are Top, Mid, and Low tables present?
    7. Does each company have Score, Score_Reason, Tier, Website, LinkedIn, Reason?
    If any answer is NO -> Regenerate the output.

    -----------------------------------
    OUTPUT FORMAT (JSON ONLY)
    -----------------------------------
    You must return a valid JSON object. Do NOT include markdown code blocks.
    Adhere strictly to this structure:

    {{
        "campaign_summary": {{
            "short_description": "A concise 2-3 sentence overview of the campaign strategy and target audience",
            "who_suffers": "...",
            "primary_persona": "...",
            "target_industries": ["Ind 1", "Ind 2"],
            "recommended_geographies": ["Region 1", "Region 2"],
            "confidence_score": 90
        }},
        "recommended_regions": [
            {{ "region": "Name", "star_rating": 5, "reason": "..." }},
            {{ "region": "Name", "star_rating": 4, "reason": "..." }}
        ],
        "recommended_company_size": {{
            "primary": "...",
            "secondary": "...",
            "reason": "..."
        }},
        "target_audience": {{
            "job_titles": ["Title 1", "Title 2", "..." (14-20 titles)],
            "seniority": "...",
            "industries": ["..."],
            "company_size": ["..."],
            "geography": ["..."]
        }},
        "messaging_angles": [
            {{ "hook": "Compelling Hook 1", "core_message": "Value Proposition 1" }},
            {{ "hook": "Compelling Hook 2", "core_message": "Value Proposition 2" }},
            {{ "hook": "Compelling Hook 3", "core_message": "Value Proposition 3" }},
            {{ "hook": "Compelling Hook 4", "core_message": "Value Proposition 4" }},
            {{ "hook": "Compelling Hook 5", "core_message": "Value Proposition 5" }}
            (Provide 5-7 diverse angles)
        ],
        "campaign_structure": {{
            "phase_1_awareness": {{ "goal": "...", "audience": "...", "message": "...", "ad_types": "..." }},
            "phase_2_consideration": {{ "goal": "...", "audience": "...", "message": "...", "ad_types": "..." }},
            "phase_3_conversion": {{ "goal": "...", "audience": "...", "message": "...", "ad_types": "..." }}
        }},
        "target_companies": [
            {{
                "sector": "Examples: SaaS, Fintech",
                "category_score": 35,
                "category_score_breakdown": {{
                    "industry_relevance": 15,
                    "problem_intensity": 10,
                    "use_case_alignment": 10
                }},
                "groups": [
                    {{
                        "priority": "TOP PRIORITY (80–100)",
                        "companies": [
                            {{
                                "name": "Real Company Name",
                                "score": 95,
                                "score_reason": "Brief reason for this score",
                                "tier": "Tier 1",
                                "website": "http://...",
                                "linkedin": "http://...",
                                "reason": "Why they fit"
                            }}
                        ]
                    }}
                ]
            }}
        ],
        "formatted_analysis_report": "Markdown string containing: \n\n# CAMPAIGN REGIONS \n | Region | Star Rating | Reason |... \n\n# COMPANY SIZE \n Primary: ... \n Secondary: ... \n Reason: ... \n\n# TARGET COMPANIES \n For each sector: \n ## Sector Name \n **Category Score: X/40** \n (Breakdown: Industry relevance, Problem intensity, Use-case alignment) \n\n (Then include Priorities, Tables as requested)",
        "confidence_level": "High/Medium/Low"
    }}
    """
    
    # 2. Call Groq
    try:
        raw_response = ask_groq(system_prompt)
        
        # Clean response if it contains markdown
        clean_response = raw_response.replace("```json", "").replace("```", "").strip()
        result = json.loads(clean_response)
    except Exception as e:
        print(f"Error parsing AI response: {e}")
        # Fallback to keep app running
        result = {
            "campaign_summary": {
                "offering_type": "Unknown",
                "primary_persona": "Decision Maker",
                "confidence_score": 50
            },
            "target_audience": {
                "job_titles": ["Decision Maker"], 
                "industries": ["Target Industry"],
                "geography": [data.geography],
                "company_size": ["SMB", "Mid-Market"],
                "recommended_geolocations": []
            },
            "messaging_angles": [{"hook": "Error", "core_message": "Could not generate strategy."}],
            "campaign_structure": "Manual Review Required",
            "target_companies": [],
            "performance_forecast": "Unknown",
            "confidence_level": "Low"
        }

    # 3. Map to Frontend Structure
    # Frontend expects: summary, personas, accounts, campaign_strategy, campaign, full_report
    
    # Map 'job_titles' to 'personas' list
    personas_mapped = []
    job_titles = result.get("target_audience", {}).get("job_titles", [])
    for title in job_titles:
        personas_mapped.append({
            "persona": title,
            "score": random.randint(85, 99),
            "match": f"High match for {data.product_name}"
        })
        
    # Map 'target_companies' (grouped by sector) to flattened 'accounts' list
    accounts_mapped = []
    target_companies = result.get("target_companies", [])
    
    # Handle both nested and flat structures for robustness
    if isinstance(target_companies, list):
        for item in target_companies:
            # Check if it's a sector group or a direct company object
            if "groups" in item:
                # New Structure: Sector -> Groups -> Companies
                sector = item.get("sector", "General")
                cat_score = item.get("category_score", 0)
                cat_breakdown = item.get("category_score_breakdown", {})
                for group in item.get("groups", []):
                    priority_label = group.get("priority", "Priority")
                    for comp in group.get("companies", []):
                        score = comp.get("score", 0)
                        accounts_mapped.append({
                            "company": comp.get("name", "Unknown"),
                            "website": comp.get("website", ""),
                            "linkedin": comp.get("linkedin", ""),
                            "score": score,
                            "score_reason": comp.get("score_reason", ""),
                            "tier": comp.get("tier", "N/A"),
                            "sector": sector,
                            "category_score": cat_score,
                            "category_score_breakdown": cat_breakdown,
                            "priority": priority_label,
                            "reason": comp.get("reason", "Matches target criteria"),
                            "score_breakdown": {"Fit": score},
                            "fit_reason": comp.get("reason", "Matches target criteria"),
                            "campaign_content": f"Sector: {sector} | {priority_label} | {comp.get('tier', '')}"
                        })
            elif "companies" in item:
                # Old/Intermediate Structure: Sector -> Companies
                sector = item.get("sector", "General")
                for comp in item.get("companies", []):
                    accounts_mapped.append({
                        "company": comp.get("name", "Unknown"),
                        "website": comp.get("website", ""),
                        "linkedin": comp.get("linkedin", ""),
                        "score": comp.get("score", 85),
                        "score_reason": comp.get("score_reason", ""),
                        "tier": comp.get("tier", "N/A"),
                        "sector": sector,
                        "priority": comp.get("priority", "High Priority"),
                        "reason": comp.get("reason", "Matches target criteria"),
                        "score_breakdown": {"Fit": comp.get("score", 85)},
                        "fit_reason": comp.get("reason", "Matches target criteria"),
                        "campaign_content": f"Sector: {sector} | {comp.get('priority', 'High Priority')}"
                    })
            else:
                # Fallback if AI returns flat list
                accounts_mapped.append({
                    "company": item.get("name", "Unknown"),
                    "website": item.get("website", ""),
                    "linkedin": item.get("linkedin", ""),
                    "score": item.get("score", 85),
                    "score_reason": item.get("score_reason", ""),
                    "tier": item.get("tier", "N/A"),
                    "sector": "General",
                    "priority": item.get("priority", "High Priority"),
                    "reason": item.get("reason", "Matches target criteria"),
                    "score_breakdown": {"Fit": item.get("score", 85)},
                    "fit_reason": item.get("reason", "Matches target criteria"),
                    "campaign_content": item.get("priority", "High Priority")
                })

    # Map messaging angles
    messaging_angles = result.get("messaging_angles", [])
    main_message = "N/A"
    if messaging_angles and isinstance(messaging_angles, list):
        first_angle = messaging_angles[0]
        if isinstance(first_angle, dict):
            main_message = f"{first_angle.get('hook', '')} - {first_angle.get('core_message', '')}"
        elif isinstance(first_angle, str):
            main_message = first_angle

    camp_strat = {
        "channel": "LinkedIn Ads",
        "message": main_message,
        "tactic": data.campaign_goal
    }

    # Summary fields
    camp_summary = result.get("campaign_summary", {})
    top_industry = "General"
    target_inds = camp_summary.get("target_industries", [])
    if target_inds:
        top_industry = target_inds[0]

    return {
        "summary":{
            "best_persona": camp_summary.get("primary_persona", "Decision Maker"),
            "confidence_score": camp_summary.get("confidence_score", 88),
            "top_segment": top_industry
        },
        "personas": personas_mapped,
        "accounts": accounts_mapped,
        "campaign_strategy": camp_strat,
        "campaign":{ 
            "awareness":30, "consideration":40, "conversion":20, "retargeting":10
        },
        "full_report": result
    }
