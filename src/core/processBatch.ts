import { LLMClient } from "../llm/LLMClient";
import { EmailItem, ClassifyResult, SummarizeResult } from "../types";
import { classifyItem } from "./classify";
import { summarizeItem } from "./summarize";
import { logger } from "../utils/logger";

export async function processBatch(
    llm: LLMClient,
    items: EmailItem[],
    mode: "classify" | "summarize"
): Promise<(ClassifyResult | SummarizeResult)[]> {
    const out: (ClassifyResult | SummarizeResult)[] = [];
    for (const it of items) {
        try {
            const res = mode === "classify" ? await classifyItem(llm, it)
                : mode === "summarize" ? await summarizeItem(llm, it)
                    : { id: it.id, error: "invalid_mode" } as any;
            out.push(res);
        } catch (e: any) {
            logger.warn({ err: e, id: it?.id }, "item failed; continuing");
            out.push({ id: it?.id ?? "?", error: "internal_error" } as any);
        }
    }
    return out;
}
