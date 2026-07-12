from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="Sathyamoorthi Portfolio AI API",
    description="Optional FastAPI backend for portfolio AI assistant, resume Q&A, and recommendations.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=2000)


class ChatResponse(BaseModel):
    answer: str
    intent: str


KNOWLEDGE = {
    "identity": (
        "Sathyamoorthi V is an AI Engineer and Full Stack Developer based in "
        "Chennai with 1.5 years of experience building production AI systems."
    ),
    "stack": "Python, FastAPI, React, TypeScript, Next.js, PostgreSQL, AWS, Docker, LLMs, RAG, Agents",
    "projects": [
        "Enterprise AI Platform for Tax & Compliance",
        "Enterprise AI Document Intelligence Platform (Vector-less RAG / PageIndex)",
        "Enterprise RAG Chatbot",
    ],
}


def classify_intent(message: str) -> str:
    q = message.lower()
    if any(k in q for k in ("resume", "cv")):
        return "resume"
    if any(k in q for k in ("project", "rag", "tax", "document")):
        return "projects"
    if any(k in q for k in ("skill", "stack", "tech")):
        return "skills"
    if any(k in q for k in ("contact", "hire", "email")):
        return "contact"
    return "general"


def answer(message: str) -> str:
    intent = classify_intent(message)
    if intent == "resume":
        return (
            "Resume is available on the portfolio Hire/Resume actions. "
            "Highlight production RAG, FastAPI, and enterprise AI platforms."
        )
    if intent == "projects":
        return "Featured projects: " + "; ".join(KNOWLEDGE["projects"])
    if intent == "skills":
        return f"Core stack: {KNOWLEDGE['stack']}"
    if intent == "contact":
        return (
            "Contact via sathyamoorthysathya832@gmail.com, LinkedIn, or the portfolio form."
        )
    return KNOWLEDGE["identity"]


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/chat", response_model=ChatResponse)
def chat(payload: ChatRequest):
    intent = classify_intent(payload.message)
    return ChatResponse(answer=answer(payload.message), intent=intent)


@app.get("/recommend/skills")
def recommend_skills(role: str = "AI Engineer"):
    base = ["Python", "FastAPI", "RAG", "LLMs", "React", "TypeScript", "PostgreSQL"]
    if "agent" in role.lower():
        base.extend(["Tool Calling", "MCP", "Multi-Agent Systems", "Evaluation"])
    return {"role": role, "recommended_skills": base}
