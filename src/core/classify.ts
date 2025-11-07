import { LLMClient } from "../llm/LLMClient";
import { EmailItem, ClassifyResult } from "../types";
import { CLASSIFY_HINT, TOPICS } from "./topics";

export async function classifyItem(llm: LLMClient, item: EmailItem): Promise<ClassifyResult> {
    const subject = (item.subject || "").trim();
    const body = (item.body || "").trim();
    if (!subject && !body) return { id: item.id, error: "empty_input" };

    const prompt = `You are a strict classifier.\n${CLASSIFY_HINT}\n\nEmail:\n"""\n${subject}\n\n${body}\n"""\n\nRespond with JSON only.`;

    const raw = await llm.complete(prompt);

    let arr: unknown = [];
    try {
        arr = JSON.parse(raw);
    } catch {
        const match = raw.match(/\[[\s\S]*\]/);
        if (match) {
            try { arr = JSON.parse(match[0]); } catch { arr = []; }
        }
    }

    const allowed = new Set<string>(TOPICS as unknown as string[]);
    const topics = Array.isArray(arr)
        ? Array.from(new Set(arr.filter((x): x is string => typeof x === "string").map(x => x.toLowerCase()).filter(x => allowed.has(x))))
        : [];

    return { id: item.id, topics };
}
