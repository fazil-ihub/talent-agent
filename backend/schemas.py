from pydantic import BaseModel
from typing import Optional

class AgentInput(BaseModel):
    website_url: Optional[str] = ""
    product_name: str
    description: str
    problem_statement: str
    campaign_goal: str
    geography: str
    # Optional legacy/internal
    num_companies: int = 7
