import { LLMClient } from "../llm/LLMClient";
import { EmailItem, SummarizeResult } from "../types";

export async function summarizeItem(llm: LLMClient, item: EmailItem): Promise<SummarizeResult> {
    const subject = (item.subject || "").trim();
    const body = (item.body || "").trim();
    if (!subject && !body) return { id: item.id, error: "empty_input" };

    const prompt = `Summarize the email in 1–2 concise sentences, neutral tone.\nEmail:\n"""\n${subject}\n\n${body}\n"""\nReturn plain text only (no JSON).`;

    const text = await llm.complete(prompt);
    const summary = text.replace(/\s+/g, " ").trim();
    return { id: item.id, summary };
}
