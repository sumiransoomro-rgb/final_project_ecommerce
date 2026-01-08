
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  features: string[];
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
}

export type Category = 'All' | 'Tech' | 'Home' | 'Lifestyle';
