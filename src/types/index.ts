interface ProductParams {
    sellerSku: string;
    name: string;
    primaryCategory: string;
    description: string;
    brand: string;
    productId: string;
    variation: string;
    color: string;
    colorBasico: string;
    talla: string;
    operatorCode: string;
    price: number;
    specialPrice: number;
    specialFromDate: string;
    specialToDate: string;
    stock: number;
    status: string;
    conditionType: string;
    packageHeight: number;
    packageWidth: number;
    packageLength: number;
    packageWeight: number;
    disciplinaZapatillas: string;
    genero: string;
  }

export default ProductParams;