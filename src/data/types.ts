export type Category =
  | "cuadernos"
  | "lapices"
  | "mochilas"
  | "oficina"
  | "regalos"
  | "papeleria";

export type Badge = "nuevo" | "descuento" | null;

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  oldPrice?: number;
  badge?: Badge;
  image?: string;
  gallery?: string[];
  description: string;
  longDescription: string[];
  features: string[];
  stock: boolean;
}

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface ShippingInfo {
  fullName: string;
  address: string;
  city: string;
  phone: string;
}

export interface Order {
  id: string;
  createdAt: string;
  lines: { productId: string; quantity: number; unitPrice: number; name: string }[];
  subtotal: number;
  shippingCost: number;
  total: number;
  shipping: ShippingInfo;
  paymentMethod: string;
  status: "Preparando" | "Enviado" | "Entregado";
}
