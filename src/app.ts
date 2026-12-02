import express from "express";
import cors from "cors";
import authRouter from "./modules/auth/auth.routs";

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send({
    message:
      "hello I am form hello and my name is shuvro biswas Nayon. It's a nice and hard name for spelling. isn't it?",
    name: "I have told you may name",
    country: "I am form bangladesh",
  });
});
app.use("/api/auth/", authRouter);

export default app;
