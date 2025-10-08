import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { z } from "zod";
import jwt from "jsonwebtoken";
import { randomUUID } from "crypto";
import yahooFinance from "yahoo-finance2";

const client = new DynamoDBClient({});
const ddbDocClient = DynamoDBDocumentClient.from(client);

const tableName = process.env.DeepDreamerUserTable;
const jwtSecret = process.env.JWT_SECRET;

const tokenPayloadSchema = z.object({
    email: z.email("Invalid email format in token"),
});

const orderSchema = z.object({
    symbol: z.string(),
    quantity: z.number().positive(),
    action: z.enum(["buy", "sell"]),
    orderType: z.enum(["ims", "regular"]),
});

interface Position {
    positionId: string;
    symbol: string;
    orderType: "ims" | "regular";
    action: "buy" | "sell";
    quantity: number;
    price: number;
    status: "open" | "closed";
    timestamp: string;
    closePrice?: number;
    pnl?: number;
    currentPrice?: number;
}

export const lambdaHandler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    try {
        if (!tableName || !jwtSecret) throw new Error("Server configuration error");

        const authHeader = event.headers.authorization || event.headers.Authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return {
                statusCode: 401,
                headers: { "Access-Control-Allow-Origin": "*" },
                body: JSON.stringify({ message: "Authorization header is missing or malformed." }),
            };
        }

        const token = authHeader.split(" ")[1];
        const decodedPayload = jwt.verify(token, jwtSecret);
        const { email } = tokenPayloadSchema.parse(decodedPayload);

        // Parse incoming order
        if (!event.body) throw new Error("Missing body");
        const order = orderSchema.parse(JSON.parse(event.body));

        const quote = await yahooFinance.quote(order.symbol);
        const currentPrice = quote.regularMarketPrice;
        if (!currentPrice || typeof currentPrice !== "number") {
            throw new Error(`Unable to fetch valid price for ${order.symbol}`);
        }

        const userData = await ddbDocClient.send(
            new GetCommand({
                TableName: tableName,
                Key: { email },
            }),
        );

        const positions: Position[] = userData.Item?.positions ?? [];
        let balance: number = userData.Item?.balance ?? 0;

        const timestamp = new Date().toISOString();
        let remainingQty = order.quantity;
        let moneyMade = 0;
        const updated = [...positions];

        if (order.action === "sell") {
            // Close oldest open buys first, matching symbol + orderType only
            const openBuys = updated.filter(
                (p) =>
                    p.symbol === order.symbol &&
                    p.orderType === order.orderType &&
                    p.status === "open" &&
                    p.action === "buy",
            );

            for (const pos of openBuys) {
                if (remainingQty <= 0) break;
                const closeQty = Math.min(pos.quantity, remainingQty);
                const pnl = (currentPrice - pos.price) * closeQty;
                moneyMade += pnl;

                pos.quantity -= closeQty;
                if (pos.quantity === 0) {
                    pos.status = "closed";
                    pos.closePrice = currentPrice;
                    pos.pnl = pnl;
                }

                remainingQty -= closeQty;
            }

            // Leftover sell -> open short for same orderType
            if (remainingQty > 0) {
                updated.push({
                    positionId: randomUUID(),
                    symbol: order.symbol,
                    orderType: order.orderType,
                    action: "sell",
                    quantity: remainingQty,
                    price: currentPrice,
                    status: "open",
                    timestamp,
                });
            }

            balance += currentPrice * order.quantity;
        } else if (order.action === "buy") {
            // Close open shorts first, matching symbol + orderType only
            const openSells = updated.filter(
                (p) =>
                    p.symbol === order.symbol &&
                    p.orderType === order.orderType &&
                    p.status === "open" &&
                    p.action === "sell",
            );

            for (const pos of openSells) {
                if (remainingQty <= 0) break;
                const closeQty = Math.min(pos.quantity, remainingQty);
                const pnl = (pos.price - currentPrice) * closeQty;
                moneyMade += pnl;

                pos.quantity -= closeQty;
                if (pos.quantity === 0) {
                    pos.status = "closed";
                    pos.closePrice = currentPrice;
                    pos.pnl = pnl;
                }

                remainingQty -= closeQty;
            }

            // Leftover buy -> open long for same orderType
            if (remainingQty > 0) {
                updated.push({
                    positionId: randomUUID(),
                    symbol: order.symbol,
                    orderType: order.orderType,
                    action: "buy",
                    quantity: remainingQty,
                    price: currentPrice,
                    status: "open",
                    timestamp,
                });
            }

            balance -= currentPrice * order.quantity;
        }


        balance += moneyMade;

        await ddbDocClient.send(
            new UpdateCommand({
                TableName: tableName,
                Key: { email },
                UpdateExpression: "SET positions = :p, balance = :m",
                ExpressionAttributeValues: {
                    ":p": updated,
                    ":m": balance,
                },
            }),
        );

        return {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                message: "Position updated",
                positions: updated,
                balance,
            }),
        };
    } catch (err) {
        console.log(err);
        return {
            statusCode: 500,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                error: "error: " + (err as Error).message,
            }),
        };
    }
};
