export const TOPICS = [
    "finance",
    "technical",
    "hr",
    "marketing",
    "support",
    "sales",
    "ops",
    "legal"
] as const;

export const CLASSIFY_HINT = `Classify the email into zero or more of these topics: ${TOPICS.join(", ")}.\nReturn a JSON array of lowercase strings only, with no commentary.`;
