import { AI_KNOWLEDGE, PROJECTS, SITE, SKILL_CATEGORIES } from "@/data/site";

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function normalize(text: string) {
  return text.toLowerCase().trim();
}

export function answerPortfolioQuestion(question: string): string {
  const q = normalize(question);

  if (!q) {
    return "Ask me anything about Sathyamoorthi's experience, skills, projects, or how to get in touch.";
  }

  const faqHit = AI_KNOWLEDGE.faq.find(
    (item) =>
      normalize(item.q).includes(q) ||
      q.includes(normalize(item.q).slice(0, 18)) ||
      (q.includes("experience") && item.q.includes("experience")) ||
      (q.includes("based") && item.q.includes("based")) ||
      (q.includes("role") && item.q.includes("roles"))
  );
  if (faqHit) return faqHit.a;

  if (q.includes("resume") || q.includes("cv")) {
    return `You can download the resume here: ${SITE.resumeUrl}`;
  }

  if (q.includes("email") || q.includes("contact") || q.includes("hire")) {
    return `Best ways to reach Sathyamoorthi:\n• Email: ${SITE.email}\n• Phone: ${SITE.phone}\n• LinkedIn: ${SITE.linkedinUrl}\n• GitHub: ${SITE.githubUrl}`;
  }

  if (q.includes("skill") || q.includes("stack") || q.includes("tech")) {
    const flat = SKILL_CATEGORIES.map(
      (c) => `${c.title}: ${c.skills.slice(0, 8).join(", ")}`
    ).join("\n");
    return `Core strengths and stack:\n${AI_KNOWLEDGE.stackSummary}\n\n${flat}`;
  }

  if (
    q.includes("project") ||
    q.includes("rag") ||
    q.includes("tax") ||
    q.includes("document") ||
    q.includes("chatbot")
  ) {
    const matched =
      PROJECTS.find((p) =>
        normalize(`${p.title} ${p.tagline} ${p.solution}`).includes(
          q.replace(/project|about|tell|me|your/g, "").trim()
        )
      ) ||
      PROJECTS.find(
        (p) =>
          (q.includes("tax") && p.slug.includes("tax")) ||
          (q.includes("document") && p.slug.includes("document")) ||
          (q.includes("chatbot") && p.slug.includes("chatbot")) ||
          (q.includes("rag") && p.category === "RAG")
      );

    if (matched) {
      return `${matched.title}\n\n${matched.solution}\n\nImpact: ${matched.impact.join(
        "; "
      )}\nStack: ${matched.stack.join(", ")}`;
    }

    return PROJECTS.map(
      (p, i) => `${i + 1}. ${p.title} — ${p.tagline}`
    ).join("\n");
  }

  if (q.includes("agent") || q.includes("mcp") || q.includes("llm")) {
    return "Sathyamoorthi works with LLMs, tool calling, structured outputs, AI agents, multi-agent systems, MCP-style tooling, RAG, GraphRAG, and evaluation loops for production reliability.";
  }

  if (q.includes("recommend") || q.includes("fit") || q.includes("interview")) {
    return "Strong fit for AI Engineer / Full Stack roles involving RAG platforms, document intelligence, FastAPI backends, and React interfaces. Interview tip: ask about citation grounding, evaluation metrics, and latency trade-offs in his tax/compliance and document intelligence projects.";
  }

  if (q.includes("who") || q.includes("about") || q.includes("yourself")) {
    return `${AI_KNOWLEDGE.identity}\n\nStrengths:\n• ${AI_KNOWLEDGE.strengths.join(
      "\n• "
    )}`;
  }

  return `${AI_KNOWLEDGE.identity}\n\nTry asking about projects, skills, experience, resume, or contact. Example: "Tell me about the document intelligence platform."`;
}
