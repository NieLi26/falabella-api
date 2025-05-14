"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateProductDTO = void 0;
class CreateProductDTO {
    constructor(Name, Variation, Color, ColorBasico, Talla, PrimaryCategory, Description, Brand, BusinessUnits, // Subsection
    OperatorCode, SpecialPrice, SpecialFromDate, SpecialToDate, sellerSku, ParentSku, Status, Categories, BrowseNodes, Price, TaxClass, ShipmentType, ProductId, ConditionType, ProductData, Stock, VolumetricWeight, ProductGroup) {
        this.Name = Name;
        this.Variation = Variation;
        this.Color = Color;
        this.ColorBasico = ColorBasico;
        this.Talla = Talla;
        this.PrimaryCategory = PrimaryCategory;
        this.Description = Description;
        this.Brand = Brand;
        this.BusinessUnits = BusinessUnits;
        this.OperatorCode = OperatorCode;
        this.SpecialPrice = SpecialPrice;
        this.SpecialFromDate = SpecialFromDate;
        this.SpecialToDate = SpecialToDate;
        this.sellerSku = sellerSku;
        this.ParentSku = ParentSku;
        this.Status = Status;
        this.Categories = Categories;
        this.BrowseNodes = BrowseNodes;
        this.Price = Price;
        this.TaxClass = TaxClass;
        this.ShipmentType = ShipmentType;
        this.ProductId = ProductId;
        this.ConditionType = ConditionType;
        this.ProductData = ProductData;
        this.Stock = Stock;
        this.VolumetricWeight = VolumetricWeight;
        this.ProductGroup = ProductGroup;
    }
}
exports.CreateProductDTO = CreateProductDTO;
