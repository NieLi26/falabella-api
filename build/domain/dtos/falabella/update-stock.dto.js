"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateStockDTO = void 0;
class UpdateStockDTO {
    constructor(sellerSku, stock) {
        this.sellerSku = sellerSku;
        this.stock = stock;
    }
    static create(object) {
        const { sellerSku, stock, } = object;
        if (!sellerSku)
            return ['Missing sellerSku'];
        if (!stock)
            return ['Missing stock'];
        return [undefined, new UpdateStockDTO(sellerSku, stock)];
    }
}
exports.UpdateStockDTO = UpdateStockDTO;
