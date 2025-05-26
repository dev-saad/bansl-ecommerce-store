import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
 return twMerge(clsx(inputs));
}

export function formatDate(date: string) {
 return new Date(date).toLocaleDateString("en-US", {
  day: "numeric",
  month: "long",
  year: "numeric",
 });
}

export const discountPercent = (offerPrice: number, price: number) => {
 return offerPrice ? Math.round(((price - offerPrice) / price) * 100) : 0;
};

export const slugify = (name: string) =>
 name.toLowerCase().replace(/\s+/g, "-");
