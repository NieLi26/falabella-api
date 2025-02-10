
// sellerSku: string,
// OperatorCode: string,
// SpecialPrice?: number,
// SpecialFromDate?: string,
// SpecialToDate?: string,
// Description?: string,
// Talla?: string,
// Color?: string,
// ColorBasico?: string,
// Status?: string,
// Name?: string,
// Variation?: string,
// PrimaryCategory?: number,
// Categories?: string,
// BrowseNodes?: string,
// Brand?: string,
// BusinessUnits?: string,
// Price?: number,
// TaxClass?: string,
// ShipmentType?: string,
// ProductId?: string,
// ConditionType?: string,
// ProductData?: string,
// Stock?: number,
// VolumetricWeight?: number,
// ProductGroup?: string,




export class UpdateProductDTO {

    private constructor(
        public readonly sellerSku: string,
        public readonly operatorCode: string,
        public readonly specialPrice?: number,
        public readonly specialFromDate?: string,
        public readonly specialToDate?: string,
        public readonly description?: string,
        public readonly talla?: string,
        public readonly color?: string,
        public readonly colorBasico?: string,
        public readonly status?: string,
        public readonly name?: string,
        public readonly variation?: string,
        public readonly primaryCategory?: number,
        public readonly categories?: string,
        public readonly browseNodes?: string,
        public readonly brand?: string,
        public readonly businessUnits?: string,
        public readonly price?: number,
        public readonly taxClass?: string,
        public readonly shipmentType?: string,
        public readonly productId?: string,
        public readonly conditionType?: string,
        public readonly productData?: string,
        public readonly stock?: number,
        public readonly volumetricWeight?: number,
        public readonly productGroup?: string,
    ) {}

    static create( object: Record<string, any> ): [ string?, UpdateProductDTO? ] {

        const { 
            sellerSku,
            operatorCode,
            specialPrice,
            specialFromDate,
            specialToDate,
            description,
            talla,
            color,
            colorBasico,
            status,
            name,
            variation,
            primaryCategory,
            categories,
            browseNodes,
            brand,
            businessUnits,
            price,
            taxClass,
            shipmentType,
            productId,
            conditionType,
            productData,
            stock,
            volumetricWeight,
            productGroup,
         } = object;

        if ( !sellerSku ) return ['Missing sellerSku'];

        return [ undefined, new UpdateProductDTO( 
            sellerSku,
            operatorCode,
            specialPrice,
            specialFromDate,
            specialToDate,
            description,
            talla,
            color,
            colorBasico,
            status,
            name,
            variation,
            primaryCategory,
            categories,
            browseNodes,
            brand,
            businessUnits,
            price,
            taxClass,
            shipmentType,
            productId,
            conditionType,
            productData,
            stock,
            volumetricWeight,
            productGroup,
        ) ]

    }


}

