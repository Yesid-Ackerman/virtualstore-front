export interface Product {
  id: number;
  name: string;
  category_id?: number;
  brand?: string;
  model?: string;
  sku?: string;
  price_buy?: string;
  price_sell?: string;
  stock?: number;
  status?: number;
  avatar?: string;
  created_at?: string;
  updated_at?: string;
}

// Representa un item dentro de una venta
export interface SaleItem {
  id: number;
  sale_id?: number;
  product_id?: number;
  quantity: number;
  price_sell?: string;
  created_at?: string;
  updated_at?: string;
  product: Product;
}

// Representa una venta completa
export interface Sale {
  id: number;
  user_id: number;
  total: string;
  payment_method: string;
  status: string;
  created_at?: string;
  updated_at?: string;
  items: SaleItem[];
}

export interface MenuItem {
  label: string;
  route?: string;
  icon: string;
  expanded?: boolean;
  children?: MenuItem[];
  roles?: string[];   // 👈 opcional
}
