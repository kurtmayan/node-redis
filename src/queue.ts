import { Queue } from "bullmq";
import { connection } from "./redis.ts";

export const emailQueue = new Queue("email-queue", {
  connection,
});
