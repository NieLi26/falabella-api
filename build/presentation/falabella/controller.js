"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FalabellaController = void 0;
const domain_1 = require("../../domain");
// Ejemplo: User-Agent: JJJ123/PHP/8.1.7/PROPIA/FACL
class FalabellaController {
    constructor(falabellaService) {
        this.falabellaService = falabellaService;
        this.handleError = (error, res) => {
            if (error instanceof domain_1.CustomError) {
                if (error.statusCode === 400)
                    return res.status(error.statusCode).json({ error: error.message });
                return res.status(error.statusCode).json({ msg: error.message });
            }
            console.log(`${error}`);
            return res.status(500).json({ msg: 'Internal server error' });
        };
        // public updateStockProduct = ( req: any, res: any ) => {
        //     this.falabellaService.updateStockProduct(  )
        // }
        this.obtenerMarcas = (req, res) => {
            const [error, authDTO] = domain_1.AuthDTO.create(req.body);
            if (error)
                return res.status(400).json({ error });
            this.falabellaService.obtenerMarcas(authDTO)
                .then(brands => res.json(brands))
                .catch(error => this.handleError(error, res));
        };
        this.obtenerCategorias = (req, res) => {
            const [error, authDTO] = domain_1.AuthDTO.create(req.body);
            if (error)
                return res.status(400).json({ error });
            this.falabellaService.obtenerCategorias(authDTO)
                .then(products => res.json(products))
                .catch(error => this.handleError(error, res));
        };
        this.obtenerProductos = (req, res) => {
            const [error, authDTO] = domain_1.AuthDTO.create(req.body);
            if (error)
                return res.status(400).json({ error });
            this.falabellaService.obtenerProductos(authDTO, req.query)
                .then(products => res.json(products))
                .catch(error => this.handleError(error, res));
        };
        this.obtenerAtributos = (req, res) => {
            const [error, authDTO] = domain_1.AuthDTO.create(req.body);
            if (error)
                return res.status(400).json({ error });
            const { category } = req.body;
            if (!category)
                return res.status(400).json({ error: "Missing category" });
            this.falabellaService.obtenerAtributos(authDTO, category)
                .then(products => res.json(products))
                .catch(error => this.handleError(error, res));
        };
        this.obtenerPuntosContenido = (req, res) => {
            const [error, authDTO] = domain_1.AuthDTO.create(req.body);
            if (error)
                return res.status(400).json({ error });
            const { category } = req.body;
            if (!category)
                return res.status(400).json({ error: "Missing category" });
            this.falabellaService.obtenerPuntosContenido(authDTO, category)
                .then(products => res.json(products))
                .catch(error => this.handleError(error, res));
        };
        this.obtenerFeeds = (req, res) => {
            const [error, authDTO] = domain_1.AuthDTO.create(req.body);
            if (error)
                return res.status(400).json({ error });
            this.falabellaService.obtenerFeeds(authDTO)
                .then(products => res.json(products))
                .catch(error => this.handleError(error, res));
        };
        this.obtenerFeed = (req, res) => {
            const [error, authDTO] = domain_1.AuthDTO.create(req.body);
            if (error)
                return res.status(400).json({ error });
            const { feed } = req.body;
            if (!feed)
                return res.status(400).json({ error: "Missing feed" });
            this.falabellaService.obtenerFeed(authDTO, feed)
                .then(products => res.json(products))
                .catch(error => this.handleError(error, res));
        };
        this.updateStock = (req, res) => {
            const [error, authDTO] = domain_1.AuthDTO.create(req.body);
            if (error)
                return res.status(400).json({ error });
            const [errorUpdate, updateStockDTO] = domain_1.UpdateStockDTO.create(req.body);
            if (errorUpdate)
                return res.status(400).json({ error });
            this.falabellaService.updateStock(authDTO, updateStockDTO)
                .then(products => res.json(products))
                .catch(error => this.handleError(error, res));
        };
        this.updateProduct = (req, res) => {
            const [error, authDTO] = domain_1.AuthDTO.create(req.body);
            if (error)
                return res.status(400).json({ error });
            const [errorUpdate, updateProductDTO] = domain_1.UpdateProductDTO.create(req.body);
            if (errorUpdate)
                return res.status(400).json({ error });
            this.falabellaService.updateProduct(authDTO, updateProductDTO)
                .then(products => res.json(products))
                .catch(error => this.handleError(error, res));
        };
        this.getOrders = (req, res) => {
            const [error, authDTO] = domain_1.AuthDTO.create(req.body);
            if (error)
                return res.status(400).json({ error });
            // Query params
            const { limit = 1000, offset = 0 } = req.query;
            const extraParams = {
                Limit: limit,
                Offset: offset
            };
            this.falabellaService.getOrders(authDTO, extraParams)
                .then(orders => res.json(orders))
                .catch(error => this.handleError(error, res));
        };
        this.getOrderItems = (req, res) => {
            const [error, authDTO] = domain_1.AuthDTO.create(req.body);
            if (error)
                return res.status(400).json({ error });
            const { order_id } = req.body;
            if (!order_id)
                return res.status(400).json({ error: "Missing order id" });
            this.falabellaService.getOrderItems(authDTO, order_id)
                .then(orderItems => res.json(orderItems))
                .catch(error => this.handleError(error, res));
        };
        this.getOrder = (req, res) => {
            const [error, authDTO] = domain_1.AuthDTO.create(req.body);
            if (error)
                return res.status(400).json({ error });
            const { orderId } = req.params;
            if (!orderId)
                return res.status(400).json({ error: "Missing order id" });
            this.falabellaService.getOrder(authDTO, orderId)
                .then(order => res.json(order))
                .catch(error => this.handleError(error, res));
        };
    }
}
exports.FalabellaController = FalabellaController;
