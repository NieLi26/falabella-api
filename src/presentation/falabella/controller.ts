import { Response } from "express";
import { AuthDTO, CustomError, UpdateProductDTO, UpdateStockDTO } from "../../domain";
import { FalabellaService } from "../services/falabella.service";

// Ejemplo: User-Agent: JJJ123/PHP/8.1.7/PROPIA/FACL

export class FalabellaController {

    constructor(
        private readonly falabellaService: FalabellaService
    ) {}

    private handleError = ( error: unknown, res: Response ) => {
        if ( error instanceof CustomError ) {

            if ( error.statusCode === 400 ) 
                return res.status( error.statusCode ).json({ error: error.message })

            return res.status( error.statusCode ).json({ msg: error.message });

        }

        console.log(`${ error }`);
        return res.status( 500 ).json({ msg: 'Internal server error' })
    }

    // public updateStockProduct = ( req: any, res: any ) => {

    //     this.falabellaService.updateStockProduct(  )

    // }

    public obtenerMarcas = ( req: any, res: any ) => {

        const [ error, authDTO ] = AuthDTO.create( req.body );

        if ( error ) return res.status( 400 ).json({ error });

        this.falabellaService.obtenerMarcas( authDTO! )
            .then( brands => res.json(brands) )
            .catch( error => this.handleError( error, res ) )

    }

    public obtenerCategorias = ( req: any, res: any ) => {

        const [ error, authDTO ] = AuthDTO.create( req.body );

        if ( error ) return res.status( 400 ).json({ error });

        this.falabellaService.obtenerCategorias( authDTO! )
            .then( products => res.json(products) )
            .catch( error => this.handleError( error, res ) )

    }

    public obtenerProductos = ( req: any, res: any ) => {

        const [ error, authDTO ] = AuthDTO.create( req.body );

        if ( error ) return res.status( 400 ).json({ error });

        this.falabellaService.obtenerProductos( authDTO!, req.query )
            .then( products => res.json(products) )
            .catch( error => this.handleError( error, res ) )

    }

    public obtenerAtributos = ( req: any, res: any ) => {

        const [ error, authDTO ] = AuthDTO.create( req.body );

        if ( error ) return res.status( 400 ).json({ error });

        const { category } = req.body;

        if ( !category ) return res.status( 400 ).json({ error: "Missing category" })

        this.falabellaService.obtenerAtributos(authDTO!, category)
            .then( products => res.json(products) )
            .catch( error => this.handleError( error, res ) )

    }

    public obtenerPuntosContenido = ( req: any, res: any ) => {

        const [ error, authDTO ] = AuthDTO.create( req.body );

        if ( error ) return res.status( 400 ).json({ error });

        const { category } = req.body;

        if ( !category ) return res.status( 400 ).json({ error: "Missing category" })

        this.falabellaService.obtenerPuntosContenido(authDTO!, category)
            .then( products => res.json(products) )
            .catch( error => this.handleError( error, res ) )

    }

    public obtenerFeeds = ( req: any, res: any ) => {

        const [ error, authDTO ] = AuthDTO.create( req.body );

        if ( error ) return res.status( 400 ).json({ error });

        this.falabellaService.obtenerFeeds( authDTO! )
            .then( products => res.json(products) )
            .catch( error => this.handleError( error, res ) )

    }

    public obtenerFeed = ( req: any, res: any ) => {

        const [ error, authDTO ] = AuthDTO.create( req.body );

        if ( error ) return res.status( 400 ).json({ error });

        const { feed } = req.body;

        if ( !feed ) return res.status( 400 ).json({ error: "Missing feed" })

        this.falabellaService.obtenerFeed(authDTO!, feed)
            .then( products => res.json(products) )
            .catch( error => this.handleError( error, res ) )

    }

    public updateStock = ( req: any, res: any ) => {

        const [ error, authDTO ] = AuthDTO.create( req.body );

        if ( error ) return res.status( 400 ).json({ error });

        const [ errorUpdate, updateStockDTO ] = UpdateStockDTO.create( req.body );

        if ( errorUpdate ) return res.status( 400 ).json({ error });

        this.falabellaService.updateStock(authDTO!, updateStockDTO!)
            .then( products => res.json(products) )
            .catch( error => this.handleError( error, res ) )

    }

    public updateProduct = ( req: any, res: any ) => {

        const [ error, authDTO ] = AuthDTO.create( req.body );

        if ( error ) return res.status( 400 ).json({ error });

        const [ errorUpdate, updateProductDTO ] = UpdateProductDTO.create( req.body );

        if ( errorUpdate ) return res.status( 400 ).json({ error });

        this.falabellaService.updateProduct(authDTO!, updateProductDTO!)
            .then( products => res.json(products) )
            .catch( error => this.handleError( error, res ) )

    }

    public getOrders = ( req: any, res: any ) => {

        const [ error, authDTO ] = AuthDTO.create( req.body );

        if ( error ) return res.status( 400 ).json({ error });

        // Query params
        const { limit = 1000, offset = 0 } = req.query;

        const extraParams = {
            Limit: limit,
            Offset: offset
        }

        this.falabellaService.getOrders( authDTO!, extraParams )
            .then( orders => res.json(orders) )
            .catch( error => this.handleError( error, res ) )

    }

    public getOrderItems = ( req: any, res: any ) => {

        const [ error, authDTO ] = AuthDTO.create( req.body );

        if ( error ) return res.status( 400 ).json({ error });

        const { order_id } = req.body;

        if ( !order_id ) return res.status( 400 ).json({ error: "Missing order id" })

        this.falabellaService.getOrderItems(authDTO!, order_id)
            .then( orderItems => res.json(orderItems) )
            .catch( error => this.handleError( error, res ) )

    }

    public getOrder = ( req: any, res: any ) => {

        const [ error, authDTO ] = AuthDTO.create( req.body );

        if ( error ) return res.status( 400 ).json({ error });

        const { orderId } = req.params;

        if ( !orderId ) return res.status( 400 ).json({ error: "Missing order id" })

        this.falabellaService.getOrder(authDTO!, orderId)
            .then( order => res.json(order) )
            .catch( error => this.handleError( error, res ) )

    }

}