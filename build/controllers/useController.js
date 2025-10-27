"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildMultipleProducts = exports.buildProduct = exports.deleteProduct = void 0;
const xmlbuilder2_1 = require("xmlbuilder2");
const deleteProduct = (sellerSku) => {
    /* EJEMPLO XML DELETE:
        <?xml version="1.0" encoding="UTF-8" ?>
        <Request>
            <Product>
                <SellerSku>297afb9c989c6ad</SellerSku>
            </Product>
        <Product>
            <SellerSku>1b71ff01983241f</SellerSku>
            </Product>
        </Request>
    */
    const xml = (0, xmlbuilder2_1.create)({ version: '1.0', encoding: 'UTF-8' })
        .ele('Request')
        .ele('Product')
        .ele('SellerSku').txt(sellerSku).up()
        .ele('Request');
    console.log(xml);
    return xml;
};
exports.deleteProduct = deleteProduct;
const buildProduct = (product) => {
    const xml = (0, xmlbuilder2_1.create)({ version: '1.0', encoding: 'UTF-8' })
        .ele('Request')
        .ele('Product')
        .ele('SellerSku').txt(product.sellerSku).up()
        .ele('ParentSku').up()
        .ele('Name').txt(product.name).up()
        .ele('PrimaryCategory').txt(product.primaryCategory).up()
        .ele('Description').txt(product.description).up()
        .ele('Brand').txt(product.brand).up()
        .ele('ProductId').txt(product.productId).up()
        .ele('Variation').txt(product.variation).up()
        .ele('Color').txt(product.color).up()
        .ele('ColorBasico').txt(product.colorBasico).up()
        .ele('Talla').txt(product.talla).up()
        .ele('BusinessUnits')
        .ele('BusinessUnit')
        .ele('OperatorCode').txt(product.operatorCode).up()
        .ele('Price').txt(product.price.toString()).up()
        .ele('SpecialPrice').txt(product.specialPrice.toString()).up()
        .ele('SpecialFromDate').txt(product.specialFromDate).up()
        .ele('SpecialToDate').txt(product.specialToDate).up()
        .ele('Stock').txt(product.stock.toString()).up()
        .ele('Status').txt(product.status).up()
        .up()
        .up()
        .ele('ProductData')
        .ele('ConditionType').txt(product.conditionType).up()
        .ele('PackageHeight').txt(product.packageHeight.toString()).up()
        .ele('PackageWidth').txt(product.packageWidth.toString()).up()
        .ele('PackageLength').txt(product.packageLength.toString()).up()
        .ele('PackageWeight').txt(product.packageWeight.toString()).up()
        .ele('DisciplinaZapatillas').txt(product.disciplinaZapatillas).up()
        .ele('Genero').txt(product.genero).up()
        .up()
        .up()
        .up()
        .end({ prettyPrint: true });
    console.log(xml);
    return xml;
};
exports.buildProduct = buildProduct;
const buildMultipleProducts = (products) => {
    /* Example:
        <?xml version="1.0" encoding="UTF-8" ?>
<Request>
    <Product>
        <SellerSku>SKU-TEST-12345</SellerSku>
        <Name>PRODUCT TEST - TEST - TEST</Name>
        <PrimaryCategory>811</PrimaryCategory>
        <Description>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</Description>
        <Brand>EPATE</Brand>
        <ProductId>4066749430450</ProductId>
        <Variation>US 7</Variation>
        <Color>Blanco</Color>
        <ColorBasico>Blanco</ColorBasico>
        <Talla>39</Talla>
        <BusinessUnits>
            <BusinessUnit>
                <OperatorCode>facl</OperatorCode>
                <Price>59990</Price>
                <SpecialPrice>35990</SpecialPrice>
                <SpecialFromDate>2023-05-26 00:00:00</SpecialFromDate>
                <SpecialToDate>2023-10-31 23:59:59</SpecialToDate>
                <Stock>36</Stock>
                <Status>active</Status>
            </BusinessUnit>
        </BusinessUnits>
        <ProductData>
            <ConditionType>Nuevo</ConditionType>
            <PackageHeight>10</PackageHeight>
            <PackageWidth>10</PackageWidth>
            <PackageLength>10</PackageLength>
            <PackageWeight>1</PackageWeight>
            <DisciplinaZapatillas>Tenis</DisciplinaZapatillas>
            <Genero>Mujer</Genero>
        </ProductData>
    </Product>
    <Product>
        <SellerSku>SKU-TEST-78905</SellerSku>
        <Name>PRODUCT TEST - TEST - TEST</Name>
        <PrimaryCategory>811</PrimaryCategory>
        <Description>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</Description>
        <Brand>EPATE</Brand>
        <ProductId>4066749430450</ProductId>
        <Variation>US 7</Variation>
        <Color>Azul</Color>
        <ColorBasico>Rojo</ColorBasico>
        <Talla>38</Talla>
        <BusinessUnits>
            <BusinessUnit>
                <OperatorCode>facl</OperatorCode>
                <Price>59990</Price>
                <SpecialPrice>35990</SpecialPrice>
                <SpecialFromDate>2023-05-26 00:00:00</SpecialFromDate>
                <SpecialToDate>2023-10-31 23:59:59</SpecialToDate>
                <Stock>36</Stock>
                <Status>active</Status>
            </BusinessUnit>
        </BusinessUnits>
        <ProductData>
            <ConditionType>Nuevo</ConditionType>
            <PackageHeight>10</PackageHeight>
            <PackageWidth>10</PackageWidth>
            <PackageLength>10</PackageLength>
            <PackageWeight>1</PackageWeight>
            <DisciplinaZapatillas>Tenis</DisciplinaZapatillas>
            <Genero>Mujer</Genero>
        </ProductData>
    </Product>
</Request>
    */
    const xml = (0, xmlbuilder2_1.create)({ version: '1.0', encoding: 'UTF-8' })
        .ele('Request');
    products.forEach(product => {
        xml.ele('Product')
            .ele('SellerSku').txt(product.sellerSku).up()
            .ele('Name').txt(product.name).up()
            .ele('PrimaryCategory').txt(product.primaryCategory).up()
            .ele('Description').txt(product.description).up()
            .ele('Brand').txt(product.brand).up()
            .ele('ProductId').txt(product.productId).up()
            .ele('Variation').txt(product.variation).up()
            .ele('Color').txt(product.color).up()
            .ele('ColorBasico').txt(product.colorBasico).up()
            .ele('Talla').txt(product.talla).up()
            .ele('BusinessUnits')
            .ele('BusinessUnit')
            .ele('OperatorCode').txt(product.operatorCode).up()
            .ele('Price').txt(product.price.toString()).up()
            .ele('SpecialPrice').txt(product.specialPrice.toString()).up()
            .ele('SpecialFromDate').txt(product.specialFromDate).up()
            .ele('SpecialToDate').txt(product.specialToDate).up()
            .ele('Stock').txt(product.stock.toString()).up()
            .ele('Status').txt(product.status).up()
            .up()
            .up()
            .ele('ProductData')
            .ele('ConditionType').txt(product.conditionType).up()
            .ele('PackageHeight').txt(product.packageHeight.toString()).up()
            .ele('PackageWidth').txt(product.packageWidth.toString()).up()
            .ele('PackageLength').txt(product.packageLength.toString()).up()
            .ele('PackageWeight').txt(product.packageWeight.toString()).up()
            .ele('DisciplinaZapatillas').txt(product.disciplinaZapatillas).up()
            .ele('Genero').txt(product.genero).up()
            .up()
            .up()
            .up();
    });
    const xmlString = xml.end({ prettyPrint: true });
    return xmlString;
};
exports.buildMultipleProducts = buildMultipleProducts;
