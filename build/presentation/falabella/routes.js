"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FalabellaRoutes = void 0;
const express_1 = require("express");
const falabella_service_1 = require("../services/falabella.service");
const controller_1 = require("./controller");
class FalabellaRoutes {
    static get routes() {
        const router = (0, express_1.Router)();
        const falabellaService = new falabella_service_1.FalabellaService();
        const falabellaController = new controller_1.FalabellaController(falabellaService);
        // Definir rutas
        router.post('/obtener-marcas', falabellaController.obtenerMarcas);
        router.post('/obtener-categorias', falabellaController.obtenerCategorias);
        router.post('/obtener-feeds', falabellaController.obtenerFeeds);
        router.post('/obtener-feed', falabellaController.obtenerFeed);
        router.post('/orders', falabellaController.getOrders);
        router.post('/order-items', falabellaController.getOrderItems);
        router.post('/orders/:orderId', falabellaController.getOrder);
        router.post('/obtener-productos', falabellaController.obtenerProductos);
        router.post('/obtener-atributos', falabellaController.obtenerAtributos);
        router.post('/obtener-puntos-contenido', falabellaController.obtenerPuntosContenido);
        router.post('/update-stock', falabellaController.updateStock);
        router.post('/update-product', falabellaController.updateProduct);
        return router;
    }
}
exports.FalabellaRoutes = FalabellaRoutes;
