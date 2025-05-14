"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateProductDTO = void 0;
class UpdateProductDTO {
    constructor(sellerSku, operatorCode, specialPrice, specialFromDate, specialToDate, description, talla, color, colorBasico, status, name, variation, primaryCategory, categories, browseNodes, brand, businessUnits, price, taxClass, shipmentType, productId, conditionType, productData, stock, volumetricWeight, productGroup) {
        this.sellerSku = sellerSku;
        this.operatorCode = operatorCode;
        this.specialPrice = specialPrice;
        this.specialFromDate = specialFromDate;
        this.specialToDate = specialToDate;
        this.description = description;
        this.talla = talla;
        this.color = color;
        this.colorBasico = colorBasico;
        this.status = status;
        this.name = name;
        this.variation = variation;
        this.primaryCategory = primaryCategory;
        this.categories = categories;
        this.browseNodes = browseNodes;
        this.brand = brand;
        this.businessUnits = businessUnits;
        this.price = price;
        this.taxClass = taxClass;
        this.shipmentType = shipmentType;
        this.productId = productId;
        this.conditionType = conditionType;
        this.productData = productData;
        this.stock = stock;
        this.volumetricWeight = volumetricWeight;
        this.productGroup = productGroup;
    }
    static create(object) {
        const { sellerSku, operatorCode, specialPrice, specialFromDate, specialToDate, description, talla, color, colorBasico, status, name, variation, primaryCategory, categories, browseNodes, brand, businessUnits, price, taxClass, shipmentType, productId, conditionType, productData, stock, volumetricWeight, productGroup, } = object;
        if (!sellerSku)
            return ['Missing sellerSku'];
        return [undefined, new UpdateProductDTO(sellerSku, operatorCode, specialPrice, specialFromDate, specialToDate, description, talla, color, colorBasico, status, name, variation, primaryCategory, categories, browseNodes, brand, businessUnits, price, taxClass, shipmentType, productId, conditionType, productData, stock, volumetricWeight, productGroup)];
    }
}
exports.UpdateProductDTO = UpdateProductDTO;
