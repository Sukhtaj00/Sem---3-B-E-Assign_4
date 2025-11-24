// import the express application and type definition
import express, { Express, Request, Response} from "express";
import loanRoutes from "../src/api/v1/routes/loanRoutes";
import userRoutes from "./api/v1/routes/userRoutes";
import adminRoutes from "./api/v1/routes/adminRoutes";
import errorHandler from "./api/v1/middleware/errorHandler";
import {
    accessLogger,
    errorLogger,
    consoleLogger,
} from "./api/v1/middleware/logger";
 
//initialize the exopress application
const app: Express = express();
 

// middleware start
app.use(accessLogger);
app.use(errorLogger);
app.use(consoleLogger);
 
app.get("/test", (req: Request, res: Response) => {
    res.send("Hello World");
});
 
app.use('/api/v1/loans', loanRoutes)


app.use("/api/v1/users", userRoutes);
app.use("/api/v1/admin", adminRoutes);

app.use(errorHandler);

export default app;