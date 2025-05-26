export interface ProductType {
 id: string;
 name: string;
 description: string;
 images: string[];
 price: number;
 offerPrice?: number;
 category: string;
 date: string;
}

export interface FinalProductsType {
 products: ProductType[];
 totalProducts: number;
 filteredProducts: ProductType[];
 categories: string[];
 names: string[];
 productPerPage: number;
 totalPages: number;
 startIndex: number;
 endIndex: number;
}
