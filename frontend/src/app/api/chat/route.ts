import { NextRequest, NextResponse } from "next/server";
import { answerPortfolioQuestion } from "@/lib/ai-assistant";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = String(body?.message ?? "");
    const answer = answerPortfolioQuestion(message);
    return NextResponse.json({
      answer,
      model: "portfolio-knowledge-assistant",
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: "ok",
    endpoints: {
      chat: "POST /api/chat { message: string }",
    },
  });
}
