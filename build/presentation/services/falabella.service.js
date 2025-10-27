"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FalabellaService = void 0;
const axios_1 = __importDefault(require("axios"));
const xmlbuilder2_1 = require("xmlbuilder2");
const crypto_1 = __importDefault(require("crypto"));
const domain_1 = require("../../domain");
const envs_1 = __importDefault(require("../../config/envs"));
class FalabellaService {
    constructor() {
        this.baseParams = {
            Version: '1.0',
            Format: 'JSON',
            Timestamp: new Date().toISOString(),
        };
    }
    updateProductXML(product) {
        const root = (0, xmlbuilder2_1.create)({ version: '1.0', encoding: 'UTF-8' });
        const productNode = root.ele('Product');
        productNode.ele('SellerSku', product.sellerSku);
        if (product.shopSku) {
            productNode.ele('ShopSku', product.shopSku);
        }
        // if (product.shortDescription) {
        //   productNode.ele('ShortDescription', product.shortDescription);
        // }
        if (product.name) {
            productNode.ele('Name', product.name);
        }
        if (product.variation) {
            productNode.ele('Variation', product.variation);
        }
        if (product.parentSku) {
            productNode.ele('ParentSku', product.parentSku);
        }
        if (product.productId) {
            productNode.ele('ProductId', product.productId);
        }
        if (product.url) {
            productNode.ele('Url', product.url);
        }
        if (product.contentScore) {
            productNode.ele('ContentScore', product.contentScore);
        }
        if (product.description) {
            productNode.ele('Description', product.description);
        }
        if (product.taxClass) {
            productNode.ele('TaxClass', product.taxClass);
        }
        if (product.brand) {
            productNode.ele('Brand', product.brand);
        }
        if (product.primaryCategory) {
            productNode.ele('PrimaryCategory', product.primaryCategory);
        }
        if (product.qcStatus) {
            productNode.ele('QCStatus', product.qcStatus);
        }
        if (product.mainImage) {
            productNode.ele('MainImage', product.mainImage);
        }
        if (product.businessUnits && product.businessUnits.length > 0) {
            const businessUnitsNode = productNode.ele('BusinessUnits');
            product.businessUnits.forEach(bu => {
                const businessUnitNode = businessUnitsNode.ele('BusinessUnit');
                businessUnitNode.ele('OperatorCode', bu.operatorCode);
                if (bu.businessUnit) {
                    businessUnitNode.ele('BusinessUnit', bu.businessUnit);
                }
                if (bu.price) {
                    businessUnitNode.ele('Price', bu.price.toString());
                }
                if (bu.specialPrice) {
                    businessUnitNode.ele('SpecialPrice', bu.specialPrice.toString());
                }
                if (bu.specialFromDate) {
                    businessUnitNode.ele('SpecialFromDate', bu.specialFromDate);
                }
                if (bu.specialToDate) {
                    businessUnitNode.ele('SpecialToDate', bu.specialToDate);
                }
                if (bu.stock) {
                    businessUnitNode.ele('Stock', bu.stock.toString());
                }
                if (bu.status) {
                    businessUnitNode.ele('Status', bu.status);
                }
                if (bu.isPublished) {
                    businessUnitNode.ele('isPublished', bu.isPublished);
                }
            });
        }
        if (product.productData) {
            const productDataNode = productNode.ele('ProductData');
            if (product.productData.model) {
                productDataNode.ele('model', product.productData.model);
            }
            if (product.productData.productionCountry) {
                productDataNode.ele('productionCountry', product.productData.productionCountry);
            }
            if (product.productData.deportivo) {
                productDataNode.ele('deportivo', product.productData.deportivo);
            }
            if (product.productData.colorBasico) {
                productDataNode.ele('colorBasico', product.productData.colorBasico);
            }
            if (product.productData.conditionType) {
                productDataNode.ele('ConditionType', product.productData.conditionType);
            }
            if (product.productData.sellerWarranty) {
                productDataNode.ele('sellerWarranty', product.productData.sellerWarranty);
            }
            if (product.productData.packageHeight) {
                productDataNode.ele('PackageHeight', product.productData.packageHeight.toString());
            }
            if (product.productData.packageWidth) {
                productDataNode.ele('PackageWidth', product.productData.packageWidth.toString());
            }
            if (product.productData.packageLength) {
                productDataNode.ele('PackageLength', product.productData.packageLength.toString());
            }
            if (product.productData.packageWeight) {
                productDataNode.ele('PackageWeight', product.productData.packageWeight.toString());
            }
        }
        return root.end({ prettyPrint: true });
    }
    generateSignature(params, apiKey) {
        // Sort parameters by name.
        const sortedParameters = {};
        Object.keys(params).sort().forEach(key => {
            sortedParameters[key] = params[key];
        });
        // URL encode the parameters.
        const encoded = [];
        for (const [name, value] of Object.entries(sortedParameters)) {
            encoded.push(encodeURIComponent(name) + '=' + encodeURIComponent(value));
        }
        // Concatenar los parámetros ordenados y codificados en URL en una cadena.
        const concatenated = encoded.join('&');
        return crypto_1.default.createHmac('sha256', apiKey).update(concatenated).digest('hex');
    }
    obtenerMarcas(authDTO) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c, _d, _e;
            const params = Object.assign(Object.assign({}, this.baseParams), { Timestamp: new Date().toISOString(), UserID: authDTO.userId, Action: "GetBrands" });
            params['Signature'] = this.generateSignature(params, authDTO.apiKey);
            try {
                const { data } = yield axios_1.default.get(envs_1.default.FALABELLA_URI, { params });
                if (data.hasOwnProperty('ErrorResponse'))
                    return { error: (_b = (_a = data.ErrorResponse) === null || _a === void 0 ? void 0 : _a.Head) === null || _b === void 0 ? void 0 : _b.ErrorMessage };
                return (_e = (_d = (_c = data.SuccessResponse) === null || _c === void 0 ? void 0 : _c.Body) === null || _d === void 0 ? void 0 : _d.Brands) === null || _e === void 0 ? void 0 : _e.Brand;
            }
            catch (error) {
                console.log(error);
                throw domain_1.CustomError.internalServer('Error en el servidor, intente mas tarde');
            }
        });
    }
    obtenerProductos(authDTO, q) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c, _d, _e, _f;
            const params = Object.assign(Object.assign(Object.assign({}, this.baseParams), { Timestamp: new Date().toISOString(), UserID: authDTO.userId, Action: "GetProducts" }), q);
            console.log(params);
            params['Signature'] = this.generateSignature(params, authDTO.apiKey);
            try {
                const { data } = yield axios_1.default.get(envs_1.default.FALABELLA_URI, { params });
                if (data.hasOwnProperty('ErrorResponse'))
                    return { error: (_b = (_a = data.ErrorResponse) === null || _a === void 0 ? void 0 : _a.Head) === null || _b === void 0 ? void 0 : _b.ErrorMessage };
                return (_f = (_e = (_d = (_c = data.SuccessResponse) === null || _c === void 0 ? void 0 : _c.Body) === null || _d === void 0 ? void 0 : _d.Products) === null || _e === void 0 ? void 0 : _e.Product) !== null && _f !== void 0 ? _f : [];
            }
            catch (error) {
                console.log(error);
                throw domain_1.CustomError.internalServer('Error en el servidor, intente mas tarde');
            }
        });
    }
    obtenerCategorias(authDTO) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c, _d, _e;
            const params = Object.assign(Object.assign({}, this.baseParams), { Timestamp: new Date().toISOString(), UserID: authDTO.userId, Action: "GetCategoryTree" });
            params['Signature'] = this.generateSignature(params, authDTO.apiKey);
            try {
                const { data } = yield axios_1.default.get(envs_1.default.FALABELLA_URI, { params });
                if (data.hasOwnProperty('ErrorResponse'))
                    return { error: (_b = (_a = data.ErrorResponse) === null || _a === void 0 ? void 0 : _a.Head) === null || _b === void 0 ? void 0 : _b.ErrorMessage };
                return (_e = (_d = (_c = data.SuccessResponse) === null || _c === void 0 ? void 0 : _c.Body) === null || _d === void 0 ? void 0 : _d.Categories) === null || _e === void 0 ? void 0 : _e.Category;
            }
            catch (error) {
                console.log(error);
                throw domain_1.CustomError.internalServer('Error en el servidor, intente mas tarde');
            }
        });
    }
    obtenerAtributos(authDTO, category) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c, _d;
            const params = Object.assign(Object.assign({}, this.baseParams), { Timestamp: new Date().toISOString(), UserID: authDTO.userId, Action: "GetCategoryAttributes", PrimaryCategory: category });
            params['Signature'] = this.generateSignature(params, authDTO.apiKey);
            try {
                const { data } = yield axios_1.default.get(envs_1.default.FALABELLA_URI, { params });
                if (data.hasOwnProperty('ErrorResponse'))
                    return { error: (_b = (_a = data.ErrorResponse) === null || _a === void 0 ? void 0 : _a.Head) === null || _b === void 0 ? void 0 : _b.ErrorMessage };
                return (_d = (_c = data.SuccessResponse) === null || _c === void 0 ? void 0 : _c.Body) === null || _d === void 0 ? void 0 : _d.Attribute;
            }
            catch (error) {
                console.log(error);
                throw domain_1.CustomError.internalServer('Error en el servidor, intente mas tarde');
            }
        });
    }
    obtenerPuntosContenido(authDTO, category) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b;
            const params = Object.assign(Object.assign({}, this.baseParams), { Timestamp: new Date().toISOString(), UserID: authDTO.userId, Action: "GetContentScore", PrimaryCategory: category, Operator: "facl" });
            params['Signature'] = this.generateSignature(params, authDTO.apiKey);
            try {
                const { data } = yield axios_1.default.get(envs_1.default.FALABELLA_URI, { params });
                console.log(data);
                if (data.hasOwnProperty('ErrorResponse'))
                    return { error: (_b = (_a = data.ErrorResponse) === null || _a === void 0 ? void 0 : _a.Head) === null || _b === void 0 ? void 0 : _b.ErrorMessage };
                return data;
            }
            catch (error) {
                console.log(error);
                throw domain_1.CustomError.internalServer('Error en el servidor, intente mas tarde');
            }
        });
    }
    updateStock(authDTO, updateStockDTO) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c, _d;
            const params = Object.assign(Object.assign({}, this.baseParams), { Timestamp: new Date().toISOString(), UserID: authDTO.userId, Action: "ProductUpdate" });
            params['Signature'] = this.generateSignature(params, authDTO.apiKey);
            // Construir XML
            const xml = (0, xmlbuilder2_1.create)({ version: '1.0', encoding: 'UTF-8' })
                .ele('Request')
                .ele('Product')
                .ele('SellerSku').txt(updateStockDTO.sellerSku).up()
                .ele('BusinessUnits')
                .ele('BusinessUnit')
                .ele('OperatorCode').txt('facl').up()
                .ele('Stock').txt(updateStockDTO.stock.toString()).up()
                .end({ prettyPrint: true });
            console.log(xml);
            try {
                const { data } = yield axios_1.default.post(envs_1.default.FALABELLA_URI, xml, { params });
                console.log(data);
                if (data.hasOwnProperty('ErrorResponse'))
                    return { error: (_b = (_a = data.ErrorResponse) === null || _a === void 0 ? void 0 : _a.Head) === null || _b === void 0 ? void 0 : _b.ErrorMessage };
                return {
                    msg: 'Stock actualizado correctamente',
                    requestId: (_d = (_c = data.SuccessResponse) === null || _c === void 0 ? void 0 : _c.Head) === null || _d === void 0 ? void 0 : _d.RequestId,
                };
            }
            catch (error) {
                console.log(error);
                throw domain_1.CustomError.internalServer('Error en el servidor, intente mas tarde');
            }
        });
    }
    updateProduct(authDTO, updateProductDTO) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b;
            const params = Object.assign(Object.assign({}, this.baseParams), { Timestamp: new Date().toISOString(), UserID: authDTO.userId, Action: "ProductUpdate" });
            params['Signature'] = this.generateSignature(params, authDTO.apiKey);
            // Construir XML
            const xml = this.updateProductXML(updateProductDTO);
            console.log(xml);
            // const xml = create({ version: '1.0', encoding: 'UTF-8' })
            //     .ele('Request')
            //     .ele('Product')
            //     .ele('SellerSku').txt( updateStockDTO.sellerSku ).up()
            //     .ele('BusinessUnits')
            //     .ele('BusinessUnit')
            //     .ele('OperatorCode').txt( 'facl' ).up()
            //     .ele('Stock').txt( updateStockDTO.stock.toString() ).up()
            //     .end({ prettyPrint: true });
            try {
                const { data } = yield axios_1.default.get(envs_1.default.FALABELLA_URI, { params });
                console.log(data);
                if (data.hasOwnProperty('ErrorResponse'))
                    return { error: (_b = (_a = data.ErrorResponse) === null || _a === void 0 ? void 0 : _a.Head) === null || _b === void 0 ? void 0 : _b.ErrorMessage };
                return data;
            }
            catch (error) {
                console.log(error);
                throw domain_1.CustomError.internalServer('Error en el servidor, intente mas tarde');
            }
        });
    }
    obtenerFeeds(authDTO) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c, _d;
            const params = Object.assign(Object.assign({}, this.baseParams), { Timestamp: new Date().toISOString(), UserID: authDTO.userId, Action: "FeedList" });
            params['Signature'] = this.generateSignature(params, authDTO.apiKey);
            try {
                const { data } = yield axios_1.default.get(envs_1.default.FALABELLA_URI, { params });
                if (data.hasOwnProperty('ErrorResponse'))
                    return { error: (_b = (_a = data.ErrorResponse) === null || _a === void 0 ? void 0 : _a.Head) === null || _b === void 0 ? void 0 : _b.ErrorMessage };
                return (_d = (_c = data.SuccessResponse) === null || _c === void 0 ? void 0 : _c.Body) === null || _d === void 0 ? void 0 : _d.Feed;
            }
            catch (error) {
                console.log(error);
                throw domain_1.CustomError.internalServer('Error en el servidor, intente mas tarde');
            }
        });
    }
    obtenerFeed(authDTO, feed) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c, _d;
            const params = Object.assign(Object.assign({}, this.baseParams), { Timestamp: new Date().toISOString(), UserID: authDTO.userId, Action: "FeedStatus", FeedID: feed });
            params['Signature'] = this.generateSignature(params, authDTO.apiKey);
            // try {
            const { data } = yield axios_1.default.get(envs_1.default.FALABELLA_URI, { params });
            if (data.hasOwnProperty('ErrorResponse'))
                // return {error: data.ErrorResponse?.Head?.ErrorMessage}
                throw domain_1.CustomError.badRequest((_b = (_a = data.ErrorResponse) === null || _a === void 0 ? void 0 : _a.Head) === null || _b === void 0 ? void 0 : _b.ErrorMessage);
            return (_d = (_c = data.SuccessResponse) === null || _c === void 0 ? void 0 : _c.Body) === null || _d === void 0 ? void 0 : _d.FeedDetail;
            // } catch (error) {
            //     console.log(error);
            //     throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
            // }
        });
    }
    getOrderItems(authDTO, orderId) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c, _d, _e;
            const params = Object.assign(Object.assign({}, this.baseParams), { Timestamp: new Date().toISOString(), UserID: authDTO.userId, Action: "GetOrderItems", OrderId: orderId });
            params['Signature'] = this.generateSignature(params, authDTO.apiKey);
            // try {
            const { data } = yield axios_1.default.get(envs_1.default.FALABELLA_URI, { params });
            if (data.hasOwnProperty('ErrorResponse'))
                // return {error: data.ErrorResponse?.Head?.ErrorMessage}
                throw domain_1.CustomError.badRequest((_b = (_a = data.ErrorResponse) === null || _a === void 0 ? void 0 : _a.Head) === null || _b === void 0 ? void 0 : _b.ErrorMessage);
            const orderItems = (_e = (_d = (_c = data.SuccessResponse) === null || _c === void 0 ? void 0 : _c.Body) === null || _d === void 0 ? void 0 : _d.OrderItems) === null || _e === void 0 ? void 0 : _e.OrderItem;
            return Array.isArray(orderItems) ? orderItems : new Array(orderItems);
            // } catch (error) {
            //     console.log(error);
            //     throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
            // }
        });
    }
    getOrders(authDTO, extraParams) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
            const params = Object.assign(Object.assign(Object.assign({}, this.baseParams), { Timestamp: new Date().toISOString(), UserID: authDTO.userId, Action: "GetOrders" }), extraParams);
            params['Signature'] = this.generateSignature(params, authDTO.apiKey);
            // try {
            const { data } = yield axios_1.default.get(envs_1.default.FALABELLA_URI, { params });
            if (data.hasOwnProperty('ErrorResponse'))
                return { error: (_b = (_a = data.ErrorResponse) === null || _a === void 0 ? void 0 : _a.Head) === null || _b === void 0 ? void 0 : _b.ErrorMessage };
            return {
                "results": (_e = (_d = (_c = data.SuccessResponse) === null || _c === void 0 ? void 0 : _c.Body) === null || _d === void 0 ? void 0 : _d.Orders) === null || _e === void 0 ? void 0 : _e.Order,
                "paging": {
                    "total": +((_g = (_f = data.SuccessResponse) === null || _f === void 0 ? void 0 : _f.Head) === null || _g === void 0 ? void 0 : _g.TotalCount),
                    "offset": params.Offset,
                    "limit": params.Limit
                },
            };
            return (_k = (_j = (_h = data.SuccessResponse) === null || _h === void 0 ? void 0 : _h.Body) === null || _j === void 0 ? void 0 : _j.Orders) === null || _k === void 0 ? void 0 : _k.Order;
            // } catch (error) {
            //     console.log(error);
            //     throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
            // }
        });
    }
    getOrder(authDTO, orderId) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a, _b, _c, _d, _e;
            const params = Object.assign(Object.assign({}, this.baseParams), { Timestamp: new Date().toISOString(), UserID: authDTO.userId, Action: "GetOrder", OrderId: orderId });
            params['Signature'] = this.generateSignature(params, authDTO.apiKey);
            // try {
            const { data } = yield axios_1.default.get(envs_1.default.FALABELLA_URI, { params });
            if (data.hasOwnProperty('ErrorResponse'))
                // return {error: data.ErrorResponse?.Head?.ErrorMessage}
                throw domain_1.CustomError.badRequest((_b = (_a = data.ErrorResponse) === null || _a === void 0 ? void 0 : _a.Head) === null || _b === void 0 ? void 0 : _b.ErrorMessage);
            return (_e = (_d = (_c = data.SuccessResponse) === null || _c === void 0 ? void 0 : _c.Body) === null || _d === void 0 ? void 0 : _d.Orders) === null || _e === void 0 ? void 0 : _e.Order;
            // } catch (error) {
            //     console.log(error);
            //     throw CustomError.internalServer( 'Error en el servidor, intente mas tarde' );
            // }
        });
    }
}
exports.FalabellaService = FalabellaService;
