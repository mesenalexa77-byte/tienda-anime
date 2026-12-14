export interface Product {
    
  id: number | string;
  name: string;
  description?: string;
  brand?: string;
  cover?: string;
  price: number | string;
  currency?: string;
  stock?: number;
  rating?: number | string;
  images?: string[];
}
export let products: Product[] = [
    
     {
    id: 1,
    name: "Smartphone Xiaomi Redmi Note 13 Pro 5G 256GB / 8GB RAM Negro",
    description: "Pantalla AMOLED de 6.67 pulgadas a 120Hz para una experiencia visual ultra fluida",
    brand: "Xiaomi",
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600&auto=format&fit=crop"
    ],
    cover: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600&auto=format&fit=crop",
    price: 5499.0,
    currency: "MXN",
    stock: 85,
    rating: 4.7
  },
  {
    id: 2,
    name: 'Laptop Lenovo IdeaPad Slim 3 15.6" FHD AMD Ryzen 5 8GB RAM 512GB SSD',
    description: "Portátil delgado y ligero con pantalla de 15.6 pulgadas Full HD antirreflejo.",
    brand: "Amazon Estados Unidos",
    images: [
      "https://images.unsplash.com/photo-1588872657578-7efd1f155ed?q=80&w=600&auto=format&fit=crop"
    ],
    cover: "https://images.unsplash.com/photo-1588872657578-7efd1f155ed?q=80&w=600&auto=format&fit=crop",
    price: 9899.00,
    currency: "MXN",
    stock: 42,
    rating: 4.8
  }
];
export function getALLProducts() {
    return products;
}