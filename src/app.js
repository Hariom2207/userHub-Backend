import express from "express"
import cors from "cors"

const app = express();


// MIDDLEWARES

app.use(cors());

app.use(express.json());

//  ROUTE
import userRouter from "./routes/user.routes.js"
app.use("/api/v1/users",userRouter)

export default app