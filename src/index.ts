require('dotenv').config();
import { Elysia } from "elysia";
import { cors } from '@elysiajs/cors';

import { auth } from "./modules/auth/index";
import { user } from "./modules/user/index";
import { initMongo } from "./utils/mongoose";

await initMongo(process.env.MONGODB_URI!);

const app = new Elysia({ prefix: '/v0'})
  .use(
		cors({
      origin: true
		}))
  .get("/", () => "Hello Elysia")
  .use(auth)
  .use(user)
  .listen(3000)

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
