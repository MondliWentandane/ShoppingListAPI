"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorResponse = exports.successResponse = exports.notFoundHandler = exports.errorHandler = void 0;
const errorHandler = (error, req, res, next) => {
    console.error("Error: ", error.message);
    res.status(500).json({
        success: false,
        error: "Internal server error"
    });
};
exports.errorHandler = errorHandler;
const notFoundHandler = (req, res) => {
    res.status(404).json({
        success: false,
        error: "Endpoint not found"
    });
};
exports.notFoundHandler = notFoundHandler;
const successResponse = (data, message) => ({
    success: true,
    data,
    message
});
exports.successResponse = successResponse;
const errorResponse = (message) => ({
    success: false,
    error: message
});
exports.errorResponse = errorResponse;
//# sourceMappingURL=errorHandler.js.map