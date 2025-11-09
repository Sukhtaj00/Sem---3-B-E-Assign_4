// import the express application and type definition
import express, { Express, Request, Response} from "express";
import loanRoutes from "../src/api/v1/routes/loanRoutes"
import errorHandler from "./api/v1/middleware/errorHandler";
 
//initialize the exopress application
const app: Express = express();
 
 
app.get("/test", (req: Request, res: Response) => {
    res.send("Hello World");
});
 
app.use('api/v1/loans', loanRoutes)

app.use(errorHandler);

export default app;