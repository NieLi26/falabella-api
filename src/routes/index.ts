import { Router, Request, Response } from "express";
import FalabellaApi from "../api/falabellaApi";
import ProductParams from "../types";
import { buildProduct, buildMultipleProducts } from "../controllers/useController";

const router = Router();

// General get template:
router.get('/actions', async (req: Request, res: Response): Promise<void> => {
    
    const action = req.query.action as string;
    const {
        userId,
        apikey
    } = req.body;

    if (!action) {
        res.status(400).json({
            error: 'Falta la acción a ejecutar'
        })
        return;
    }

    if (!userId || !apikey) {
        res.status(400).json({
            error: 'Faltan parametros requeridos: userId y apiKey'
        });
        return;
    }

    const falabellaApi = new FalabellaApi(userId, apikey);

    try {
        const data = await falabellaApi.executeFalabellaAction('JSON', action);
        res.json(data);
        return;
    } catch (error) {
        if (error instanceof Error) {
            res.status(500).json({ error: error.message });
        } else {
            res.status(500).json({ error: 'Unknown error' });
        }
    }
});

router.post('/createProduct', async (_req: Request, res: Response): Promise<void> => {
    const {
        userId,
        apikey,
        product_params
    } = _req.body;


    console.log({product_params});

    if (product_params.length === 1) {
        const {
            sellerSku,
            name,
            primaryCategory,
            description,
            brand,
            productId,
            variation,
            color,
            colorBasico,
            talla,
            operatorCode,
            price,
            specialPrice,
            specialFromDate,
            specialToDate,
            stock,
            status,
            conditionType,
            packageHeight,
            packageWidth,
            packageLength,
            packageWeight,
            disciplinaZapatillas,
            genero
        } = product_params[0];

        const product_from_create: ProductParams = {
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
        }

        const xml = buildProduct(product_from_create);

        res.json({
            message: 'Producto creado exitosamente',
            producto: {name},
            usuario: {
                userId,
                apikey
            },
            xml: xml
        });
    } else {
        const xml = buildMultipleProducts(product_params);

        res.json({
            message: 'Productos creados exitosamente',
            usuario: {
                userId,
                apikey
            },
            xml: xml
        });
    }
});



export default router;
