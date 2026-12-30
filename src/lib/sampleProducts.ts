import { ProductType } from "@/types/product";

// Demo catalogue, used when no products API is configured or reachable.
export const sampleProducts: ProductType[] = [
 {
  "id": "1",
  "sku": "demo-1",
  "name": "Wall-Mounted Vanity Set",
  "category": "vanitory",
  "description": "A floating vanity shelf with drawer, mirror and matching shell chair.",
  "wood_type": "Birch",
  "finish": "Matte",
  "dimensions": {
   "width": 90,
   "depth": 40,
   "height": 75
  },
  "price": 189,
  "weight": 9.0,
  "image_path": "/images/product1.jpg",
  "stock": 12,
  "status": "active",
  "created_at": "2025-01-01",
  "updated_at": "2025-01-01",
  "featured": true
 },
 {
  "id": "2",
  "sku": "demo-2",
  "name": "Tan Leather Sofa",
  "category": "sofa",
  "description": "A three-seat sofa in tan leather on slim wooden legs.",
  "wood_type": "Oak",
  "finish": "Natural",
  "dimensions": {
   "width": 210,
   "depth": 90,
   "height": 82
  },
  "price": 849,
  "weight": 51.7,
  "image_path": "/images/product2.jpg",
  "stock": 12,
  "status": "active",
  "created_at": "2025-01-02",
  "updated_at": "2025-01-02",
  "featured": true
 },
 {
  "id": "3",
  "sku": "demo-3",
  "name": "Rattan Accent Chair",
  "category": "chair",
  "description": "A light woven chair for reading corners and entryways.",
  "wood_type": "Rattan",
  "finish": "Dark stain",
  "dimensions": {
   "width": 48,
   "depth": 52,
   "height": 90
  },
  "price": 129,
  "weight": 7.5,
  "image_path": "/images/product3.jpg",
  "stock": 12,
  "status": "active",
  "created_at": "2025-01-03",
  "updated_at": "2025-01-03",
  "featured": false
 },
 {
  "id": "4",
  "sku": "demo-4",
  "name": "Mustard Armchair",
  "category": "chair",
  "description": "A compact armchair in mustard fabric with tapered legs.",
  "wood_type": "Beech",
  "finish": "Walnut stain",
  "dimensions": {
   "width": 74,
   "depth": 80,
   "height": 88
  },
  "price": 319,
  "weight": 17.4,
  "image_path": "/images/product4.jpg",
  "stock": 12,
  "status": "active",
  "created_at": "2025-01-04",
  "updated_at": "2025-01-04",
  "featured": true
 },
 {
  "id": "5",
  "sku": "demo-5",
  "name": "Tufted Cream Chair",
  "category": "chair",
  "description": "A button-tufted low-back chair with turned legs.",
  "wood_type": "Rubberwood",
  "finish": "White",
  "dimensions": {
   "width": 62,
   "depth": 60,
   "height": 78
  },
  "price": 239,
  "weight": 9.7,
  "image_path": "/images/product5.jpg",
  "stock": 12,
  "status": "active",
  "created_at": "2025-01-05",
  "updated_at": "2025-01-05",
  "featured": false
 },
 {
  "id": "6",
  "sku": "demo-6",
  "name": "Black Bar Stool",
  "category": "stool",
  "description": "A moulded seat on wooden legs with a steel footrest.",
  "wood_type": "Beech",
  "finish": "Black",
  "dimensions": {
   "width": 46,
   "depth": 48,
   "height": 105
  },
  "price": 99,
  "weight": 7.7,
  "image_path": "/images/product6.jpg",
  "stock": 12,
  "status": "active",
  "created_at": "2025-01-06",
  "updated_at": "2025-01-06",
  "featured": true
 },
 {
  "id": "7",
  "sku": "demo-7",
  "name": "Blue Lounge Chair",
  "category": "chair",
  "description": "A rounded lounge chair upholstered in blue fabric.",
  "wood_type": "Ash",
  "finish": "Natural",
  "dimensions": {
   "width": 72,
   "depth": 70,
   "height": 80
  },
  "price": 279,
  "weight": 13.4,
  "image_path": "/images/product7.jpg",
  "stock": 12,
  "status": "active",
  "created_at": "2025-01-07",
  "updated_at": "2025-01-07",
  "featured": false
 },
 {
  "id": "8",
  "sku": "demo-8",
  "name": "Green Velvet Armchair",
  "category": "chair",
  "description": "A mid-century frame with deep green cushions.",
  "wood_type": "Walnut",
  "finish": "Oiled",
  "dimensions": {
   "width": 70,
   "depth": 82,
   "height": 84
  },
  "price": 389,
  "weight": 16.1,
  "image_path": "/images/product8.jpg",
  "stock": 12,
  "status": "active",
  "created_at": "2025-01-08",
  "updated_at": "2025-01-08",
  "featured": true
 },
 {
  "id": "9",
  "sku": "demo-9",
  "name": "Cognac Two-Seater",
  "category": "sofa",
  "description": "A low two-seat sofa in cognac leather.",
  "wood_type": "Pine",
  "finish": "Black legs",
  "dimensions": {
   "width": 170,
   "depth": 85,
   "height": 76
  },
  "price": 699,
  "weight": 36.6,
  "image_path": "/images/product9.jpg",
  "stock": 12,
  "status": "active",
  "created_at": "2025-01-09",
  "updated_at": "2025-01-09",
  "featured": true
 },
 {
  "id": "10",
  "sku": "demo-10",
  "name": "Grey Tufted Sofa",
  "category": "sofa",
  "description": "A tufted three-seater in soft grey.",
  "wood_type": "Pine",
  "finish": "Natural",
  "dimensions": {
   "width": 200,
   "depth": 88,
   "height": 86
  },
  "price": 649,
  "weight": 50.5,
  "image_path": "/images/product10.jpg",
  "stock": 12,
  "status": "active",
  "created_at": "2025-01-10",
  "updated_at": "2025-01-10",
  "featured": false
 },
 {
  "id": "11",
  "sku": "demo-11",
  "name": "Family Sectional Sofa",
  "category": "sofa",
  "description": "An L-shaped sectional with room for the whole family.",
  "wood_type": "Oak",
  "finish": "Natural",
  "dimensions": {
   "width": 300,
   "depth": 180,
   "height": 85
  },
  "price": 1190,
  "weight": 153.0,
  "image_path": "/images/product11.jpg",
  "stock": 12,
  "status": "active",
  "created_at": "2025-01-11",
  "updated_at": "2025-01-11",
  "featured": false
 },
 {
  "id": "12",
  "sku": "demo-12",
  "name": "Studio Dining Chair",
  "category": "chair",
  "description": "A simple moulded dining chair on solid wood legs.",
  "wood_type": "Beech",
  "finish": "Black",
  "dimensions": {
   "width": 47,
   "depth": 53,
   "height": 82
  },
  "price": 79,
  "weight": 6.8,
  "image_path": "/images/product12.jpg",
  "stock": 12,
  "status": "active",
  "created_at": "2025-01-12",
  "updated_at": "2025-01-12",
  "featured": false
 }
];
