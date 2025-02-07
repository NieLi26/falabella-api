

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
