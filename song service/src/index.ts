import express from "express";
import dotenv from "dotenv";
import songRoutes from "./route.js";
import redis from "redis";
import cors from "cors";
dotenv.config();

export const redisClient = redis.createClient({
	password: process.env.REDIS_TOKEN as string,
	socket: {
		host: process.env.REDIS_URL,
		port: process.env.REDIS_PORT as any,
		tls: true,
	},
});

redisClient
	.connect()
	.then(() => {
		console.log("Redis connected");
	})
	.catch((error) => console.log(error));

const app = express();
const port = process.env.PORT;
app.use(cors())
app.use("/api/v1", songRoutes);

app.listen(port, () => {
	console.log(`server is running on port ${port}`);
});
