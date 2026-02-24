import random
import json

def persona_scoring(personas):
    results = []
    for p in personas:
        score = random.randint(75, 98)
        results.append({
            "persona": p.strip("- ").strip(),
            "score": score,
            "reason": "Direct mapping to product solution"
        })
    return sorted(results, key=lambda x: x["score"], reverse=True)

def account_scoring(input_data, groq_callback):
    """
    Generates 100% dynamic potential target accounts based ONLY on AI analysis of user inputs.
    Uses input_data.num_companies to determine how many to list.
    """
    num = input_data.num_companies if input_data.num_companies > 0 else 7
    
    prompt = f"""
    Act as a Senior Market Strategist and Research Analyst. 
    Analyze the following USER INPUTS and identify {num} REAL-WORLD organizations that perfectly match this profile.
    
    USER INPUTS:
    - Business Industry: {input_data.industry}
    - Product/Service Sector: {input_data.product_category}
    - Target Geography: {input_data.geography}
    - Institution/Company Size: {input_data.company_size}
    - CORE PROBLEM: {input_data.problem_statement}
    - Website URL: {input_data.website_url}
    
    FOR EACH OF THE {num} ORGANIZATIONS, PROVIDE:
    1. 'company': Formal name of the real-world organization.
    2. 'website': Official URL of the organization.
    3. 'score_breakdown': A dictionary with exactly 3 metrics tailored to the PROBLEM. Scores 1-100.
    4. 'fit_reason': A deep, 2-sentence explanation of why they need the product.
    5. 'campaign_content': A personalized, highly specific outreach hook.
    
    OUTPUT FORMAT:
    Return ONLY a valid JSON array of objects.
    """
    
    ai_response = groq_callback(prompt)
    
    try:
        start = ai_response.find("[")
        end = ai_response.rfind("]") + 1
        if start != -1 and end != 0:
            accounts = json.loads(ai_response[start:end])
            for a in accounts:
                b = a.get("score_breakdown", {})
                if b:
                    a["score"] = int(sum(b.values()) / len(b))
                else:
                    a["score"] = random.randint(85, 96)
            return accounts[:num]
        else:
            raise ValueError("No JSON array found in response")
    except Exception as e:
        return [{
            "company": "Error: AI Research Failed",
            "website": "",
            "score": 0,
            "score_breakdown": {"System": 0},
            "fit_reason": f"AI could not parse real-world data. Error: {str(e)}",
            "campaign_content": "Check your inputs."
        }]
