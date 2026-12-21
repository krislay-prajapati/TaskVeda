import { Server } from "http";
import { app } from "./app.js";
import { env } from "./config/env.js";
import{SERVICE_NAME} from "./config/constants.js";




let server: Server |undefined;

let isShuttingDown = false;

const start = async () : Promise<void> =>{
    server = app.listen(env.PORT , () => {
      console.log(`${SERVICE_NAME} is running on http://localhost:${env.PORT} in ${env.nodeEnv} mode`);  
    })
}

const closeHttpServer = async ():Promise<void> => {
    if(!server) {
        return;
    }

    await new Promise<void>((resolve, reject) => {
        server?.close((err) => {
            if(err) {
                reject(err);
                reject;
            }

            resolve();

        })

    })

}

const shutdown = async (signal : NodeJS.Signals):Promise<void> => {

    if(isShuttingDown) {
        return;
    }

    isShuttingDown = true;
    console.log(`Received ${signal}. Shutting down gracefully...`);

    try {
        await closeHttpServer();
        
        process.exit(0);
    }catch (error) {
        console.error("Error during shutdown:", error);
        process.exit(1);
    }
}

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));

void start().catch(async(error) => {
    console.error("Error starting the server:", error);
    process.exit(1);
})