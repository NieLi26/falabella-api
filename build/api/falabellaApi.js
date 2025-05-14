"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
const crypto_1 = __importDefault(require("crypto"));
class FalabellaApi {
    constructor(userId, apiKey, version = '1.0') {
        this.baseUrl = 'https://sellercenter-api.falabella.com/';
        this.userId = userId;
        this.apiKey = apiKey;
        this.version = version;
    }
    generateSignature(params) {
        // Sort parameters by name
        const sortedParams = Object.keys(params).sort().map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`).join('&');
        // Compute signature
        return crypto_1.default.createHmac('sha256', this.apiKey).update(sortedParams).digest('hex');
    }
    getTimestamp() {
        return new Date().toISOString();
    }
    executeFalabellaAction() {
        return __awaiter(this, arguments, void 0, function* (format = 'JSON', action = 'GetSellerByUser') {
            const timestamp = this.getTimestamp();
            const params = {
                Action: action,
                Format: format,
                Timestamp: timestamp,
                UserID: this.userId,
                Version: this.version
            };
            params['Signature'] = this.generateSignature(params);
            const url = `${this.baseUrl}`;
            try {
                const response = yield axios_1.default.get(url, { params });
                return response.data;
            }
            catch (error) {
                if (error instanceof Error) {
                    throw new Error(`Error fetching data: ${error.message}`);
                }
                else {
                    throw new Error('Error fetching data');
                }
            }
        });
    }
}
exports.default = FalabellaApi;
