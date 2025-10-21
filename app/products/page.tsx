"use client";


import { fetchProduct, RawProducts } from "@/src/lib/products";
import { useState,useMemo,useRef,useDeferredValue, useEffect } from "react";
import styles from "./page.module.css";
import axios from "axios";
import ProductCard from "@/src/components/ProductCard/ProductCard";


export type SortKey = "" | "price_asc" | "price_desc" | "title_asc" | "title_desc";

export default function ProductsPage(){
  const [data, setData] = useState<RawProducts[]>([]);
  const [sort, setSort] = useState<SortKey>("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ctrlRef = useRef<AbortController | null>(null);


  function filter(list:RawProducts[], query: string){
    const s = query.trim().toLowerCase();
    if(!s) return list;
    return list.filter((p)=> p.title.toLowerCase().includes(s));
  }


  async function load(){
    ctrlRef.current?.abort();
    const ctrl = new AbortController();
    ctrlRef.current = ctrl;
    try{
      setLoading(true);
      setError(null);
      const res = await fetchProduct(ctrl.signal);
      setData(res);
    } catch(e:unknown){
      if(axios.isCancel(e)) return;
      if(axios.isAxiosError(e)){
        setError(e?.message ?? "Loading failed");
      }else{
        setError("somting is wrong");
      }
    } finally{
      setLoading(false);
      if(ctrlRef.current === ctrl) ctrlRef.current = null;
        }
  }


  useEffect(()=>{
    load();
    return()=> ctrlRef.current?.abort();
  },[])


  const dSearch = useDeferredValue(search);

  const products = useMemo(()=>{
    const list= filter(data, dSearch);
    return[...list].sort((a,b)=>{
      switch(sort){
        case "price_asc" : return a.price - b.price;
        case "price_desc" : return b.price - a.price;
        case "title_asc" : return a.title.localeCompare(b.title);
        case "title_desc" : return b.title.localeCompare(a.title);
        case "" : return 0;
           }
    })
  },[data, dSearch, sort]);

  const categ = useMemo<[string, RawProducts[]][]>(()=>{
    const map = new Map<string , RawProducts[]>();
    for(const p of products){
      const cat = p.category?.trim() ?? "uncategorized";
      const list = map.get(cat) ?? [];
      list.push(p);
      map.set(cat, list);
    }
    return Array.from(map.entries());
  },[products]);

  if(loading) return(
    <div>
      <p>Loading...</p>
    </div>
  )

  if(error) return(
    <div>
      <p>Error: {error}</p>
      <button onClick={load}>Reload</button>
    </div>
  )

  return(
    <main className={styles.maincContainer}>
      <div className={styles.searchContainer}>
        <div className={styles.inputContainer}>
        <input type="text" value={search} onChange={(e)=> setSearch(e.target.value)} placeholder="Search Product" className={styles.searchiput} onKeyDown={(e)=>{
          if(e.key === "Escape") setSearch("");
        }}/>
        </div>
        <button onClick={()=> setSearch("")} disabled={!search} className={styles.clearBtn}>Clear</button>
        <select value={sort} onChange={(e) => setSort(e. target. value as SortKey)} className={styles.selectConatainer}>
          <option value=""> --</option>
          <option value="price_asc">⬇️</option>
          <option value="price_desc">⬆️</option>
        {/* ---------- სორტი სათაურებით აღარ ჩავსვი--------*/ }
        </select>
      </div>
      <div className={styles.productContaienr}>
        {categ.map(([cat, item])=>(
          <div key={cat}>
            <p>{cat}</p>
            <ul className={styles.products}>
              {item.map((p)=>(
                <li key={p.id}>
                  <ProductCard p={p} />
                </li>
              ))}
            </ul>
          </div>
        ))}
         {!loading && !error && search.trim() && products.length === 0 && (
              <p className={styles.notFounded}>Nothing found: <span className={styles.spanNo}>{search}</span> </p>
            )}
      </div>
    </main>
  )




}