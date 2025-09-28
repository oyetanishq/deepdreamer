import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import jwt from "jsonwebtoken";
import { randomUUID } from "crypto";

const client = new DynamoDBClient({});
const ddbDocClient = DynamoDBDocumentClient.from(client);

const tableName = process.env.DeepDreamerUserTable;
const jwtSecret = process.env.JWT_SECRET;

export const lambdaHandler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
    try {
        if (event.httpMethod !== "GET") throw new Error(`Only GET is allowed, you tried: ${event.httpMethod}`);

        const token = event.queryStringParameters?.token;
        if (!token) throw new Error("Missing token");

        // verify token
        let decoded: any;
        try {
            decoded = jwt.verify(token, jwtSecret!);
        } catch (err) {
            throw new Error("Invalid or expired token");
        }

        const {
            email,
            fullName: decodedFullName,
            service,
        } = decoded as {
            email: string;
            fullName: string;
            service: "register" | "login";
        };

        // check if user exists
        const existingUser = await ddbDocClient.send(
            new GetCommand({
                TableName: tableName!,
                Key: { email },
            }),
        );

        let userId;
        let fullName;

        if (service === "register") {
            if (existingUser.Item) throw new Error("User already exists");
            if (decodedFullName.length < 3) throw new Error("Full Name min length should be 3");

            // generate UUID
            userId = randomUUID();
            fullName = decodedFullName;

            // create user
            await ddbDocClient.send(
                new PutCommand({
                    TableName: tableName!,
                    Item: {
                        email,
                        fullName: decodedFullName,
                        userId,
                        createdAt: new Date().toISOString(),
                        watchlist: [[{ symbol: "TATAPOWER.NS" }, { symbol: "GOLDCASE.BO" }], [], [], [], []], // creating watchlist with two initial stocks
                    },
                }),
            );
        } else {
            // serivce is login
            if (!existingUser.Item) throw new Error("User not found");
            userId = existingUser.Item.userId;
            fullName = existingUser.Item.fullName;
        }

        // issue access token (30 days)
        const accessToken = jwt.sign({ email, userId, fullName }, jwtSecret!, { expiresIn: "30d" });

        return {
            statusCode: 201,
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                message: `User: ${userId} ${service === "register" ? "created" : "logged"}`,
                accessToken,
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
            body: JSON.stringify({ error: (err as Error).message }),
        };
    }
};
