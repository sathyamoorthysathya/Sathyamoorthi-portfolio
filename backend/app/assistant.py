"""Lightweight portfolio Q&A knowledge base for FastAPI."""

PROFILE = {
    "name": "Sathyamoorthi V",
    "title": "AI Engineer & Full Stack Developer",
    "experience_years": 1.5,
    "location": "Chennai, Tamil Nadu, India",
    "email": "sathyamoorthysathya832@gmail.com",
    "phone": "+91 9361679602",
    "github": "https://github.com/sathyamoorthysathya",
    "linkedin": "https://www.linkedin.com/in/sathyamoorthi-v-084539277",
}


def answer_question(question: str) -> str:
    q = question.lower().strip()
    if not q:
        return "Ask about experience, skills, projects, or contact details."

    if "experience" in q or "years" in q:
        return (
            f"{PROFILE['name']} has {PROFILE['experience_years']} years of "
            "professional experience building production AI and full-stack systems."
        )

    if "contact" in q or "email" in q or "hire" in q:
        return (
            f"Email: {PROFILE['email']}\n"
            f"Phone: {PROFILE['phone']}\n"
            f"LinkedIn: {PROFILE['linkedin']}\n"
            f"GitHub: {PROFILE['github']}"
        )

    if "project" in q or "rag" in q or "document" in q or "tax" in q:
        return (
            "Featured projects: Enterprise AI Tax & Compliance Platform, "
            "Document Intelligence (vector-less RAG / PageIndex), and Enterprise RAG Chatbot."
        )

    if "skill" in q or "stack" in q:
        return (
            "Core stack: Python, FastAPI, React, TypeScript, Next.js, PostgreSQL, "
            "AWS, Docker, LLMs, RAG, agents, evaluation."
        )

    return (
        f"{PROFILE['name']} is an {PROFILE['title']} based in {PROFILE['location']}. "
        "Ask about projects, skills, experience, or contact."
    )
