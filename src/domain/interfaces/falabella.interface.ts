

interface BaseParams {
  UserID: string;
  Action: string;
  Format: string;
  Version: string;
  Timestamp: string;
  Signature: string;
}

export interface BrandParams extends BaseParams {}
export interface ProductParams extends BaseParams {}
export interface CategoryParams extends BaseParams {}
export interface AtributteParams extends BaseParams {
    PrimaryCategory: string;
}


export interface ProductData {
  sellerSku: string;
  operatorCode: string;
  specialPrice?: number;
  specialFromDate?: string;
  specialToDate?: string;
  description?: string;
  talla?: string;
  color?: string;
  colorBasico?: string;
  status?: string;
  name?: string;
  variation?: string;
  primaryCategory?: number;
  categories?: string;
  browseNodes?: string;
  brand?: string;
  businessUnits?: BusinessUnitData[];
  price?: number;
  taxClass?: string;
  shipmentType?: string;
  productId?: string;
  conditionType?: string;
  productData?: ProductPackageData;
  stock?: number;
  volumetricWeight?: number;
  productGroup?: string;
  shortDescription?: string; // Ejemplo de campo adicional
  parentSku?: string; // Ejemplo de campo adicional
}

interface BusinessUnitData {
  operatorCode: string;
  price?: number;
  specialPrice?: number;
  specialFromDate?: string;
  specialToDate?: string;
  stock?: number;
  status?: string;
}

interface ProductPackageData {
  conditionType?: string;
  packageHeight?: number;
  packageWidth?: number;
  packageLength?: number;
  packageWeight?: number;
}