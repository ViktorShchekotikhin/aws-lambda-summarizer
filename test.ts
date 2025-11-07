import { handler } from "./dist/lambda-handler";

(async () => {
    const event: any = {
        queryStringParameters: { mode: "classify" },
        body: JSON.stringify([{ id: 1, subject: "Invoice", body: "Overdue 7 days" }])
    };
    const res = await handler(event);
    console.log(res);
})();
