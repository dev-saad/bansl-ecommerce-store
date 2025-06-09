export interface ProductType {
 id: string;
 name: string;
 category: string;
 description: string;
 wood_type: string;
 finish: string;
 dimensions: {
  depth: number;
  width: number;
  height: number;
 };
 price: number;
 weight: number;
 image_path: string;
 stock: number;
 sku: string;
 status: "active" | "inactive";
 created_at: string;
 updated_at: string;
 featured: boolean;
 discount_price?: number;
 tags?: string[] | null;
}

export interface ProductType2 {
 id: string;
 name: string;
 category: string;
 description: string;
 wood_type: string;
 finish: string;
 dimensions: {
  depth: number;
  width: number;
  height: number;
 };
 price: number;
 weight: number;
 image_path: string;
 stock: number;
 sku: string;
 status: "active" | "inactive";
 created_at: string;
 updated_at: string;
 featured: boolean;
 discount_price?: number;
 tags?: string[] | null;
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
