import { RequestHandler } from "express";
import { ApiError } from "../utils/api-error.js";





export const notFoundHandler : RequestHandler = ( request, response, next) => {
    next(new ApiError(404, `The requested URL  was not found on this server.`));
   


};
