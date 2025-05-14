import axios from "axios";
import { create } from 'xmlbuilder2';
import crypto from 'crypto';
import { AuthDTO, CustomError, UpdateProductDTO, UpdateStockDTO } from "../../domain";
import envs from '../../config/envs'

export class FalabellaService {

  private readonly baseParams = {
      Version: '1.0',
      Format: 'JSON',
      Timestamp: new Date().toISOString(),
  }

  constructor() {}

  private updateProductXML(product: UpdateProductDTO ): string {

      const root = create({ version: '1.0', encoding: 'UTF-8' })
    
      const productNode = root.ele('Product');
    
      productNode.ele('SellerSku', product.sellerSku);

      if (product.shopSku) {
          productNode.ele('ShopSku', product.shopSku);
      }
      // if (product.shortDescription) {
      //   productNode.ele('ShortDescription', product.shortDescription);
      // }
      if (product.name) {
        productNode.ele('Name', product.name);
      }
      if (product.variation) {
        productNode.ele('Variation', product.variation);
      }
      if (product.parentSku) {
        productNode.ele('ParentSku', product.parentSku);
      }
      if (product.productId) {
        productNode.ele('ProductId', product.productId);
      }
      if (product.url) {
        productNode.ele('Url', product.url);
      }
      if (product.contentScore) {
        productNode.ele('ContentScore', product.contentScore);
      }
      if (product.description) {
        productNode.ele('Description', product.description);
      }
      if (product.taxClass) {
        productNode.ele('TaxClass', product.taxClass);
      }
      if (product.brand) {
        productNode.ele('Brand', product.brand);
      }
      if (product.primaryCategory) {
        productNode.ele('PrimaryCategory', product.primaryCategory);
      }
      if (product.qcStatus) {
        productNode.ele('QCStatus', product.qcStatus);
      }
      if (product.mainImage) {
        productNode.ele('MainImage', product.mainImage);
      }
  
      if (product.businessUnits && product.businessUnits.length > 0) {
        const businessUnitsNode = productNode.ele('BusinessUnits');
        product.businessUnits.forEach(bu => {
          const businessUnitNode = businessUnitsNode.ele('BusinessUnit');
          businessUnitNode.ele('OperatorCode', bu.operatorCode);
          if (bu.businessUnit) {
            businessUnitNode.ele('BusinessUnit', bu.businessUnit);
          }
          if (bu.price) {
            businessUnitNode.ele('Price', bu.price.toString());
          }
          if (bu.specialPrice) {
            businessUnitNode.ele('SpecialPrice', bu.specialPrice.toString());
          }
          if (bu.specialFromDate) {
            businessUnitNode.ele('SpecialFromDate', bu.specialFromDate);
          }
          if (bu.specialToDate) {
            businessUnitNode.ele('SpecialToDate', bu.specialToDate);
          }
          if (bu.stock) {
            businessUnitNode.ele('Stock', bu.stock.toString());
          }
          if (bu.status) {
            businessUnitNode.ele('Status', bu.status);
          }
          if (bu.isPublished) {
            businessUnitNode.ele('isPublished', bu.isPublished);
          }
        });
      }
  
      if (product.productData) {
        const productDataNode = productNode.ele('ProductData');
        if (product.productData.model) {
          productDataNode.ele('model', product.productData.model);
        }
        if (product.productData.productionCountry) {
          productDataNode.ele('productionCountry', product.productData.productionCountry);
        }
        if (product.productData.deportivo) {
          productDataNode.ele('deportivo', product.productData.deportivo);
        }
        if (product.productData.colorBasico) {
          productDataNode.ele('colorBasico', product.productData.colorBasico);
        }
        if (product.productData.conditionType) {
          productDataNode.ele('ConditionType', product.productData.conditionType);
        }
        if (product.productData.sellerWarranty) {
          productDataNode.ele('sellerWarranty', product.productData.sellerWarranty);
        }
        if (product.productData.packageHeight) {
          productDataNode.ele('PackageHeight', product.productData.packageHeight.toString());
        }
        if (product.productData.packageWidth) {
          productDataNode.ele('PackageWidth', product.productData.packageWidth.toString());
        }
        if (product.productData.packageLength) {
          productDataNode.ele('PackageLength', product.productData.packageLength.toString());
        }
        if (product.productData.packageWeight) {
          productDataNode.ele('PackageWeight', product.productData.packageWeight.toString());
        }
      }
    
      return root.end({ prettyPrint: true });
  }
    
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
          Timestamp: new Date().toISOString(),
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
          Timestamp: new Date().toISOString(),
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
          Timestamp: new Date().toISOString(),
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
          Timestamp: new Date().toISOString(),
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
          Timestamp: new Date().toISOString(),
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
          Timestamp: new Date().toISOString(),
          UserID: authDTO.userId,
          Action: "ProductUpdate",
      }

      params['Signature'] = this.generateSignature(
          params,
          authDTO.apiKey,
      )

      // Construir XML
      const xml = create({ version: '1.0', encoding: 'UTF-8' })
          .ele('Request')
          .ele('Product')
          .ele('SellerSku').txt( updateStockDTO.sellerSku ).up()
          .ele('BusinessUnits')
          .ele('BusinessUnit')
          .ele('OperatorCode').txt( 'facl' ).up()
          .ele('Stock').txt( updateStockDTO.stock.toString() ).up()
          .end({ prettyPrint: true });

      console.log(xml);
      try {

          const { data } = await axios.post( envs.FALABELLA_URI!, xml, { params } );
          console.log(data);
          if ( data.hasOwnProperty('ErrorResponse') ) 
              return { error: data.ErrorResponse?.Head?.ErrorMessage }
          return { 
            msg: 'Stock actualizado correctamente', 
            requestId: data.SuccessResponse?.Head?.RequestId,
          };

      } catch (error) {
          console.log(error);
          throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
      } 
  } 

  public async updateProduct(  authDTO: AuthDTO, updateProductDTO: UpdateProductDTO ) {
                      
      const params: Record<string, any> = {
          ...this.baseParams,
          Timestamp: new Date().toISOString(),
          UserID: authDTO.userId,
          Action: "ProductUpdate",
      }

      params['Signature'] = this.generateSignature(
          params,
          authDTO.apiKey,
      )

      // Construir XML
      const xml = this.updateProductXML(updateProductDTO);
      console.log(xml);
      // const xml = create({ version: '1.0', encoding: 'UTF-8' })
      //     .ele('Request')
      //     .ele('Product')
      //     .ele('SellerSku').txt( updateStockDTO.sellerSku ).up()
      //     .ele('BusinessUnits')
      //     .ele('BusinessUnit')
      //     .ele('OperatorCode').txt( 'facl' ).up()
      //     .ele('Stock').txt( updateStockDTO.stock.toString() ).up()
      //     .end({ prettyPrint: true });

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

  public async obtenerFeeds( authDTO: AuthDTO ): Promise<Record<string, any>> {
      
    const params: Record<string, any> = {
        ...this.baseParams,
        Timestamp: new Date().toISOString(),
        UserID: authDTO.userId,
        Action: "FeedList",
    }

    params['Signature'] = this.generateSignature(
        params,
        authDTO.apiKey,
    )

    try {

        const { data } = await axios.get( envs.FALABELLA_URI!, { params } );
        
        if ( data.hasOwnProperty('ErrorResponse') ) 
            return {error: data.ErrorResponse?.Head?.ErrorMessage}

        return data.SuccessResponse?.Body?.Feed;

    } catch (error) {
        console.log(error);
        throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
    }

  }

  public async obtenerFeed( authDTO: AuthDTO, feed: string ): Promise<Record<string, any>> {
        
    const params: Record<string, any> = {
        ...this.baseParams,
        Timestamp: new Date().toISOString(),
        UserID: authDTO.userId,
        Action: "FeedStatus",
        FeedID: feed,
    }

    params['Signature'] = this.generateSignature(
        params,
        authDTO.apiKey,
    )

    // try {

      const { data } = await axios.get( envs.FALABELLA_URI!, { params } );

      if ( data.hasOwnProperty('ErrorResponse') ) 
          // return {error: data.ErrorResponse?.Head?.ErrorMessage}
        throw CustomError.badRequest( data.ErrorResponse?.Head?.ErrorMessage );


      return data.SuccessResponse?.Body?.FeedDetail;

    // } catch (error) {
    //     console.log(error);
    //     throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
    // }

  }

  public async getOrderItems( authDTO: AuthDTO, orderId: string ): Promise<Record<string, any> | Array<any>> {

    const params: Record<string, any> = {
        ...this.baseParams,
        Timestamp: new Date().toISOString(),
        UserID: authDTO.userId,
        Action: "GetOrderItems",
        OrderId: orderId,
    }

    params['Signature'] = this.generateSignature(
        params,
        authDTO.apiKey,
    )

    // try {
      const { data } = await axios.get( envs.FALABELLA_URI!, { params } );
      
      if ( data.hasOwnProperty('ErrorResponse') ) 
          // return {error: data.ErrorResponse?.Head?.ErrorMessage}
          throw CustomError.badRequest( data.ErrorResponse?.Head?.ErrorMessage );

      const orderItems = data.SuccessResponse?.Body?.OrderItems?.OrderItem;

      return Array.isArray(orderItems) ? orderItems : new Array(orderItems);

    // } catch (error) {
    //     console.log(error);
    //     throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
    // }

  }

  public async getOrders( authDTO: AuthDTO, extraParams: {[key: string]: any}): Promise<Record<string, any>> {

    const params: Record<string, any> = {
        ...this.baseParams,
        Timestamp: new Date().toISOString(),
        UserID: authDTO.userId,
        Action: "GetOrders",
        ...extraParams,
    }

    params['Signature'] = this.generateSignature(
        params,
        authDTO.apiKey,
    )

    // try {

        const { data } = await axios.get( envs.FALABELLA_URI!, { params } );
        
        if ( data.hasOwnProperty('ErrorResponse') ) 
            return {error: data.ErrorResponse?.Head?.ErrorMessage}

        return {
          "results": data.SuccessResponse?.Body?.Orders?.Order,
          "paging": {
            "total": +data.SuccessResponse?.Head?.TotalCount,
            "offset": params.Offset,
            "limit": params.Limit
          },
        }

        return data.SuccessResponse?.Body?.Orders?.Order;

    // } catch (error) {
    //     console.log(error);
    //     throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
    // }

  }

  public async getOrder( authDTO: AuthDTO, orderId: string ): Promise<Record<string, any> | Array<any>> {

    const params: Record<string, any> = {
        ...this.baseParams,
        Timestamp: new Date().toISOString(),
        UserID: authDTO.userId,
        Action: "GetOrder",
        OrderId: orderId,
    }

    params['Signature'] = this.generateSignature(
        params,
        authDTO.apiKey,
    )

    // try {
      const { data } = await axios.get( envs.FALABELLA_URI!, { params } );
      
      if ( data.hasOwnProperty('ErrorResponse') ) 
          // return {error: data.ErrorResponse?.Head?.ErrorMessage}
          throw CustomError.badRequest( data.ErrorResponse?.Head?.ErrorMessage );

      return data.SuccessResponse?.Body?.Orders?.Order;

    // } catch (error) {
    //     console.log(error);
    //     throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
    // }

  }

}