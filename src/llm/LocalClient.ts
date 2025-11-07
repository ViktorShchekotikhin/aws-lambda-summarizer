import { LLMClient } from "./LLMClient";

export class LocalClient extends LLMClient {
    async complete(prompt: string): Promise<string> {
        const text = this.extractEmail(prompt);
        const classify = /You are a strict classifier\./i.test(prompt);

        if (classify) {
            const topics = this.classify(text);
            return JSON.stringify(topics);
        }
        return this.summarize(text);
    }

    private extractEmail(prompt: string): string {
        const m = prompt.match(/Email:\n\"\"\"([\s\S]*?)\"\"\"/);
        return (m?.[1] ?? prompt).trim();
    }

    private classify(text: string): string[] {
        const t = text.toLowerCase();
        const topics = new Set<string>();

        const addIf = (condition: boolean, tag: string) => {
            if (condition) topics.add(tag);
        };

        addIf(/invoice|billing|payment|overdue|refund|receipt|price|quote/.test(t), "finance");
        addIf(/deploy|api|bug|server|database|engineering|sync|release|build|error/.test(t), "technical");
        addIf(/retreat|vacation|benefit|policy|hiring|payroll|hr|offsite/.test(t), "hr");
        addIf(/campaign|brand|marketing|promo|newsletter|social/.test(t), "marketing");
        addIf(/support|ticket|issue|helpdesk|incident/.test(t), "support");
        addIf(/lead|demo|pricing|sales|prospect|contract/.test(t), "sales");
        addIf(/ops|outage|maintenance|sla|uptime/.test(t), "ops");
        addIf(/legal|nda|terms|license|agreement/.test(t), "legal");

        return Array.from(topics);
    }

    private summarize(text: string): string {
        const trimmed = text.replace(/\s+/g, " ").trim();
        if (!trimmed) return "";

        const [firstLine, ...rest] = trimmed.split(/\n+/);
        const body = rest.join(" ").trim();

        const firstSentence = (s: string) => (s.match(/[^.!?]+[.!?]/)?.[0] || s).trim();

        let s1 = firstSentence(firstLine);
        if (!s1 && body) s1 = firstSentence(body);

        let s2 = "";
        if (body) {
            const remaining = body.slice(s1.length + 1).trim();
            s2 = firstSentence(remaining);
        }

        const summary = [s1, s2].filter(Boolean).join(" ");
        return summary || firstLine;
    }
}
