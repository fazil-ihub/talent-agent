import requests
import os

def ask_groq(prompt):
    GROQ_API_KEY = os.getenv("GROQ_API_KEY")
    url = "https://api.groq.com/openai/v1/chat/completions"

    headers = {
        "Authorization": f"Bearer {GROQ_API_KEY}",
        "Content-Type": "application/json"
    }

    payload = {
        "model": "llama-3.3-70b-versatile",
        "messages":[
            {"role":"user","content":prompt}
        ]
    }

    try:
        r = requests.post(url, json=payload, headers=headers)
        r.raise_for_status()
        data = r.json()
        
        if "choices" not in data:
            print(f"GROQ ERROR: {data}")
            return "Error: Could not generate response. Check API key."

        return data["choices"][0]["message"]["content"]
    except Exception as e:
        print(f"GROQ REQUEST FAILED: {e}")
        return "Error: Groq API request failed."
