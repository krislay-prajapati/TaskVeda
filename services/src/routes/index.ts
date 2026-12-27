import {SERVICE_NAME} from "../config/constants.js";
import {Router} from "express";
import {ApiResponse} from "../types/common.types.js";
import { authRouter } from "../modules/auth/auth.route.js";


export const apiRouter = Router();

apiRouter.use("/auth",authRouter);

apiRouter.get("/health", (req, res) => {
    const body: ApiResponse<{
        services: string;
        status: string;
        timestamp: string;
    }> = {
        success: true,
        message: "onemarketplace-services is healthy",
        data:{
            services: SERVICE_NAME,
            status: "healthy",
            timestamp: new Date().toISOString(),
        }
    };
    res.status(200).json(body);
});