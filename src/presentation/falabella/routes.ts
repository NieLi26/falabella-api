import { Router } from "express";
import { FalabellaService } from "../services/falabella.service";
import { FalabellaController } from "./controller";



export class FalabellaRoutes {

    static get routes(): Router {

        const router = Router();

        const falabellaService = new FalabellaService();

        const falabellaController = new FalabellaController(falabellaService);

        // Definir rutas
        router.post( '/obtener-marcas', falabellaController.obtenerMarcas );
        router.post( '/obtener-categorias', falabellaController.obtenerCategorias );
        router.post( '/obtener-feeds', falabellaController.obtenerFeeds );
        router.post( '/obtener-feed', falabellaController.obtenerFeed );
        router.post( '/orders', falabellaController.getOrders );
        router.post( '/order-items', falabellaController.getOrderItems );
        router.post( '/orders/:orderId', falabellaController.getOrder );
        router.post( '/obtener-productos', falabellaController.obtenerProductos );
        router.post( '/obtener-atributos', falabellaController.obtenerAtributos );
        router.post( '/obtener-puntos-contenido', falabellaController.obtenerPuntosContenido );
        router.post( '/update-stock', falabellaController.updateStock );
        router.post( '/update-product', falabellaController.updateProduct );

        return router;
    }

}