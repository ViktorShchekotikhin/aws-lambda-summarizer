import { LLMClient } from "./LLMClient";

export class OpenAIClient extends LLMClient {
    constructor(private apiKey: string, private model = process.env.OPENAI_MODEL || "gpt-4o-mini") {
        super();
        if (!apiKey) throw new Error("OPENAI_API_KEY is required when BACKEND=openai");
    }
    async complete(prompt: string): Promise<string> {
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${this.apiKey}`,
            },
            body: JSON.stringify({
                model: this.model,
                messages: [{ role: "user", content: prompt }],
                temperature: 0,
            }),
        });
        if (!res.ok) {
            const msg = await res.text();
            throw new Error(`OpenAI error: ${res.status} ${msg}`);
        }
        const data = await res.json();
        const text: string = data.choices?.[0]?.message?.content ?? "";
        return text;
    }
}
