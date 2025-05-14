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
const express_1 = require("express");
const falabellaApi_1 = __importDefault(require("../api/falabellaApi"));
const useController_1 = require("../controllers/useController");
const router = (0, express_1.Router)();
// General get template:
router.get('/actions', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const action = req.query.action;
    const { userId, apikey } = req.body;
    if (!action) {
        res.status(400).json({
            error: 'Falta la acción a ejecutar'
        });
        return;
    }
    if (!userId || !apikey) {
        res.status(400).json({
            error: 'Faltan parametros requeridos: userId y apiKey'
        });
        return;
    }
    const falabellaApi = new falabellaApi_1.default(userId, apikey);
    try {
        const data = yield falabellaApi.executeFalabellaAction('JSON', action);
        res.json(data);
        return;
    }
    catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ error: error.message });
        }
        else {
            res.status(500).json({ error: 'Unknown error' });
        }
    }
}));
router.post('/createProduct', (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { userId, apikey, product_params } = _req.body;
    console.log({ product_params });
    if (product_params.length === 1) {
        const { sellerSku, name, primaryCategory, description, brand, productId, variation, color, colorBasico, talla, operatorCode, price, specialPrice, specialFromDate, specialToDate, stock, status, conditionType, packageHeight, packageWidth, packageLength, packageWeight, disciplinaZapatillas, genero } = product_params[0];
        const product_from_create = {
            sellerSku: sellerSku,
            name: name,
            primaryCategory: primaryCategory,
            description: description,
            brand: brand,
            productId: productId,
            variation: variation,
            color: color,
            colorBasico: colorBasico,
            talla: talla,
            operatorCode: operatorCode,
            price: price,
            specialPrice: specialPrice,
            specialFromDate: specialFromDate,
            specialToDate: specialToDate,
            stock: stock,
            status: status,
            conditionType: conditionType,
            packageHeight: packageHeight,
            packageWidth: packageWidth,
            packageLength: packageLength,
            packageWeight: packageWeight,
            disciplinaZapatillas: disciplinaZapatillas,
            genero: genero
        };
        const xml = (0, useController_1.buildProduct)(product_from_create);
        res.json({
            message: 'Producto creado exitosamente',
            producto: { name },
            usuario: {
                userId,
                apikey
            },
            xml: xml
        });
    }
    else {
        const xml = (0, useController_1.buildMultipleProducts)(product_params);
        res.json({
            message: 'Productos creados exitosamente',
            usuario: {
                userId,
                apikey
            },
            xml: xml
        });
    }
}));
exports.default = router;
