import { api } from "./api";

export type RawProducts ={
    id:number;
    title:string;
    price:number;
    image:string;
    description?:string;
    category?:string;
}


export async function fetchProduct(signal:AbortSignal){
    const res = await api.get<RawProducts[]>("/products", {signal, timeout:7000});
    return res.data;
}