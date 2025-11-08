// import the express application and type definition
import express, { Express, Request, Response} from "express";
 
//initialize the exopress application
const app: Express = express();
 
// Interface for a Health check inerface
// interface is how i define the structure or shape and object
interface HealthCheckResponse {
    status: string;
    uptime: number;
    timestamp: string;
    version: string;
}
 
app.get("/test", (req: Request, res: Response) => {
    res.send("Hello World");
});
 
app.get("/api/v1/health", (req: Request, res: Response) => {
    const healthData: HealthCheckResponse = {
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    };
 
    res.json(healthData);
})
 
export default app;