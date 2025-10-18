import { Request, Response, NextFunction } from "express";

export interface ApiResponse<T = any>{
    success: boolean;
    data?: T;
    error?: string;
    message?: string | undefined;
}

export const errorHandler =(error: Error,req: Request,res: Response<ApiResponse>, next: NextFunction)=>{
    console.error("Error: ", error.message);
    res.status(500).json({
        success: false,
        error: "Internal server error"
    });
};

export const notFoundHandler = (req: Request, res: Response<ApiResponse>) =>{
    res.status(404).json({
        success: false,
        error: "Endpoint not found"
    });
};

export const successResponse = <T>(data: T, message?: string): ApiResponse<T> =>({
    success: true,
    data,
    message
});

export const errorResponse = (message: string): ApiResponse => ({
  success: false,
  error: message
});

