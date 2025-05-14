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
exports.ProductDataDTO = exports.BusinessUnitDTO = exports.UpdateProductDTO = void 0;
class UpdateProductDTO {
    constructor(sellerSku, shopSku, name, variation, parentSku, productId, url, contentScore, description, taxClass, brand, primaryCategory, qcStatus, mainImage, businessUnits, images, productData) {
        this.sellerSku = sellerSku;
        this.shopSku = shopSku;
        this.name = name;
        this.variation = variation;
        this.parentSku = parentSku;
        this.productId = productId;
        this.url = url;
        this.contentScore = contentScore;
        this.description = description;
        this.taxClass = taxClass;
        this.brand = brand;
        this.primaryCategory = primaryCategory;
        this.qcStatus = qcStatus;
        this.mainImage = mainImage;
        this.businessUnits = businessUnits;
        this.images = images;
        this.productData = productData;
    }
    static create(object) {
        const { sellerSku, shopSku, name, variation, parentSku, productId, url, ContentScore, Description, TaxClass, Brand, PrimaryCategory, QCStatus, mainImage, businessUnits, images, productData, } = object;
        if (!sellerSku)
            return ['Missing sellerSku'];
        return [undefined, new UpdateProductDTO(sellerSku, shopSku, name, variation, parentSku, productId, url, ContentScore, Description, TaxClass, Brand, PrimaryCategory, QCStatus, mainImage, businessUnits, images, productData)];
    }
}
exports.UpdateProductDTO = UpdateProductDTO;
class BusinessUnitDTO {
    constructor(operatorCode, businessUnit, price, specialPrice, specialFromDate, specialToDate, stock, status, isPublished) {
        this.operatorCode = operatorCode;
        this.businessUnit = businessUnit;
        this.price = price;
        this.specialPrice = specialPrice;
        this.specialFromDate = specialFromDate;
        this.specialToDate = specialToDate;
        this.stock = stock;
        this.status = status;
        this.isPublished = isPublished;
    }
    static create(object) {
        const { operatorCode, businessUnit, price, specialPrice, specialFromDate, specialToDate, stock, status, isPublished, } = object;
        if (!operatorCode)
            return undefined; // Or throw an error if OperatorCode is mandatory
        return new BusinessUnitDTO(operatorCode, businessUnit, price, specialPrice, specialFromDate, specialToDate, stock, status, isPublished);
    }
}
exports.BusinessUnitDTO = BusinessUnitDTO;
class ProductDataDTO {
    constructor(model, productionCountry, 
    // public readonly cancelacionDeRuido?: string,
    deportivo, 
    // public readonly incluyeMicrofono?: string,
    // public readonly resistenteAlAgua?: string,
    // public readonly tipoDeCancelacionDeRuido?: string,
    // public readonly versionConexionBluetooth?: string,
    colorBasico, 
    // public readonly cuentaConBluetooth?: string,
    // public readonly tipoDeAuricular?: string,
    conditionType, sellerWarranty, packageHeight, packageWidth, packageLength, packageWeight) {
        this.model = model;
        this.productionCountry = productionCountry;
        this.deportivo = deportivo;
        this.colorBasico = colorBasico;
        this.conditionType = conditionType;
        this.sellerWarranty = sellerWarranty;
        this.packageHeight = packageHeight;
        this.packageWidth = packageWidth;
        this.packageLength = packageLength;
        this.packageWeight = packageWeight;
    }
    static create(object) {
        const { model, productionCountry, 
        // cancelacionDeRuido,
        deportivo, 
        // incluyeMicrofono,
        // resistenteAlAgua,
        // tipoDeCancelacionDeRuido,
        // versionConexionBluetooth,
        colorBasico, 
        // cuentaConBluetooth,
        // tipoDeAuricular,
        conditionType, sellerWarranty, packageHeight, packageWidth, packageLength, packageWeight, } = object;
        return new ProductDataDTO(model, productionCountry, 
        // cancelacionDeRuido,
        deportivo, 
        // incluyeMicrofono,
        // resistenteAlAgua,
        // tipoDeCancelacionDeRuido,
        // versionConexionBluetooth,
        colorBasico, 
        // cuentaConBluetooth,
        // tipoDeAuricular,
        conditionType, sellerWarranty, packageHeight, packageWidth, packageLength, packageWeight);
    }
}
exports.ProductDataDTO = ProductDataDTO;
