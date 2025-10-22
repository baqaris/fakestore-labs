// src/lib/products.ts
import { api } from "./api";

export type RawProduct = {
  id: number;
  price: number;
  title: string;
  image: string;
  description?: string;
  category?: string;
  rate?: number;
};

export async function fetchProduct(signal?: AbortSignal) {
  const result = await api.get<RawProduct[]>("/products", { signal, timeout: 7000 });
  return result.data;
}

export async function fetchProductByid(id:number, signal:AbortSignal){
  const resId = await api.get<RawProduct>(`/products/${id}`,{signal, timeout:7000});
  return resId.data;
}
