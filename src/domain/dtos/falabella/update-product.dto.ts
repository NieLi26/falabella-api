



export class UpdateProductDTO {

    private constructor(
        public readonly sellerSku: string,
        public readonly Color: string,
        public readonly ColorBasico: string,
        public readonly SpecialPrice: number,
        public readonly SpecialFromDate: string,
        public readonly SpecialToDate: string,
        public readonly Talla: string,
        public readonly Description: string,
        public readonly Status?: string,
        public readonly Name?: string,
        public readonly Variation?: string,
        public readonly PrimaryCategory?: number,
        public readonly Categories?: string,
        public readonly BrowseNodes?: string,
        public readonly Brand?: string,
        public readonly BusinessUnits?: string,
        public readonly OperatorCode?: string,
        public readonly Price?: number,
        public readonly TaxClass?: string,
        public readonly ShipmentType?: string,
        public readonly ProductId?: string,
        public readonly ConditionType?: string,
        public readonly ProductData?: string,
        public readonly Stock?: number,
        public readonly VolumetricWeight?: number,
        public readonly ProductGroup?: string,
    ) {}

    static create( object: Record<string, any> ): [ string?, UpdateProductDTO? ] {

        const { 
            //! Obligatorios
            sellerSku,
            Color,
            ColorBasico,
            SpecialPrice,
            SpecialFromDate,
            SpecialToDate,
            Talla,
            Description,
            // ! Opcional
            Status,
            Name,
            Variation,
            PrimaryCategory,
            Categories,
            BrowseNodes,
            Brand,
            BusinessUnits,
            OperatorCode,
            Price,
            TaxClass,
            ShipmentType,
            ProductId,
            ConditionType,
            ProductData,
            Stock,
            VolumetricWeight,
            ProductGroup,
         } = object;

        if ( !sellerSku ) return ['Missing sellerSku'];
        if ( !Color ) return ['Missing Color'];
        if ( !ColorBasico ) return ['Missing ColorBasico'];
        if ( !SpecialPrice ) return ['Missing SpecialPrice'];
        if ( !SpecialFromDate ) return ['Missing SpecialFromDate'];
        if ( !SpecialToDate ) return ['Missing SpecialToDate'];
        if ( !Talla ) return ['Missing Talla'];
        if ( !Description ) return ['Missing Description'];

        return [ undefined, new UpdateProductDTO( 
            sellerSku,
            Color,
            ColorBasico,
            SpecialPrice,
            SpecialFromDate,
            SpecialToDate,
            Talla,
            Description,
            Status,
            Name,
            Variation,
            PrimaryCategory,
            Categories,
            BrowseNodes,
            Brand,
            BusinessUnits,
            OperatorCode,
            Price,
            TaxClass,
            ShipmentType,
            ProductId,
            ConditionType,
            ProductData,
            Stock,
            VolumetricWeight,
            ProductGroup,
        ) ]

    }


}