import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { makeClient } from "./config";
import { processBatch } from "./core/processBatch";

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    try {
        const modeParam = event.queryStringParameters?.mode || "classify";
        const mode = (modeParam as any) as "classify" | "summarize";

        const bodyStr = typeof event.body === "string" ? event.body : JSON.stringify(event.body);
        const items = JSON.parse(bodyStr || "[]");

        const llm = makeClient();
        const result = await processBatch(llm, items, mode);

        return {
            statusCode: 200,
            headers: { "content-type": "application/json" },
            body: JSON.stringify(result),
        };
    } catch (err: any) {
        return {
            statusCode: 500,
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ error: "internal_error", message: err?.message || String(err) }),
        };
    }
};
