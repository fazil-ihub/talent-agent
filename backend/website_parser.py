import requests
from bs4 import BeautifulSoup

def extract_website_content(url: str):
    try:
        res = requests.get(url, timeout=10)
        soup = BeautifulSoup(res.text, "html.parser")

        title = soup.title.text if soup.title else ""
        headings = [h.text for h in soup.find_all(["h1","h2","h3"])][:10]
        paragraphs = [p.text for p in soup.find_all("p")][:10]

        return {
            "title": title,
            "headings": headings,
            "content": " ".join(paragraphs)[:2000]
        }
    except:
        return {"title":"", "headings":[], "content":""}
