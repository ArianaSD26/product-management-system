import { createClient } from "redis";

const client = createClient({
    url: process.env.REDIS_URL
});

client.on("error", (error) => {
    console.error("Redis error:", error);
});

let connection: Promise<unknown> | null = null;

export async function getRedisClient() {
    if (!client.isReady) {
        if (!connection) {
            connection = client.connect().finally(() => {
                connection = null;
            });
        }

        await connection;
    }

    return client;
}