


//src\lib\products.ts
import { api } from "./api"

export type RawProduct = {
  id: number;
  price: number;
  image: string;
  title: string;
  description?: string;
  category?: string;
}

export type NewProduct = Omit<RawProduct, "id">;

export async function fetchProduct(signal: AbortSignal) {
  const res = await api.get<RawProduct[]>("/products", { signal, timeout: 7000 });
  return res.data;
}

export async function fetchProductById(id: number, signal: AbortSignal) {
  if (!Number.isFinite(id) || id <= 0) throw new Error("Invalid product id");
  const resById = await api.get<RawProduct>(`/products/${id}`, { signal, timeout: 7000 });
  return resById.data;
};



// creating product! i am using axios POST metord!-----------------------

  export async function fetchCreateProduct(body:NewProduct,signal?:AbortSignal):Promise<RawProduct>{
    const res = await api.post<RawProduct>(`/products`,body,{signal,timeout:7000});
    return res.data;
  }



// delete metod! -------------------- 



export async function deleteProduct(id: number, signal: AbortSignal) {
  if (!Number.isFinite(id) || id <= 0) throw new Error("invalid product id");
  const del = await api.delete(`/products/${id}`, { signal, timeout: 7000 });
  if (del.status !== 200 && del.status !== 204) {
    throw new Error("Delete failed")
  }
  return true;
}



// put metod --------------

export async function fetchEditProduct( id:number,body:NewProduct,signal?:AbortSignal):Promise<RawProduct>{
  if(!Number.isFinite(id) || id <= 0) throw new Error("invalid product id");
  const res = await api.put<RawProduct>(`/products/${id}`,body,{signal,timeout:7000});
  return res.data;
}




