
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
        public readonly shopSku?: string,
        public readonly name?: string,
        public readonly variation?: string,
        public readonly parentSku?: string,
        public readonly productId?: string,
        public readonly url?: string,
        public readonly contentScore?: string,
        public readonly description?: string,
        public readonly taxClass?: string,
        public readonly brand?: string,
        public readonly primaryCategory?: string,
        public readonly qcStatus?: string,
        public readonly mainImage?: string,
        public readonly businessUnits?: BusinessUnitDTO[],
        public readonly images?: string[],
        public readonly productData?: ProductDataDTO,
    ) {}

    static create( object: Record<string, any> ): [ string?, UpdateProductDTO? ] {

        const { 
            sellerSku,
            shopSku,
            name,
            variation,
            parentSku,
            productId,
            url,
            ContentScore,
            Description,
            TaxClass,
            Brand,
            PrimaryCategory,
            QCStatus,
            mainImage,
            businessUnits,
            images,
            productData,
         } = object;

        if ( !sellerSku ) return ['Missing sellerSku'];

        return [ undefined, new UpdateProductDTO( 
            sellerSku,
            shopSku,
            name,
            variation,
            parentSku,
            productId,
            url,
            ContentScore,
            Description,
            TaxClass,
            Brand,
            PrimaryCategory,
            QCStatus,
            mainImage,
            businessUnits,
            images,
            productData,
        ) ]

    }


}


export class BusinessUnitDTO {

    private constructor(    
        public readonly operatorCode: string,
        public readonly businessUnit?: string,
        public readonly price?: number,
        public readonly specialPrice?: number,
        public readonly specialFromDate?: string,
        public readonly specialToDate?: string,
        public readonly stock?: number,
        public readonly status?: string,
        public readonly isPublished?: string,
    ) {}

    static create(object: Record<string, any>): BusinessUnitDTO | undefined {
        const { 
            operatorCode,
            businessUnit,
            price,
            specialPrice,
            specialFromDate,
            specialToDate,
            stock,
            status,
            isPublished,
        } = object;

        if (!operatorCode) return undefined; // Or throw an error if OperatorCode is mandatory
        
        return new BusinessUnitDTO(
            operatorCode,
            businessUnit,
            price,
            specialPrice,
            specialFromDate,
            specialToDate,
            stock,
            status,
            isPublished,
        );
    }
}

export class ProductDataDTO {

    private constructor(
        public readonly model?: string,
        public readonly productionCountry?: string,
        // public readonly cancelacionDeRuido?: string,
        public readonly deportivo?: string,
        // public readonly incluyeMicrofono?: string,
        // public readonly resistenteAlAgua?: string,
        // public readonly tipoDeCancelacionDeRuido?: string,
        // public readonly versionConexionBluetooth?: string,
        public readonly colorBasico?: string,
        // public readonly cuentaConBluetooth?: string,
        // public readonly tipoDeAuricular?: string,
        public readonly conditionType?: string,
        public readonly sellerWarranty?: string,
        public readonly packageHeight?: number,
        public readonly packageWidth?: number,
        public readonly packageLength?: number,
        public readonly packageWeight?: number,
    ) {}

    static create(object: Record<string, any>): ProductDataDTO {

        const {
            model,
            productionCountry,
            // cancelacionDeRuido,
            deportivo,
            // incluyeMicrofono,
            // resistenteAlAgua,
            // tipoDeCancelacionDeRuido,
            // versionConexionBluetooth,
            colorBasico,
            // cuentaConBluetooth,
            // tipoDeAuricular,
            conditionType,
            sellerWarranty,
            packageHeight,
            packageWidth,
            packageLength,
            packageWeight,
        } = object;

        return new ProductDataDTO(
            model,
            productionCountry,
            // cancelacionDeRuido,
            deportivo,
            // incluyeMicrofono,
            // resistenteAlAgua,
            // tipoDeCancelacionDeRuido,
            // versionConexionBluetooth,
            colorBasico,
            // cuentaConBluetooth,
            // tipoDeAuricular,
            conditionType,
            sellerWarranty,
            packageHeight,
            packageWidth,
            packageLength,
            packageWeight,
        );
    }
}