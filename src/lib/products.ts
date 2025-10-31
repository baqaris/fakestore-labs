


//src\lib\products.ts
import { api } from "./api"


export type RawProduct = {
  id:number;
  price:number;
  image:string;
  title:string;
  description?:string;
  category?:string;

}

export async function fetchProduct(signal:AbortSignal){
  const res = await api.get<RawProduct[]>("/products", {signal, timeout:7000});
  return res.data;
}

export async function fetchProductById(id:number, signal:AbortSignal){
  if(!Number.isFinite(id) || id <= 0) throw new Error("Invalid product id");
  const resById = await api.get<RawProduct>(`/products/${id}`, {signal, timeout:7000});
  return resById.data;
};