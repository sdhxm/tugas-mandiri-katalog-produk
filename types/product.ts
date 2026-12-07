
export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: Rating;
}

// Data payload saat menambah/mengubah produk
// (id dan rating dikelola oleh server)
export type NewProduct = Omit<Product, 'id' | 'rating'>;
