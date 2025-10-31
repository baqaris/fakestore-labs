// src/lib/cart.ts

import type { RawProduct } from "./products";


export type Id = RawProduct["id"];

export type Counts =Partial<Record<Id,number>>;

export function getCount(map:Counts,id:Id){
    return map[id]?? 0;
}

export function add(map:Counts, id:Id):Counts{
    const next = getCount(map,id) + 1;
    return {...map, [id]:next};
}


export function removeOne(map:Counts, id:Id):Counts{
    const curr =getCount(map,id);
    if(curr <= 0){
    const {[id]:_trahs, ...rest} = map;
    return rest;
    }
    return {...map, [id]:curr -1};
}

export function qty(map:Counts,id:Id, qty:number):Counts{
    if(qty <= 0){
        const {[id]:_remove, ...rest}=map;
        return rest;
    }
    return{...map, [id]: qty}
}

export function clearItem(map:Counts,id:Id):Counts{
    const copy= {...map};
    delete copy[id];
    return copy;
}

export function clearAll():Counts{
    return {};
}


export function totalPrice(map:Counts,products:RawProduct[]):number{
    let sum = 0;
    for(const p of products){
        const qty = map[p.id] ?? 0;
        sum+= p.price * qty;
    }
    return sum;
}

export function totalCount(map:Counts):number{
    let t = 0;
    for(const v of Object.values(map)){
        t+= v ?? 0;
    }
    return t;
}


// ქართის ლოგიკა
export type CartItem = {
  product: RawProduct;
  qty: number;
  lineTotal: number;
};

export function buildCartItems(counts: Counts, productList?: RawProduct[]): CartItem[] {
  if (!productList) return [];
  return productList
    .filter((p) => (counts[p.id] ?? 0) > 0)
    .map((p) => {
      const qty = counts[p.id] ?? 0;
      return {
        product: p,
        qty,
        lineTotal: p.price * qty,
      };
    });
}



// 
// import type { RawProduct } from "./products";

// // ვამბობთ, რომ კალათაში გასაღები სწორედ პროდუქტის ID-ებია fakestore-ის მოდელიდან
// export type Id = RawProduct["id"];

// // productId → quantity
// export type Counts = Partial<Record<Id, number>>;

// // რაოდენობა კონკრეტული პროდუქტისთვის
// export function getCount(map: Counts, id: Id): number {
//   return map[id] ?? 0;
// }

// // დამატება (qty + 1)
// export function add(map: Counts, id: Id): Counts {
//   const next = getCount(map, id) + 1;
//   return { ...map, [id]: next };
// }

// // ერთით შემცირება (0 ან ნაკლები => წაშლა)
// export function removeOne(map: Counts, id: Id): Counts {
//   const curr = getCount(map, id);
//   if (curr <= 1) {
//     const { [id]: _trash, ...rest } = map;
//     return rest;
//   }
//   return { ...map, [id]: curr - 1 };
// }

// // რაოდენობის ხელით დაყენება (0 ან ნაკლები => წაშლა)
// export function setQty(map: Counts, id: Id, qty: number): Counts {
//   if (qty <= 0) {
//     const { [id]: _trash, ...rest } = map;
//     return rest;
//   }
//   return { ...map, [id]: qty };
// }

// // მხოლოდ ერთი პროდუქტის ამოღება კალათიდან
// export function clearItem(map: Counts, id: Id): Counts {
//   const copy = { ...map };
//   delete copy[id];
//   return copy;
// }

// // მთლიანი კალათის გასუფთავება
// export function clearAll(): Counts {
//   return {};
// }

// // კალათაში არსებული ერთეულების ჯამი (qty-ს ჯამი)
// export function totalCount(map: Counts): number {
//   let t = 0;
//   for (const k in map) t += map[Number(k) as Id] ?? 0;
//   return t;
// }
