export abstract class LLMClient {
    abstract complete(prompt: string): Promise<string>;
}
