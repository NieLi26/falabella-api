import axios from "axios";
import crypto from 'crypto';
import { AuthDTO, CustomError, UpdateStockDTO } from "../../domain";
import envs from '../../config/envs'

export class FalabellaService {

    private readonly baseParams = {
        Version: '1.0',
        Format: 'JSON',
        Timestamp: new Date().toISOString()
    }

    constructor() {}

    private generateSignature( params: Record<string, any> , apiKey: string ): string {

        // Sort parameters by name.
        const sortedParameters: Record<string, string> = {};
        Object.keys(params).sort().forEach(key => {
            sortedParameters[key] = params[key];
        });

        // URL encode the parameters.
        const encoded = [];
        for (const [name, value] of Object.entries(sortedParameters)) {
            encoded.push(encodeURIComponent(name) + '=' + encodeURIComponent(value));
        }

        // Concatenar los parámetros ordenados y codificados en URL en una cadena.
        const concatenated = encoded.join('&');

        return crypto.createHmac('sha256', apiKey).update(concatenated).digest('hex');
        
    }

    public async obtenerMarcas( authDTO: AuthDTO ): Promise<Record<string, any>> {

        const params: Record<string, any> = {
            ...this.baseParams,
            UserID: authDTO.userId,
            Action: "GetBrands",
        }

        params['Signature'] = this.generateSignature(
            params,
            authDTO.apiKey,
        )

        try {

            const { data } = await axios.get( envs.FALABELLA_URI!, { params } );

            if ( data.hasOwnProperty('ErrorResponse') ) 
                return {error: data.ErrorResponse?.Head?.ErrorMessage}
            return data.SuccessResponse?.Body?.Brands?.Brand;

        } catch (error) {
            console.log(error);
            throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
        }

    }

    public async obtenerProductos( authDTO: AuthDTO, q: Record<string, any> ): Promise<Record<string, any>> {
        
        const params: Record<string, any> = {
            ...this.baseParams,
            UserID: authDTO.userId,
            Action: "GetProducts",
            ...q
        }
        console.log(params);
        params['Signature'] = this.generateSignature(
            params,
            authDTO.apiKey,
        )

        try {

            const { data } = await axios.get( envs.FALABELLA_URI!, { params } );

            if ( data.hasOwnProperty('ErrorResponse') ) 
                return {error: data.ErrorResponse?.Head?.ErrorMessage}
        
            return data.SuccessResponse?.Body?.Products?.Product ?? [];

        } catch (error) {
            console.log(error);
            throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
        }

    }

    public async obtenerCategorias( authDTO: AuthDTO ): Promise<Record<string, any>> {
        
        const params: Record<string, any> = {
            ...this.baseParams,
            UserID: authDTO.userId,
            Action: "GetCategoryTree",
        }

        params['Signature'] = this.generateSignature(
            params,
            authDTO.apiKey,
        )

        try {

            const { data } = await axios.get( envs.FALABELLA_URI!, { params } );

            if ( data.hasOwnProperty('ErrorResponse') ) 
                return {error: data.ErrorResponse?.Head?.ErrorMessage}

            return data.SuccessResponse?.Body?.Categories?.Category;

        } catch (error) {
            console.log(error);
            throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
        }

    }

    public async obtenerAtributos( authDTO: AuthDTO, category: string ): Promise<Record<string, any>> {
        
        const params: Record<string, any> = {
            ...this.baseParams,
            UserID: authDTO.userId,
            Action: "GetCategoryAttributes",
            PrimaryCategory: category,
        }

        params['Signature'] = this.generateSignature(
            params,
            authDTO.apiKey,
        )

        try {

            const { data } = await axios.get( envs.FALABELLA_URI!, { params } );
            console.log(data);
            if ( data.hasOwnProperty('ErrorResponse') ) 
                return {error: data.ErrorResponse?.Head?.ErrorMessage}

            return data.SuccessResponse?.Body?.Attribute;

        } catch (error) {
            console.log(error);
            throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
        }

    }

    public async obtenerPuntosContenido( authDTO: AuthDTO, category: string ): Promise<Record<string, any>> {
                
        const params: Record<string, any> = {
            ...this.baseParams,
            UserID: authDTO.userId,
            Action: "GetContentScore",
            PrimaryCategory: category,
            Operator: "facl",
        }

        params['Signature'] = this.generateSignature(
            params,
            authDTO.apiKey,
        )

        try {

            const { data } = await axios.get( envs.FALABELLA_URI!, { params } );
            console.log(data);
            if ( data.hasOwnProperty('ErrorResponse') ) 
                return {error: data.ErrorResponse?.Head?.ErrorMessage}

            return data

        } catch (error) {
            console.log(error);
            throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
        }
    }
 
    public async updateStock(  authDTO: AuthDTO, updateStockDTO: UpdateStockDTO ) {
                       
        const params: Record<string, any> = {
            ...this.baseParams,
            UserID: authDTO.userId,
            Action: "ProductUpdate",
        }

        params['Signature'] = this.generateSignature(
            params,
            authDTO.apiKey,
        )

        const payload = {
            SellerSku: updateStockDTO.sellerSku,
            Stock: updateStockDTO.stock,
            Action: "ProductUpdate",
            Format: 'XML',
        }

        try {

            const { data } = await axios.post( envs.FALABELLA_URI!, payload, { params } );
            console.log(data);
            if ( data.hasOwnProperty('ErrorResponse') ) 
                return {error: data.ErrorResponse?.Head?.ErrorMessage}

            return data

        } catch (error) {
            console.log(error);
            throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
        } 
    } 

    // public async updateProduct(  authDTO: AuthDTO, payload: Record<string, any> ) {
                       
    //     const params: Record<string, any> = {
    //         ...this.baseParams,
    //         UserID: authDTO.userId,
    //         Action: "ProductUpdate",
    //     }

    //     params['Signature'] = this.generateSignature(
    //         params,
    //         authDTO.apiKey,
    //     )

    //     try {

    //         const { data } = await axios.get( envs.FALABELLA_URI!, { params } );
    //         console.log(data);
    //         if ( data.hasOwnProperty('ErrorResponse') ) 
    //             return {error: data.ErrorResponse?.Head?.ErrorMessage}

    //         return data

    //     } catch (error) {
    //         console.log(error);
    //         throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
    //     } 
    // }

}