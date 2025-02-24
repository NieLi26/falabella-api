


export class CreateProductDTO {

    private constructor(
        public readonly Name: string,
        public readonly Variation: string,
        public readonly Color: string,
        public readonly ColorBasico: string,
        public readonly Talla: string,
        public readonly PrimaryCategory: number,
        public readonly Description: string,
        public readonly Brand: string,
        public readonly BusinessUnits: string, // Subsection
        public readonly OperatorCode: string,
        public readonly SpecialPrice: number,
        public readonly SpecialFromDate: string,
        public readonly SpecialToDate: string,
        public readonly sellerSku: string,
        public readonly ParentSku?: string,
        public readonly Status?: string,
        public readonly Categories?: string,
        public readonly BrowseNodes?: string,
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

}