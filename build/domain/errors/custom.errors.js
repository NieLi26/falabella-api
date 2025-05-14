"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomError = void 0;
class CustomError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
        this.message = message;
    }
}
exports.CustomError = CustomError;
CustomError.badRequest = (message) => new CustomError(400, message);
CustomError.unauthorized = (message) => new CustomError(401, message);
CustomError.forbidden = (message) => new CustomError(403, message);
CustomError.notFound = (message) => new CustomError(404, message);
CustomError.internalServer = (message) => new CustomError(500, message);
