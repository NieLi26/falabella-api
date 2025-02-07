



export class UpdateStockDTO {

    private constructor(
        public readonly sellerSku: string,
        public readonly stock: number,
    ) {}

    static create( object: Record<string, any> ): [ string?, UpdateStockDTO? ] {

        const { 
            sellerSku,
            stock,
         } = object;

        if ( !sellerSku ) return ['Missing sellerSku'];
        if ( !stock ) return ['Missing stock'];

        return [ undefined, new UpdateStockDTO( 
            sellerSku,
            stock
        ) ]

    }


}