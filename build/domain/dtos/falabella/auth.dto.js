"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthDTO = void 0;
class AuthDTO {
    constructor(userId, apiKey) {
        this.userId = userId;
        this.apiKey = apiKey;
    }
    static create(object) {
        const { userId, apiKey } = object;
        if (!userId)
            return ['Missing userId'];
        if (!apiKey)
            return ['Missing apiKey'];
        return [undefined, new AuthDTO(userId, apiKey)];
    }
}
exports.AuthDTO = AuthDTO;
