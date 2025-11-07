import { readFileSync, writeFileSync } from "fs";
import path from "path";
import minimist from "minimist";
import { z } from "zod";
import { makeClient } from "./config";
import { EmailItem } from "./types";
import { processBatch } from "./core/processBatch";
import { logger } from "./utils/logger";

const args = minimist(process.argv.slice(2));
const inputPath = args.input as string;
const mode = (args.mode as string) as "classify" | "summarize";
const logLevel = (args["log-level"] as string) || process.env.LOG_LEVEL || "INFO";
process.env.LOG_LEVEL = logLevel.toUpperCase();

if (!inputPath) {
    console.error("--input path is required");
    process.exit(1);
}
if (!mode || !["classify", "summarize"].includes(mode)) {
    console.error("--mode must be 'classify' or 'summarize'");
    process.exit(1);
}

const EmailArray = z.array(
    z.object({
        id: z.union([z.number(), z.string()]),
        subject: z.string().optional().nullable(),
        body: z.string().optional().nullable(),
    })
);

(async () => {
    const raw = readFileSync(path.resolve(inputPath), "utf-8");
    const items = EmailArray.parse(JSON.parse(raw)) as EmailItem[];

    const llm = makeClient();
    const result = await processBatch(llm, items, mode);

    const outPath = inputPath.replace(/\.json$/, `.${mode}.out.json`);
    writeFileSync(outPath, JSON.stringify(result, null, 2));
    logger.info({ outPath }, "Wrote output");
})();
