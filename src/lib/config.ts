import { slugify } from "./utils";

export const currency: string = "$";
export const PRODUCTS_PER_PAGE: number = 8;

export const productLink = (name: string, sku: string) => {
 return `/products/${slugify(name)}/id/${sku}`;
};
