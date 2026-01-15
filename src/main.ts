import express from "express";
import { emailQueue } from "./queue.ts";

const app = express();

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.post("/send-email", async (req, res) => {
  await emailQueue.add("send-email", {
    to: "user@example.com",
  });

  res.send("Email job added to queue. 🚀");
});

app.listen(3000, () => {
  console.log(`Server is now listening on port 3000 ...`);
});
