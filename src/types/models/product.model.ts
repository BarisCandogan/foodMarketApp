export interface ProductModel {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  images?: string[];
}

export interface ProductResponse {
  products: ProductModel[];
  total: number;
  skip: number;
  limit: number;
}
