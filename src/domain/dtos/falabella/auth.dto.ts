
export class AuthDTO {

    constructor(
        public readonly userId: string,
        public readonly apiKey: string,
    ){}


    static create( object: { [key: string]: any } ): [ string?, AuthDTO? ] {

        const { userId, apiKey } = object;

        if ( !userId ) return ['Missing userId'];
        if ( !apiKey ) return ['Missing apiKey'];

        return [ undefined, new AuthDTO( userId, apiKey ) ]

    }

}