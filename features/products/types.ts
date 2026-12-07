export interface Dimensions{
    width:number;
    height:number;
    depth:number;
}

export interface Reviews{
    rating:number;
    comment:string;
    date:string;
    reviewerName:string;
    reviewerEmail:string;
}

export interface ProductMeta{
    createdAt:string;
    updatedAt:string;
    barcode:string;
    qrCode:string;
}

export interface Product {
    id: number;
    title: string;
    description: string;
    category: string;
    price:number;
    discountPercentage:number;
    rating:number;
    stock:number;
    tags:string[];
    brand:string;
    sku:string;
    weight:number;
    dimensions:Dimensions;
    warrantyInformation:string;
    shippingInformation:string;
    availabilityStatus:string;
    reviews:Reviews[];
    returnPolicy:string;
    minimumOrderQuantity?: number;
    meta:ProductMeta;
    images: string[];
    thumbnail:string;
}

export interface ProductsResponse{
    products:Product[];
    total:number;
    skip:number;
    limit:number;
}

export interface Category {
    slug:string;
    name: string;
    url: string;
}

export type ProductSortField = "title" | "price" | "rating";
export type SortOrder = "asc" | "desc";

export interface ProductQueryParams {
    q?: string;
    category?: string;
    sortBy?:ProductSortField;
    order?:SortOrder;
    page?: number;
    limit?: number;
}

export interface ProductVariant {
    id:string;
    label:string;
    sku:string;
    price:number;
    stock:number;
    badge?:string;
}