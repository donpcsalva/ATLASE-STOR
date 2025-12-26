
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: 'National Team' | 'Football' | 'Basketball' | 'Training';
  sizes: string[];
  isNew?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}
