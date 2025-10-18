import { Request, Response, NextFunction } from "express";
export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string | undefined;
}
export declare const errorHandler: (error: Error, req: Request, res: Response<ApiResponse>, next: NextFunction) => void;
export declare const notFoundHandler: (req: Request, res: Response<ApiResponse>) => void;
export declare const successResponse: <T>(data: T, message?: string) => ApiResponse<T>;
export declare const errorResponse: (message: string) => ApiResponse;
//# sourceMappingURL=errorHandler.d.ts.map