import { LLMClient } from "../llm/LLMClient";
import { LocalClient } from "../llm/LocalClient";
import { OpenAIClient } from "../llm/OpenAIClient";
export function makeClient(): LLMClient {
    const backend = (process.env.BACKEND || "local").toLowerCase();
    switch (backend) {
        case "openai":
            return new OpenAIClient(process.env.OPENAI_API_KEY || "");
        case "local":
        default:
            return new LocalClient();
    }
}
