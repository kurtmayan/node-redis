import { Worker } from "bullmq";
import { connection } from "./redis.ts";

const worker = new Worker(
  "email-queue",
  async (job) => {
    console.log("Processing job: ", job.name);
    console.log("Data:", job.data);

    await new Promise((resolve) => setTimeout(resolve, 5000));

    console.log("Email sent!");
  },
  { connection }
);
