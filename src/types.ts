export type EmailItem = {
    id: number | string;
    subject?: string | null;
    body?: string | null;
};

export type ClassifyResult = { id: EmailItem["id"]; topics?: string[]; error?: string };
export type SummarizeResult = { id: EmailItem["id"]; summary?: string; error?: string };
