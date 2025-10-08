import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand } from "@aws-sdk/lib-dynamodb";
import { z } from "zod";
import jwt from "jsonwebtoken";

const client = new DynamoDBClient({});
const ddbDocClient = DynamoDBDocumentClient.from(client);

const tableName = process.env.DeepDreamerUserTable;
const jwtSecret = process.env.JWT_SECRET;

const tokenPayloadSchema = z.object({
    email: z.email("Invalid email format in token"),
});

export const lambdaHandler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    try {
        if (!tableName || !jwtSecret) throw new Error("Server configuration error");

        // ---- Verify JWT ----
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

        // ---- Fetch user record ----
        const userData = await ddbDocClient.send(
            new GetCommand({
                TableName: tableName,
                Key: { email },
            }),
        );

        const positions = userData.Item?.positions ?? [];
        const balance: number = userData.Item?.balance ?? 0;

        // ---- Sort by timestamp DESC ----
        positions.sort((a: any, b: any) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

        return {
            statusCode: 200,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                positions,
                balance,
            }),
        };
    } catch (err) {
        console.error(err);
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
