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