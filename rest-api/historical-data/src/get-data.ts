import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import yahooFinance from "yahoo-finance2";

export const lambdaHandler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    try {
        const query = event.queryStringParameters || {};

        const symbol = query.symbol;
        const frequency = (query.frequency as "1d" | "1wk" | "1mo") || "1d";

        if (!symbol) throw new Error("stock symbol required");

        let startDate: Date;
        let endDate: Date;

        if (query.startdate && query.enddate) {
            startDate = new Date(query.startdate);
            endDate = new Date(query.enddate);
        } else {
            endDate = new Date();
            startDate = new Date();
            startDate.setMonth(startDate.getMonth() - 2); // last 2 months
        }

        const data = await yahooFinance.historical(symbol, {
            period1: startDate,
            period2: endDate,
            interval: frequency,
        });

        return {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                symbol,
                frequency,
                startDate,
                endDate,
                historicalData: data,
            }),
        };
    } catch (err: any) {
        console.error(err);
        return {
            statusCode: 500,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ error: (err as Error).message }),
        };
    }
};
